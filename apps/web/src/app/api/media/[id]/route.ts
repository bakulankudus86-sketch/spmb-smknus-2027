import { NextResponse } from "next/server";
import { getOptionalCloudflareContext } from "@/lib/cloudflare-env";

interface MediaRow {
  id: string;
  filename: string;
  mime_type: string;
  storage_backend: string;
  r2_key: string | null;
  external_url: string | null;
  data_base64: string | null;
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  if (!/^[a-zA-Z0-9._-]+$/.test(id)) {
    return NextResponse.json({ error: "ID media tidak valid." }, { status: 400 });
  }

  const { env } = await getOptionalCloudflareContext();
  if (!env.DB) {
    return NextResponse.json({ error: "Penyimpanan media tidak tersedia." }, { status: 503 });
  }

  const row = await env.DB.prepare(
    `SELECT id, filename, mime_type, storage_backend, r2_key, external_url, data_base64
     FROM media_assets WHERE id = ? LIMIT 1`,
  )
    .bind(id)
    .first<MediaRow>();

  if (!row) {
    return NextResponse.json({ error: "Media tidak ditemukan." }, { status: 404 });
  }

  if (row.storage_backend === "r2" && row.r2_key && env.MEDIA_BUCKET) {
    const object = await env.MEDIA_BUCKET.get(row.r2_key);
    if (!object || !object.body) {
      return NextResponse.json({ error: "Objek R2 tidak ditemukan." }, { status: 404 });
    }
    return new Response(object.body, {
      headers: {
        "Content-Type": object.httpMetadata?.contentType ?? row.mime_type,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  }

  if (row.storage_backend === "apps_script" && row.external_url) {
    return NextResponse.redirect(row.external_url, { status: 302 });
  }

  if (row.data_base64) {
    const buffer = Buffer.from(row.data_base64, "base64");
    return new Response(buffer, {
      headers: {
        "Content-Type": row.mime_type,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  }

  return NextResponse.json({ error: "Konten media kosong." }, { status: 404 });
}
