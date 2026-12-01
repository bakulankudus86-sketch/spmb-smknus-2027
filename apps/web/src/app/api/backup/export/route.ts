import { NextResponse } from "next/server";
import { buildBackupSnapshot, timingSafeTokenMatch } from "@/lib/backup";
import { getRuntimeEnvValue } from "@/lib/cloudflare-env";

export async function GET(request: Request) {
  const expectedToken = await getRuntimeEnvValue("BACKUP_API_TOKEN");
  if (!expectedToken || expectedToken.length < 24) {
    return NextResponse.json(
      { error: "BACKUP_API_TOKEN belum dikonfigurasi di Cloudflare Worker Secrets." },
      { status: 503 },
    );
  }

  const authHeader = request.headers.get("authorization") ?? "";
  const bearerToken = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : null;
  if (!(await timingSafeTokenMatch(bearerToken, expectedToken))) {
    return NextResponse.json({ error: "Token backup tidak valid." }, { status: 401 });
  }

  const url = new URL(request.url);
  const includeMediaBase64 = url.searchParams.get("includeMedia") === "1";
  const result = await buildBackupSnapshot("apps_script_pull", includeMediaBase64);

  return NextResponse.json(
    {
      ok: true,
      checksum: result.checksum,
      recordsExported: result.recordsExported,
      snapshot: result.snapshot,
    },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
