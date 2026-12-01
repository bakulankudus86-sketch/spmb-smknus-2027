import { NextResponse } from "next/server";
import { isAuthorizedAdminRequest, isSameOriginRequest } from "@/lib/admin-request";
import { buildBackupSnapshot, listRecentBackupLogs, pushBackupToAppsScript } from "@/lib/backup";
import { getRuntimeEnvValue } from "@/lib/cloudflare-env";

export async function GET() {
  if (!(await isAuthorizedAdminRequest())) {
    return NextResponse.json({ error: "Silakan masuk sebagai admin." }, { status: 401 });
  }

  const [logs, hasWebhook, hasToken] = await Promise.all([
    listRecentBackupLogs(12),
    getRuntimeEnvValue("APPS_SCRIPT_BACKUP_WEBHOOK_URL").then(Boolean),
    getRuntimeEnvValue("BACKUP_API_TOKEN").then(Boolean),
  ]);

  return NextResponse.json(
    {
      configured: { backupToken: hasToken, appsScriptWebhook: hasWebhook },
      logs,
    },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}

export async function POST(request: Request) {
  if (!(await isSameOriginRequest())) {
    return NextResponse.json({ error: "Permintaan tidak valid." }, { status: 403 });
  }
  if (!(await isAuthorizedAdminRequest())) {
    return NextResponse.json({ error: "Silakan masuk sebagai admin." }, { status: 401 });
  }

  const url = new URL(request.url);
  const mode = url.searchParams.get("mode");
  if (mode === "download") {
    const result = await buildBackupSnapshot("manual", false);
    return NextResponse.json(result, { headers: { "Cache-Control": "private, no-store" } });
  }

  const pushResult = await pushBackupToAppsScript("manual");
  return NextResponse.json(pushResult, {
    status: pushResult.pushed ? 200 : 202,
    headers: { "Cache-Control": "private, no-store" },
  });
}
