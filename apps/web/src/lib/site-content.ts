import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { unstable_cache } from "next/cache";
import { contract, type SiteContent } from "@nusa-spmb/content";
import { getOptionalCloudflareContext } from "./cloudflare-env";

const contentFile = process.env.NUSA_CONTENT_FILE
  ? path.resolve(process.env.NUSA_CONTENT_FILE)
  : path.join(process.cwd(), "data", "site-content.json");

async function readLocalSiteContent(): Promise<SiteContent> {
  try {
    const storedContent = await readFile(contentFile, "utf8");
    return JSON.parse(storedContent) as SiteContent;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    return structuredClone(contract);
  }
}

export async function readSiteContent(): Promise<SiteContent> {
  const { env } = await getOptionalCloudflareContext();
  if (env.DB) {
    try {
      const row = await env.DB.prepare("SELECT content_json FROM site_content WHERE id = ? LIMIT 1")
        .bind("active")
        .first<{ content_json: string }>();

      if (row?.content_json) {
        return JSON.parse(row.content_json) as SiteContent;
      }

      const fallback = await readLocalSiteContent();
      const now = new Date().toISOString();
      await env.DB.prepare(
        "INSERT OR IGNORE INTO site_content (id, schema_version, content_json, updated_at, updated_by) VALUES (?, ?, ?, ?, ?)",
      )
        .bind("active", fallback.schemaVersion ?? "1.0.0", JSON.stringify(fallback), now, "auto-seed")
        .run();
      return fallback;
    } catch (error) {
      // During static build / missing tables, fall back cleanly to local contract/JSON
      console.error(JSON.stringify({ message: "d1 readSiteContent fallback", error: error instanceof Error ? error.message : String(error) }));
    }
  }

  return readLocalSiteContent();
}

export const getSiteContent = unstable_cache(
  async (): Promise<SiteContent> => readSiteContent(),
  ["site-content"],
  {
    tags: ["site-content"],
    revalidate: 3600,
  },
);

export type EditableContent = Pick<SiteContent, "homepage"> & {
  school: Pick<SiteContent["school"], "name" | "logoImageUrl">;
  programs: Array<Pick<SiteContent["programs"][number], "id" | "summary" | "learningTopics" | "imageUrl">>;
};

function requireText(value: unknown, label: string, maximum = 4000): string {
  if (typeof value !== "string" || value.length > maximum) {
    throw new Error(`${label} tidak valid.`);
  }
  return value;
}

function validateMediaUrl(value: unknown, label: string): string | null {
  if (value === null || value === "") return null;
  if (typeof value !== "string" || value.length > 2000) {
    throw new Error(`${label} tidak valid.`);
  }
  if (/^\/(?:uploads|api\/media)\/[a-zA-Z0-9._-]+$/.test(value)) return value;
  const url = new URL(value);
  if (url.protocol !== "https:") throw new Error(`${label} harus memakai HTTPS.`);
  return url.toString();
}

