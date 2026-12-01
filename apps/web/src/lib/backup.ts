import { committeeData } from "./committee-data";
import { getOptionalCloudflareContext, getRuntimeEnvValue } from "./cloudflare-env";
import { readSiteContent } from "./site-content";
import { listSosialisasiSchools } from "./sosialisasi-db";

export interface BackupSnapshot {
  schemaVersion: string;
  exportedAt: string;
  project: string;
  siteContent: Awaited<ReturnType<typeof readSiteContent>>;
  sosialisasiSchools: Awaited<ReturnType<typeof listSosialisasiSchools>>;
  committee: typeof committeeData;
  registrations: Record<string, unknown>[];
  mediaAssets: Record<string, unknown>[];
}

export interface BackupResult {
  snapshot: BackupSnapshot;
  checksum: string;
  recordsExported: number;
}

async function sha256Hex(text: string): Promise<string> {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function timingSafeTokenMatch(provided: string | null | undefined, expected: string): Promise<boolean> {
  if (!provided) return false;
  const encoder = new TextEncoder();
  const [a, b] = await Promise.all([
    crypto.subtle.digest("SHA-256", encoder.encode(provided)),
    crypto.subtle.digest("SHA-256", encoder.encode(expected)),
  ]);
  const bytesA = new Uint8Array(a);
  const bytesB = new Uint8Array(b);
  let diff = 0;
  for (let i = 0; i < bytesA.length; i += 1) {
    diff |= bytesA[i] ^ bytesB[i];
  }
  return diff === 0;
}

export async function buildBackupSnapshot(
  source: "apps_script_pull" | "admin_save_push" | "manual",
  includeMediaBase64 = false,
): Promise<BackupResult> {
  const { env } = await getOptionalCloudflareContext();
  const [siteContent, sosialisasiSchools] = await Promise.all([
    readSiteContent(),
    listSosialisasiSchools(),
  ]);

  let registrations: Record<string, unknown>[] = [];
  let mediaAssets: Record<string, unknown>[] = [];

  if (env.DB) {
    try {
      const regRows = await env.DB.prepare(
        `SELECT id, registration_no, nisn, full_name, origin_school, phone_wa,
                program_choice_1, program_choice_2, admission_track,
                verification_status, selection_status, payload_json, created_at, updated_at
         FROM registrations ORDER BY created_at DESC`,
      ).all();
      registrations = (regRows.results ?? []) as Record<string, unknown>[];

      const mediaSql = includeMediaBase64
        ? `SELECT id, filename, mime_type, size_bytes, storage_backend, r2_key, external_url, data_base64, created_at FROM media_assets ORDER BY created_at DESC`
        : `SELECT id, filename, mime_type, size_bytes, storage_backend, r2_key, external_url, created_at FROM media_assets ORDER BY created_at DESC`;
      const mediaRows = await env.DB.prepare(mediaSql).all();
      mediaAssets = (mediaRows.results ?? []) as Record<string, unknown>[];
    } catch (error) {
      console.error(
        JSON.stringify({
          message: "backup query partial failure",
          error: error instanceof Error ? error.message : String(error),
        }),
      );
    }
  }

  const snapshot: BackupSnapshot = {
    schemaVersion: "1.0.0",
    exportedAt: new Date().toISOString(),
    project: siteContent.project,
    siteContent,
    sosialisasiSchools,
    committee: committeeData,
    registrations,
    mediaAssets,
  };

  const checksum = await sha256Hex(JSON.stringify(snapshot));
  const recordsExported = 1 + sosialisasiSchools.length + registrations.length + mediaAssets.length;

  await recordBackupLog({
    source,
    status: "success",
    recordsExported,
    checksum,
    note: `Exported snapshot (${recordsExported} records)`,
  });

  return { snapshot, checksum, recordsExported };
}

export async function recordBackupLog(input: {
  source: string;
  status: "success" | "failed";
  recordsExported: number;
  checksum?: string;
  note?: string;
}): Promise<void> {
  const { env } = await getOptionalCloudflareContext();
  if (!env.DB) return;

  try {
    await env.DB.prepare(
      `INSERT INTO backup_logs (id, source, status, records_exported, checksum, note, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
    )
      .bind(
        crypto.randomUUID(),
        input.source,
        input.status,
        input.recordsExported,
        input.checksum ?? null,
        input.note ?? null,
        new Date().toISOString(),
      )
      .run();
  } catch (error) {
    console.error(
      JSON.stringify({
        message: "recordBackupLog failed",
        error: error instanceof Error ? error.message : String(error),
      }),
    );
  }
}

export async function listRecentBackupLogs(limit = 10): Promise<Record<string, unknown>[]> {
  const { env } = await getOptionalCloudflareContext();
  if (!env.DB) return [];
  try {
    const { results } = await env.DB.prepare(
      `SELECT id, source, status, records_exported, checksum, note, created_at
       FROM backup_logs ORDER BY created_at DESC LIMIT ?`,
    )
      .bind(limit)
      .all();
    return (results ?? []) as Record<string, unknown>[];
  } catch {
    return [];
  }
}

export async function pushBackupToAppsScript(
  source: "admin_save_push" | "manual",
): Promise<{ pushed: boolean; reason?: string; checksum?: string; recordsExported?: number }> {
  const webhookUrl = await getRuntimeEnvValue("APPS_SCRIPT_BACKUP_WEBHOOK_URL");
  if (!webhookUrl) {
    return { pushed: false, reason: "APPS_SCRIPT_BACKUP_WEBHOOK_URL belum dikonfigurasi." };
  }

  const token = (await getRuntimeEnvValue("BACKUP_API_TOKEN")) ?? "";
  const { snapshot, checksum, recordsExported } = await buildBackupSnapshot(source, false);

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "backup_snapshot",
        token,
        checksum,
        snapshot,
      }),
    });

    if (!response.ok) {
      const text = await response.text();
      await recordBackupLog({
        source: `${source}_webhook`,
        status: "failed",
        recordsExported: 0,
        checksum,
        note: `Apps Script HTTP ${response.status}: ${text.slice(0, 200)}`,
      });
      return { pushed: false, reason: `Apps Script mengembalikan HTTP ${response.status}.` };
    }

    return { pushed: true, checksum, recordsExported };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    await recordBackupLog({
      source: `${source}_webhook`,
      status: "failed",
      recordsExported: 0,
      checksum,
      note: message.slice(0, 200),
    });
    return { pushed: false, reason: message };
  }
}
