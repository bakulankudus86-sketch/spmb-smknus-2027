import { DATA_AWAL_26_SEKOLAH, type SekolahPublikasiItem } from "./sosialisasi-data";
import { getOptionalCloudflareContext } from "./cloudflare-env";

interface SosialisasiRow {
  no: number;
  nama_sekolah: string;
  kecamatan: string;
  tim_pra_id: number;
  hari_tanggal: string;
  jam: string;
  jumlah_kelas: string;
  tempat: string;
  cp_nama: string;
  cp_jabatan: string | null;
  cp_no_hp: string;
  petugas_pendamping_json: string;
  status: SekolahPublikasiItem["status"];
  catatan: string | null;
}

function rowToItem(row: SosialisasiRow): SekolahPublikasiItem {
  let petugasPendamping: string[] = [];
  try {
    const parsed = JSON.parse(row.petugas_pendamping_json);
    if (Array.isArray(parsed)) petugasPendamping = parsed.map(String);
  } catch {
    petugasPendamping = [];
  }

  return {
    no: row.no,
    namaSekolah: row.nama_sekolah,
    kecamatan: row.kecamatan,
    timPraId: row.tim_pra_id,
    hariTanggal: row.hari_tanggal,
    jam: row.jam,
    jumlahKelas: row.jumlah_kelas,
    tempat: row.tempat,
    contactPerson: {
      nama: row.cp_nama,
      jabatan: row.cp_jabatan ?? undefined,
      noHp: row.cp_no_hp,
    },
    petugasPendamping,
    status: row.status,
    catatan: row.catatan ?? undefined,
  };
}

export async function listSosialisasiSchools(): Promise<SekolahPublikasiItem[]> {
  const { env } = await getOptionalCloudflareContext();
  if (!env.DB) return DATA_AWAL_26_SEKOLAH;

  try {
    const { results } = await env.DB.prepare(
      `SELECT no, nama_sekolah, kecamatan, tim_pra_id, hari_tanggal, jam, jumlah_kelas, tempat,
              cp_nama, cp_jabatan, cp_no_hp, petugas_pendamping_json, status, catatan
       FROM sosialisasi_schools ORDER BY no ASC`,
    ).all<SosialisasiRow>();

    if (!results || results.length === 0) {
      return DATA_AWAL_26_SEKOLAH;
    }
    return results.map(rowToItem);
  } catch {
    return DATA_AWAL_26_SEKOLAH;
  }
}

export async function upsertSosialisasiSchool(item: SekolahPublikasiItem): Promise<void> {
  const { env } = await getOptionalCloudflareContext();
  if (!env.DB) {
    throw new Error("Database Cloudflare D1 belum tersedia.");
  }

  const now = new Date().toISOString();
  await env.DB.prepare(
    `INSERT INTO sosialisasi_schools (
       no, nama_sekolah, kecamatan, tim_pra_id, hari_tanggal, jam, jumlah_kelas, tempat,
       cp_nama, cp_jabatan, cp_no_hp, petugas_pendamping_json, status, catatan, updated_at
     ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(no) DO UPDATE SET
       nama_sekolah = excluded.nama_sekolah,
       kecamatan = excluded.kecamatan,
       tim_pra_id = excluded.tim_pra_id,
       hari_tanggal = excluded.hari_tanggal,
       jam = excluded.jam,
       jumlah_kelas = excluded.jumlah_kelas,
       tempat = excluded.tempat,
       cp_nama = excluded.cp_nama,
       cp_jabatan = excluded.cp_jabatan,
       cp_no_hp = excluded.cp_no_hp,
       petugas_pendamping_json = excluded.petugas_pendamping_json,
       status = excluded.status,
       catatan = excluded.catatan,
       updated_at = excluded.updated_at`,
  )
    .bind(
      item.no,
      item.namaSekolah,
      item.kecamatan,
      item.timPraId,
      item.hariTanggal,
      item.jam,
      item.jumlahKelas,
      item.tempat,
      item.contactPerson.nama,
      item.contactPerson.jabatan ?? null,
      item.contactPerson.noHp,
      JSON.stringify(item.petugasPendamping ?? []),
      item.status,
      item.catatan ?? null,
      now,
    )
    .run();
}