export function mergeEditableContent(current: SiteContent, input: unknown): SiteContent {
  if (!input || typeof input !== "object") throw new Error("Data konten tidak valid.");
  const changes = input as Partial<EditableContent>;
  const next = structuredClone(current);

  if (changes.homepage) {
    const homepage = changes.homepage as EditableContent["homepage"];
    next.homepage.notice = requireText(homepage.notice, "Pengumuman", 300);

    const hero = homepage.hero;
    next.homepage.hero.eyebrow = requireText(hero.eyebrow, "Label hero", 120);
    next.homepage.hero.titleLead = requireText(hero.titleLead, "Judul hero", 120);
    next.homepage.hero.titleAccent = requireText(hero.titleAccent, "Aksen judul", 120);
    next.homepage.hero.description = requireText(hero.description, "Deskripsi hero", 700);
    next.homepage.hero.primaryAction = requireText(hero.primaryAction, "Tombol utama", 100);
    next.homepage.hero.secondaryAction = requireText(hero.secondaryAction, "Tombol kedua", 100);
    next.homepage.hero.footnote = requireText(hero.footnote, "Catatan hero", 300);
    next.homepage.hero.imageCaption = requireText(hero.imageCaption, "Keterangan gambar", 250);
    next.homepage.hero.imageUrl = validateMediaUrl(hero.imageUrl, "Gambar hero") ?? "";

    if (!Array.isArray(homepage.quickInfo) || homepage.quickInfo.length !== next.homepage.quickInfo.length) {
      throw new Error("Informasi ringkas tidak valid.");
    }
    next.homepage.quickInfo = homepage.quickInfo.map((item, index) => ({
      ...next.homepage.quickInfo[index],
      label: requireText(item.label, "Label informasi", 100),
      value: requireText(item.value, "Isi informasi", 180),
    }));

    const programSection = homepage.programSection;
    next.homepage.programSection.eyebrow = requireText(programSection.eyebrow, "Label program", 100);
    next.homepage.programSection.title = requireText(programSection.title, "Judul program", 180);
    next.homepage.programSection.description = requireText(programSection.description, "Deskripsi program", 500);
    next.homepage.programSection.action = requireText(programSection.action, "Tombol program", 100);

    const flowSection = homepage.flowSection;
    next.homepage.flowSection.eyebrow = requireText(flowSection.eyebrow, "Label alur", 100);
    next.homepage.flowSection.title = requireText(flowSection.title, "Judul alur", 180);
    next.homepage.flowSection.description = requireText(flowSection.description, "Deskripsi alur", 500);
    if (!Array.isArray(flowSection.steps) || flowSection.steps.length !== 4) {
      throw new Error("Empat langkah penerimaan harus tersedia.");
    }
    next.homepage.flowSection.steps = flowSection.steps.map((step) => ({
      title: requireText(step.title, "Judul langkah", 100),
      description: requireText(step.description, "Deskripsi langkah", 240),
    }));

    const faqSection = homepage.faqSection;
    next.homepage.faqSection.eyebrow = requireText(faqSection.eyebrow, "Label FAQ", 100);
    next.homepage.faqSection.title = requireText(faqSection.title, "Judul FAQ", 180);
    if (!Array.isArray(faqSection.items) || faqSection.items.length > 12) {
      throw new Error("Daftar FAQ tidak valid.");
    }
    next.homepage.faqSection.items = faqSection.items.map((item) => ({
      question: requireText(item.question, "Pertanyaan FAQ", 240),
      answer: requireText(item.answer, "Jawaban FAQ", 1000),
    }));

    next.homepage.finalCta.title = requireText(homepage.finalCta.title, "Judul CTA", 180);
    next.homepage.finalCta.description = requireText(homepage.finalCta.description, "Deskripsi CTA", 300);
    next.homepage.finalCta.action = requireText(homepage.finalCta.action, "Tombol CTA", 100);
  }

  if (changes.school) {
    next.school.name = requireText(changes.school.name, "Nama sekolah", 120);
    next.school.logoImageUrl = validateMediaUrl(changes.school.logoImageUrl, "Logo sekolah");
  }

  if (changes.programs) {
    if (changes.programs.length !== next.programs.length) throw new Error("Daftar program tidak valid.");
    next.programs = next.programs.map((program) => {
      const submitted = changes.programs?.find((item) => item.id === program.id);
      if (!submitted) throw new Error("ID program tidak cocok.");
      return {
        ...program,
        summary: requireText(submitted.summary, "Deskripsi program keahlian", 700),
        learningTopics: submitted.learningTopics.map((topic) => requireText(topic, "Topik pembelajaran", 160)),
        imageUrl: validateMediaUrl(submitted.imageUrl, "Gambar program"),
      };
    });
  }

  return next;
}

let writeQueue: Promise<void> = Promise.resolve();

export async function saveSiteContent(content: SiteContent, updatedBy = "admin"): Promise<void> {
  const { env } = await getOptionalCloudflareContext();
  if (env.DB) {
    const now = new Date().toISOString();
    await env.DB.prepare(
      `INSERT INTO site_content (id, schema_version, content_json, updated_at, updated_by)
       VALUES (?, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET
         schema_version = excluded.schema_version,
         content_json = excluded.content_json,
         updated_at = excluded.updated_at,
         updated_by = excluded.updated_by`,
    )
      .bind("active", content.schemaVersion ?? "1.0.0", JSON.stringify(content), now, updatedBy)
      .run();
    return;
  }

  const writeOperation = writeQueue.then(async () => {
    await mkdir(path.dirname(contentFile), { recursive: true });
    const temporaryFile = `${contentFile}.${crypto.randomUUID()}.tmp`;
    await writeFile(temporaryFile, `${JSON.stringify(content, null, 2)}\n`, "utf8");
    await rename(temporaryFile, contentFile);
  });
  writeQueue = writeOperation.catch(() => undefined);
  return writeOperation;
}
