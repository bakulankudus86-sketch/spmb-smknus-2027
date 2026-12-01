import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { getOptionalCloudflareContext, getRuntimeEnvValue } from "./cloudflare-env";

const D1_MAX_IMAGE_BYTES = 1_400_000; // Base64 stays below D1 2 MB row limit

const mimeExtensions: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

function uint8ToBase64(bytes: Uint8Array): string {
  return Buffer.from(bytes).toString("base64");
}

export interface UploadedMediaResult {
  id: string;
  name: string;
  url: string;
  backend: "r2" | "apps_script" | "d1" | "local";
}

/**
 * Stores uploaded media using Cloudflare R2 (when enabled), Apps Script Drive bridge,
 * Cloudflare D1 media_assets fallback, or local disk during plain Node dev.
 */
export async function storeUploadedImage(file: File, bytes: Uint8Array): Promise<UploadedMediaResult> {
  const { env } = await getOptionalCloudflareContext();
  const ext = mimeExtensions[file.type];
  if (!ext) throw new Error("Format gambar tidak didukung.");

  const id = crypto.randomUUID();
  const safeName = file.name.replace(/[^\w.-]/g, "-") || `${id}.${ext}`;
  const now = new Date().toISOString();

  // 1. Primary: Cloudflare R2 bucket (when bound)
  if (env.MEDIA_BUCKET) {
    const r2Key = `media/${id}.${ext}`;
    await env.MEDIA_BUCKET.put(r2Key, bytes, {
      httpMetadata: {
        contentType: file.type,
        cacheControl: "public, max-age=31536000, immutable",
      },
      customMetadata: {
        originalName: safeName,
      },
    });

    if (env.DB) {
      await env.DB.prepare(
        `INSERT INTO media_assets (id, filename, mime_type, size_bytes, storage_backend, r2_key, created_at)
         VALUES (?, ?, ?, ?, 'r2', ?, ?)`,
      )
        .bind(id, safeName, file.type, bytes.byteLength, r2Key, now)
        .run();
    }

    return { id, name: safeName, url: `/api/media/${id}`, backend: "r2" };
  }

  // 2. Optional: Apps Script Google Drive media bridge
  const appsScriptMediaUrl = await getRuntimeEnvValue("APPS_SCRIPT_MEDIA_URL");
  const backupToken = await getRuntimeEnvValue("BACKUP_API_TOKEN");
  if (appsScriptMediaUrl) {
    const response = await fetch(appsScriptMediaUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "upload_media",
        token: backupToken ?? "",
        filename: `${Date.now()}-${safeName}`,
        mimeType: file.type,
        dataBase64: uint8ToBase64(bytes),
      }),
    });

    if (!response.ok) {
      throw new Error(`Upload ke Apps Script Drive gagal (${response.status}).`);
    }

    const payload = (await response.json()) as { url?: string; id?: string; error?: string };
    if (!payload.url) {
      throw new Error(payload.error || "Apps Script tidak mengembalikan URL gambar.");
    }

    if (env.DB) {
      await env.DB.prepare(
        `INSERT INTO media_assets (id, filename, mime_type, size_bytes, storage_backend, external_url, created_at)
         VALUES (?, ?, ?, ?, 'apps_script', ?, ?)`,
      )
        .bind(id, safeName, file.type, bytes.byteLength, payload.url, now)
        .run();
    }

    return { id: payload.id ?? id, name: safeName, url: payload.url, backend: "apps_script" };
  }

  // 3. Fallback when R2 is not enabled yet: Cloudflare D1 media_assets (<= 1.4 MB)
  if (env.DB) {
    if (bytes.byteLength > D1_MAX_IMAGE_BYTES) {
      throw new Error(
        "Ukuran gambar melebihi 1,4 MB untuk penyimpanan D1. Perkecil gambar atau aktifkan Cloudflare R2 / Apps Script Drive.",
      );
    }

    await env.DB.prepare(
      `INSERT INTO media_assets (id, filename, mime_type, size_bytes, storage_backend, data_base64, created_at)
       VALUES (?, ?, ?, ?, 'd1', ?, ?)`,
    )
      .bind(id, safeName, file.type, bytes.byteLength, uint8ToBase64(bytes), now)
      .run();

    return { id, name: safeName, url: `/api/media/${id}`, backend: "d1" };
  }

  // 4. Plain Node development fallback
  if (process.env.NODE_ENV === "production") {
    throw new Error("Penyimpanan media produksi memerlukan D1, R2, atau Apps Script.");
  }

  const filename = `${id}.${ext}`;
  const uploadDirectory = path.join(process.cwd(), "public", "uploads");
  await mkdir(uploadDirectory, { recursive: true });
  await writeFile(path.join(uploadDirectory, filename), bytes, { flag: "wx" });
  return { id: filename, name: safeName, url: `/uploads/${filename}`, backend: "local" };
}
