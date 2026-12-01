import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { isAuthorizedAdminRequest, isSameOriginRequest } from "@/lib/admin-request";
import { pushBackupToAppsScript } from "@/lib/backup";
import { getOptionalCloudflareContext } from "@/lib/cloudflare-env";
import { getSiteContent, mergeEditableContent, readSiteContent, saveSiteContent } from "@/lib/site-content";

export async function GET() {
  if (!(await isAuthorizedAdminRequest())) {
    return NextResponse.json({ error: "Silakan masuk sebagai admin." }, { status: 401 });
  }
  return NextResponse.json(await getSiteContent(), { headers: { "Cache-Control": "private, no-store" } });
}

export async function PUT(request: Request) {
  if (!(await isSameOriginRequest())) {
    return NextResponse.json({ error: "Permintaan tidak valid." }, { status: 403 });
  }
  if (!(await isAuthorizedAdminRequest())) {
    return NextResponse.json({ error: "Silakan masuk sebagai admin." }, { status: 401 });
  }

  try {
    const body: unknown = await request.json();
    const current = await readSiteContent();
    const updated = mergeEditableContent(current, body);
    await saveSiteContent(updated);
    revalidateTag("site-content", "max");
    revalidatePath("/", "layout");

    const { ctx } = await getOptionalCloudflareContext();
    if (ctx) {
      ctx.waitUntil(pushBackupToAppsScript("admin_save_push"));
    }

    return NextResponse.json({ saved: true, content: updated }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Konten gagal disimpan.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
