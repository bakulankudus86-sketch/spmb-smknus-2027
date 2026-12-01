import { NextResponse } from "next/server";
import { isAuthorizedAdminRequest, isSameOriginRequest } from "@/lib/admin-request";
import { type SekolahPublikasiItem } from "@/lib/sosialisasi-data";
import { listSosialisasiSchools, upsertSosialisasiSchool } from "@/lib/sosialisasi-db";

const allowedStatuses = new Set<SekolahPublikasiItem["status"]>([
  "Terkonfirmasi",
  "Terjadwal",
  "Siap Berangkat",
  "Menunggu Konfirmasi",
  "Selesai",
]);

export async function GET() {
  const schools = await listSosialisasiSchools();
  return NextResponse.json({ schools }, { headers: { "Cache-Control": "private, no-store" } });
}

export async function PUT(request: Request) {
  if (!(await isSameOriginRequest())) {
    return NextResponse.json({ error: "Permintaan tidak valid." }, { status: 403 });
  }
  if (!(await isAuthorizedAdminRequest())) {
    return NextResponse.json({ error: "Silakan masuk sebagai admin." }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<SekolahPublikasiItem>;
    if (
      typeof body.no !== "number" ||
      !body.namaSekolah ||
      !body.kecamatan ||
      typeof body.timPraId !== "number" ||
      !body.hariTanggal ||
      !body.jam ||
      !body.jumlahKelas ||
      !body.tempat ||
      !body.contactPerson?.nama ||
      !body.contactPerson?.noHp ||
      !body.status ||
      !allowedStatuses.has(body.status)
    ) {
      return NextResponse.json({ error: "Data jadwal sosialisasi tidak lengkap." }, { status: 400 });
    }

    await upsertSosialisasiSchool(body as SekolahPublikasiItem);
    return NextResponse.json({ saved: true, school: body });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Gagal memperbarui jadwal sosialisasi.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
