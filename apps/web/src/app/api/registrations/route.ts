import { NextResponse } from "next/server";
import { isAuthorizedAdminRequest, isSameOriginRequest } from "@/lib/admin-request";
import { getOptionalCloudflareContext } from "@/lib/cloudflare-env";
import { readSiteContent } from "@/lib/site-content";

const validPrograms = new Set(["dpib", "titl", "tp", "DPIB", "TITL", "TP"]);

export async function GET() {
  if (!(await isAuthorizedAdminRequest())) {
    return NextResponse.json({ error: "Silakan masuk sebagai admin." }, { status: 401 });
  }

  const { env } = await getOptionalCloudflareContext();
  if (!env.DB) {
    return NextResponse.json({ registrations: [] });
  }

  const { results } = await env.DB.prepare(
    `SELECT id, registration_no, nisn, full_name, origin_school, phone_wa,
            program_choice_1, program_choice_2, admission_track,
            verification_status, selection_status, created_at, updated_at
     FROM registrations ORDER BY created_at DESC LIMIT 500`,
  ).all();

  return NextResponse.json({ registrations: results ?? [] }, { headers: { "Cache-Control": "private, no-store" } });
}

export async function POST(request: Request) {
  if (!(await isSameOriginRequest())) {
    return NextResponse.json({ error: "Permintaan tidak valid." }, { status: 403 });
  }

  const isAdmin = await isAuthorizedAdminRequest();
  const siteContent = await readSiteContent();
  if (!isAdmin && siteContent.admissions.status === "awaiting_official_announcement") {
    return NextResponse.json(
      { error: "Pendaftaran online belum dibuka secara resmi oleh sekolah." },
      { status: 403 },
    );
  }

  const { env } = await getOptionalCloudflareContext();
  if (!env.DB) {
    return NextResponse.json({ error: "Database D1 belum tersedia." }, { status: 503 });
  }

  try {
    const body = (await request.json()) as {
      nisn?: string;
      fullName?: string;
      originSchool?: string;
      phoneWa?: string;
      programChoice1?: string;
      programChoice2?: string;
      admissionTrack?: string;
      extra?: Record<string, unknown>;
    };

    const fullName = body.fullName?.trim() ?? "";
    const originSchool = body.originSchool?.trim() ?? "";
    const phoneWa = body.phoneWa?.trim() ?? "";
    const programChoice1 = body.programChoice1?.trim() ?? "";
    const programChoice2 = body.programChoice2?.trim() || null;

    if (!fullName || !originSchool || !phoneWa || !validPrograms.has(programChoice1)) {
      return NextResponse.json({ error: "Data pendaftaran wajib tidak valid." }, { status: 400 });
    }
    if (programChoice2 && !validPrograms.has(programChoice2)) {
      return NextResponse.json({ error: "Pilihan jurusan kedua tidak valid." }, { status: 400 });
    }

    const id = crypto.randomUUID();
    const shortProg = programChoice1.toUpperCase();
    const regNo = `SPMB27-${shortProg}-${id.slice(0, 6).toUpperCase()}`;
    const now = new Date().toISOString();

    await env.DB.prepare(
      `INSERT INTO registrations (
         id, registration_no, nisn, full_name, origin_school, phone_wa,
         program_choice_1, program_choice_2, admission_track,
         verification_status, selection_status, payload_json, created_at, updated_at
       ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'MENUNGGU', 'PROSES', ?, ?, ?)`,
    )
      .bind(
        id,
        regNo,
        body.nisn?.trim() || null,
        fullName,
        originSchool,
        phoneWa,
        shortProg,
        programChoice2 ? programChoice2.toUpperCase() : null,
        body.admissionTrack?.trim() || "reguler",
        JSON.stringify(body.extra ?? {}),
        now,
        now,
      )
      .run();

    return NextResponse.json({ saved: true, id, registrationNo: regNo }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Pendaftaran gagal disimpan.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
