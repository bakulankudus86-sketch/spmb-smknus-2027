export interface PetugasPraSosialisasi {
  no: number;
  name: string;
  role: string;
  phone?: string;
}

export interface TimPraSosialisasi {
  timId: number;
  timName: string;
  leaderBadge: string;
  zone: string;
  petugas: PetugasPraSosialisasi[];
  targetSekolah: {
    noUrut: number;
    nama: string;
    kecamatan: string;
    alamatSingkat?: string;
  }[];
}

export interface SekolahPublikasiItem {
  no: number;
  namaSekolah: string;
  kecamatan: string;
  timPraId: number;
  hariTanggal: string;
  jam: string;
  jumlahKelas: string;
  tempat: string; // "Aula Sekolah" | "Ruang Kelas IX" | dll
  contactPerson: {
    nama: string;
    jabatan?: string;
    noHp: string;
  };
  petugasPendamping?: string[];
  status: "Terkonfirmasi" | "Terjadwal" | "Siap Berangkat" | "Menunggu Konfirmasi" | "Selesai";
  catatan?: string;
}

export interface PetugasSosialisasiResmi {
  no: number;
  name: string;
  jabatanPanitia: string;
  jabatanSekolah: string;
  bidangKeahlian: string;
}

export const META_SOSIALISASI = {
  judul: "RENCANA PUBLIKASI & JADWAL SOSIALISASI SMP/MTs",
  subjudul: "Sistem Penerimaan Murid Baru (SPMB) Tahun Pelajaran 2027/2028",
  sekolah: "SMK KRISTEN NUSANTARA KUDUS",
  kabupaten: "KABUPATEN KUDUS & WILAYAH SEKITARNYA",
  tanggalPenetapan: "03 November 2026",
  kepalaSekolah: "FRANSISKA, S.Ag, M.Si",
  koordinator: "WIDI HARIYADI AW, S.Pd",
  totalSekolah: 26,
  totalTimPra: 5,
  totalPetugasSosialisasi: 13,
};

// 1. DATA 5 TIM PRA SOSIALISASI
export const TIM_PRA_SOSIALISASI: TimPraSosialisasi[] = [
  {
    timId: 1,
    timName: "Tim 1 (Bae - Jekulo - Mejobo)",
    leaderBadge: "Tim 1",
    zone: "Kecamatan Bae, Jekulo & Mejobo",
    petugas: [
      { no: 1, name: "NOVY AGUSTIEN, S.Pd.", role: "Guru Normada / Koordinator Lapangan Tim 1" },
      { no: 2, name: "KHUBBUL FURQON, S.Pd.I", role: "Guru Normada / Anggota Tim 1" },
    ],
    targetSekolah: [
      { noUrut: 1, nama: "SMP N 4 BAE", kecamatan: "Bae", alamatSingkat: "Jl. Muria Indah, Bae, Kudus" },
      { noUrut: 2, nama: "SMP N 1 JEKULO", kecamatan: "Jekulo", alamatSingkat: "Jl. Raya Pati-Kudus, Jekulo" },
      { noUrut: 3, nama: "SMP N 2 JEKULO", kecamatan: "Jekulo", alamatSingkat: "Jl. Hadipolo, Jekulo, Kudus" },
      { noUrut: 4, nama: "SMP N 3 JEKULO", kecamatan: "Jekulo", alamatSingkat: "Klampik, Gondoharum, Jekulo" },
      { noUrut: 5, nama: "SMP N 2 MEJOBO", kecamatan: "Mejobo", alamatSingkat: "Jl. Mejobo Timur, Kudus" },
    ],
  },
  {
    timId: 2,
    timName: "Tim 2 (Mejobo - Kota - Gebog)",
    leaderBadge: "Tim 2",
    zone: "Kecamatan Mejobo, Kota Kudus & Gebog",
    petugas: [
      { no: 1, name: "ANNA MARIA SHOFA, S.Pd", role: "Guru Normada / Koordinator Lapangan Tim 2" },
      { no: 2, name: "HERMAWATININGSIH, S.Pd", role: "Guru Normada / Anggota Tim 2" },
    ],
    targetSekolah: [
      { noUrut: 6, nama: "SMP N 1 MEJOBO", kecamatan: "Mejobo", alamatSingkat: "Jl. Jepang Mejobo, Kudus" },
      { noUrut: 7, nama: "SMP N 5 KOTA", kecamatan: "Kota Kudus", alamatSingkat: "Jl. Ronggolawe, Kota, Kudus" },
      { noUrut: 8, nama: "SMP N 1 GEBOG", kecamatan: "Gebog", alamatSingkat: "Jl. Rahtawu Raya, Gebog, Kudus" },
      { noUrut: 9, nama: "SMP N 2 GEBOG", kecamatan: "Gebog", alamatSingkat: "Besito, Gebog, Kudus" },
      { noUrut: 10, nama: "MTs NU SABILUL MUTTAQIN", kecamatan: "Gebog", alamatSingkat: "Jongso, Gebog, Kudus" },
      { noUrut: 11, nama: "SMP IT ASSA`IDIYYAH", kecamatan: "Mejobo", alamatSingkat: "Kirig, Mejobo, Kudus" },
    ],
  },
  {
    timId: 3,
    timName: "Tim 3 (Bae - Dawe)",
    leaderBadge: "Tim 3",
    zone: "Kecamatan Bae & Dawe (Lereng Muria)",
    petugas: [
      { no: 1, name: "EDI SUHARTO, S.Pd.", role: "K-3 TKL (Teknik Listrik) / Koordinator Lapangan Tim 3" },
      { no: 2, name: "MOCH BAYU RAHARJO, S.T", role: "Guru TKL / Anggota Tim 3" },
    ],
    targetSekolah: [
      { noUrut: 12, nama: "SMP N 1 BAE", kecamatan: "Bae", alamatSingkat: "Jl. Kudus-Colo KM 5, Bae" },
      { noUrut: 13, nama: "SMP N 2 BAE", kecamatan: "Bae", alamatSingkat: "Dersalam, Bae, Kudus" },
      { noUrut: 14, nama: "SMP N 3 BAE", kecamatan: "Bae", alamatSingkat: "Pedawang, Bae, Kudus" },
      { noUrut: 15, nama: "SMP N 1 DAWE", kecamatan: "Dawe", alamatSingkat: "Piji, Dawe, Kudus" },
      { noUrut: 16, nama: "SMP N 2 DAWE", kecamatan: "Dawe", alamatSingkat: "Kajar, Dawe, Kudus" },
    ],
  },
  {
    timId: 4,
    timName: "Tim 4 (Jati - Karanganyar)",
    leaderBadge: "Tim 4",
    zone: "Kecamatan Jati & Karanganyar (Demak Perbatasan)",
    petugas: [
      { no: 1, name: "M. SAIFUR RAHMAN, S.Pd.", role: "K-3 DPIB (Arsitektur) / Koordinator Lapangan Tim 4" },
      { no: 2, name: "HENI YULIANTI, S.Pd.", role: "Guru Normada / Anggota Tim 4" },
    ],
    targetSekolah: [
      { noUrut: 17, nama: "SMP PGRI JATI", kecamatan: "Jati", alamatSingkat: "Jl. Agil Kusumadya, Jati, Kudus" },
      { noUrut: 18, nama: "SMP N 1 JATI", kecamatan: "Jati", alamatSingkat: "Getaspejaten, Jati, Kudus" },
      { noUrut: 19, nama: "SMP N 2 JATI", kecamatan: "Jati", alamatSingkat: "Loram Kulon, Jati, Kudus" },
      { noUrut: 20, nama: "SMP N 1 KARANG ANYAR", kecamatan: "Karanganyar", alamatSingkat: "Jl. Raya Kudus-Demak KM 10" },
      { noUrut: 21, nama: "SMP N 2 KARANG ANYAR", kecamatan: "Karanganyar", alamatSingkat: "Cangkring, Karanganyar, Demak" },
    ],
  },
  {
    timId: 5,
    timName: "Tim 5 (Kota - Undaan)",
    leaderBadge: "Tim 5",
    zone: "Kecamatan Kota Kudus & Undaan",
    petugas: [
      { no: 1, name: "ANDI SUTRIMO, S.Pd.", role: "K-3 TM (Teknik Mesin) / Koordinator Lapangan Tim 5" },
      { no: 2, name: "WAWAN K, S.T.", role: "Guru TM / Anggota Tim 5" },
    ],
    targetSekolah: [
      { noUrut: 22, nama: "SMP N 3 KOTA", kecamatan: "Kota Kudus", alamatSingkat: "Jl. Jend. Sudirman, Kudus" },
      { noUrut: 23, nama: "SMP N 4 KOTA", kecamatan: "Kota Kudus", alamatSingkat: "Jl. Sunan Kudus, Kudus" },
      { noUrut: 24, nama: "SMP N 1 UNDAAN", kecamatan: "Undaan", alamatSingkat: "Jl. Kudus-Purwodadi, Undaan" },
      { noUrut: 25, nama: "SMP N 2 UNDAAN", kecamatan: "Undaan", alamatSingkat: "Wates, Undaan, Kudus" },
      { noUrut: 26, nama: "MTs N 2 KUDUS", kecamatan: "Kota Kudus", alamatSingkat: "Jl. Pramuka No. 34, Kudus" },
    ],
  },
];

// 2. DAFTAR 13 PETUGAS RESMI SOSIALISASI
export const DAFTAR_13_PETUGAS: PetugasSosialisasiResmi[] = [
  { no: 1, name: "NARTO, S.Pd.", jabatanPanitia: "Ketua Panitia SPMB", jabatanSekolah: "Waka Kesiswaan", bidangKeahlian: "Peminatan & Beasiswa Prestasi" },
  { no: 2, name: "WIDI HARIYADI A.W, S.Pd", jabatanPanitia: "Koordinator Sosialisasi", jabatanSekolah: "Waka Kurikulum", bidangKeahlian: "Kurikulum Merdeka Vokasi & DUDI" },
  { no: 3, name: "EDI SUHARTO, S.Pd", jabatanPanitia: "Koordinator Teknis Listrik", jabatanSekolah: "Ketua Konsentrasi TITL", bidangKeahlian: "Teknik Instalasi Tenaga Listrik" },
  { no: 4, name: "M. SYAIFUR ROHMAN, S.Pd", jabatanPanitia: "Koordinator Teknis Gambar Bangunan", jabatanSekolah: "Ketua Konsentrasi DPIB", bidangKeahlian: "Desain Pemodelan & Info Bangunan (BIM/CAD)" },
  { no: 5, name: "ANDI SUTRIMO, S.Pd", jabatanPanitia: "Koordinator Teknis Mesin", jabatanSekolah: "Ketua Konsentrasi TP", bidangKeahlian: "Teknik Pemesinan & CNC Modern" },
  { no: 6, name: "NOOR HADI, S.Pd", jabatanPanitia: "Konselor Pemilihan Jurusan", jabatanSekolah: "Guru BK", bidangKeahlian: "Asesmen Minat Bakat & Jalur Afirmasi" },
  { no: 7, name: "WAWAN KRISTIYANTO, S.T", jabatanPanitia: "Narasumber Praktikum Mesin", jabatanSekolah: "Guru Produktif Mesin", bidangKeahlian: "Sertifikasi Industri Pemesinan" },
  { no: 8, name: "MOCH BAYU RAHARJO, S.T", jabatanPanitia: "Narasumber Praktikum Kelistrikan", jabatanSekolah: "Guru Produktif Listrik", bidangKeahlian: "Smart Home & Otomasi Industri" },
  { no: 9, name: "HERMAWATININGSIH, S.Pd", jabatanPanitia: "Fasilitator Sosialisasi & Edukasi", jabatanSekolah: "Guru Normatif-Adaptif", bidangKeahlian: "Penguatan Karakter & Portofolio Siswa" },
  { no: 10, name: "HENI YULIYANTI, S.Pd", jabatanPanitia: "Fasilitator Sosialisasi & Edukasi", jabatanSekolah: "Guru Normatif-Adaptif", bidangKeahlian: "Pemberkasan & Jalur Afirmasi SPMB" },
  { no: 11, name: "ANNA MARIA SHOFA, S.Pd", jabatanPanitia: "Fasilitator Komunikasi Sekolah", jabatanSekolah: "Guru Normatif-Adaptif", bidangKeahlian: "Hubungan Antar Lembaga & Kemitraan BK" },
  { no: 12, name: "NOVY AGUSTIEN, S.Pd", jabatanPanitia: "Fasilitator Registrasi Awal", jabatanSekolah: "Guru Normatif-Adaptif", bidangKeahlian: "Bimbingan Pendaftaran & Akun Digital" },
  { no: 13, name: "KHUBBUL FURQON, S.Pd.I", jabatanPanitia: "Fasilitator Konseling Islami & Vokasi", jabatanSekolah: "Guru PAI / Normatif", bidangKeahlian: "Kemitraan MTs & Program Beasiswa Dhuafa" },
];

// 3. DATA LENGKAP 26 SEKOLAH SASARAN PUBLIKASI & JADWAL SOSIALISASI
export const DATA_AWAL_26_SEKOLAH: SekolahPublikasiItem[] = [
  {
    no: 1,
    namaSekolah: "SMP N 4 BAE",
    kecamatan: "Bae",
    timPraId: 1,
    hariTanggal: "Senin, 10 Nov 2026",
    jam: "08:30 - 10:30 WIB",
    jumlahKelas: "6 Kelas (IX A - F)",
    tempat: "Aula Utama Sekolah",
    contactPerson: { nama: "Ibu Rahayu, M.Pd (Guru BK)", jabatan: "Koord. BK", noHp: "081234567001" },
    petugasPendamping: ["NOVY AGUSTIEN, S.Pd.", "KHUBBUL FURQON, S.Pd.I", "EDI SUHARTO, S.Pd"],
    status: "Terkonfirmasi",
    catatan: "Audiens ± 180 siswa kelas IX, proyektor & audio telah siap di aula.",
  },
  {
    no: 2,
    namaSekolah: "SMP N 1 JEKULO",
    kecamatan: "Jekulo",
    timPraId: 1,
    hariTanggal: "Selasa, 11 Nov 2026",
    jam: "09:00 - 11:00 WIB",
    jumlahKelas: "7 Kelas (IX A - G)",
    tempat: "Aula Serbaguna",
    contactPerson: { nama: "Bpk. Sutrisno, S.Pd (Waka Kesiswaan)", jabatan: "Waka Kesiswaan", noHp: "081234567002" },
    petugasPendamping: ["NOVY AGUSTIEN, S.Pd.", "KHUBBUL FURQON, S.Pd.I", "ANDI SUTRIMO, S.Pd"],
    status: "Terkonfirmasi",
    catatan: "Siswa berminat tinggi pada Teknik Pemesinan & Kelistrikan.",
  },
  {
    no: 3,
    namaSekolah: "SMP N 2 JEKULO",
    kecamatan: "Jekulo",
    timPraId: 1,
    hariTanggal: "Rabu, 12 Nov 2026",
    jam: "08:00 - 10:00 WIB",
    jumlahKelas: "5 Kelas (IX A - E)",
    tempat: "Ruang Kelas IX Paralel",
    contactPerson: { nama: "Ibu Sri Wahyuni, S.Pd", jabatan: "Guru BK", noHp: "081234567003" },
    petugasPendamping: ["NOVY AGUSTIEN, S.Pd.", "KHUBBUL FURQON, S.Pd.I"],
    status: "Siap Berangkat",
    catatan: "Format penyuluhan kelas per kelas bergiliran.",
  },
  {
    no: 4,
    namaSekolah: "SMP N 3 JEKULO",
    kecamatan: "Jekulo",
    timPraId: 1,
    hariTanggal: "Kamis, 13 Nov 2026",
    jam: "08:30 - 10:30 WIB",
    jumlahKelas: "4 Kelas (IX A - D)",
    tempat: "Aula Pertemuan",
    contactPerson: { nama: "Bpk. Haryanto, S.Pd", jabatan: "Humas SMP", noHp: "081234567004" },
    petugasPendamping: ["NOVY AGUSTIEN, S.Pd.", "KHUBBUL FURQON, S.Pd.I", "MOCH BAYU RAHARJO, S.T"],
    status: "Terjadwal",
    catatan: "Perlu simulasi brosur cetak untuk orang tua murid.",
  },
  {
    no: 5,
    namaSekolah: "SMP N 2 MEJOBO",
    kecamatan: "Mejobo",
    timPraId: 1,
    hariTanggal: "Jumat, 14 Nov 2026",
    jam: "08:00 - 09:30 WIB",
    jumlahKelas: "6 Kelas (IX A - F)",
    tempat: "Gedung Olahraga / Aula",
    contactPerson: { nama: "Ibu Nurul Aini, S.Pd", jabatan: "Guru BK", noHp: "081234567005" },
    petugasPendamping: ["NOVY AGUSTIEN, S.Pd.", "KHUBBUL FURQON, S.Pd.I", "WIDI HARIYADI A.W, S.Pd"],
    status: "Terkonfirmasi",
    catatan: "Sesi singkat sebelum sholat Jumat, materi fokus prospek kerja lulusan.",
  },
  {
    no: 6,
    namaSekolah: "SMP N 1 MEJOBO",
    kecamatan: "Mejobo",
    timPraId: 2,
    hariTanggal: "Senin, 17 Nov 2026",
    jam: "08:30 - 10:30 WIB",
    jumlahKelas: "7 Kelas (IX A - G)",
    tempat: "Aula Pertemuan SMP 1 Mejobo",
    contactPerson: { nama: "Bpk. Bambang Priyanto, M.Pd", jabatan: "Kepala BK", noHp: "081234567006" },
    petugasPendamping: ["ANNA MARIA SHOFA, S.Pd", "HERMAWATININGSIH, S.Pd", "M. SYAIFUR ROHMAN, S.Pd"],
    status: "Terkonfirmasi",
    catatan: "Membawa maket portofolio karya arsitektur DPIB 3D.",
  },
  {
    no: 7,
    namaSekolah: "SMP N 5 KOTA",
    kecamatan: "Kota Kudus",
    timPraId: 2,
    hariTanggal: "Selasa, 18 Nov 2026",
    jam: "09:00 - 11:00 WIB",
    jumlahKelas: "6 Kelas (IX A - F)",
    tempat: "Aula Lantai 2",
    contactPerson: { nama: "Ibu Ratna Dewi, S.Pd", jabatan: "Guru BK", noHp: "081234567007" },
    petugasPendamping: ["ANNA MARIA SHOFA, S.Pd", "HERMAWATININGSIH, S.Pd", "NARTO, S.Pd."],
    status: "Terkonfirmasi",
    catatan: "Fasilitas proyektor HDMI tersedia, didampingi Ketua Panitia.",
  },
  {
    no: 8,
    namaSekolah: "SMP N 1 GEBOG",
    kecamatan: "Gebog",
    timPraId: 2,
    hariTanggal: "Rabu, 19 Nov 2026",
    jam: "08:30 - 10:30 WIB",
    jumlahKelas: "8 Kelas (IX A - H)",
    tempat: "Aula Terbuka & Selasar",
    contactPerson: { nama: "Bpk. Joko Susilo, S.Pd", jabatan: "Waka Kesiswaan", noHp: "081234567008" },
    petugasPendamping: ["ANNA MARIA SHOFA, S.Pd", "HERMAWATININGSIH, S.Pd", "WAWAN KRISTIYANTO, S.T"],
    status: "Terjadwal",
    catatan: "Jumlah siswa besar (± 240 murid), perlu sound system portable cadangan.",
  },
  {
    no: 9,
    namaSekolah: "SMP N 2 GEBOG",
    kecamatan: "Gebog",
    timPraId: 2,
    hariTanggal: "Kamis, 20 Nov 2026",
    jam: "08:00 - 10:00 WIB",
    jumlahKelas: "5 Kelas (IX A - E)",
    tempat: "Ruang Kesenian",
    contactPerson: { nama: "Ibu Tri Lestari, S.Pd", jabatan: "Guru BK", noHp: "081234567009" },
    petugasPendamping: ["ANNA MARIA SHOFA, S.Pd", "HERMAWATININGSIH, S.Pd"],
    status: "Siap Berangkat",
    catatan: "Surat tugas & brosur telah dikirimkan via Pra-Sosialisasi.",
  },
  {
    no: 10,
    namaSekolah: "MTs NU SABILUL MUTTAQIN",
    kecamatan: "Gebog",
    timPraId: 2,
    hariTanggal: "Sabtu, 22 Nov 2026",
    jam: "08:30 - 10:00 WIB",
    jumlahKelas: "4 Kelas (IX A - D)",
    tempat: "Aula Yayasan",
    contactPerson: { nama: "Ust. M. Ridwan, S.Ag", jabatan: "Waka Kurikulum MTs", noHp: "081234567010" },
    petugasPendamping: ["ANNA MARIA SHOFA, S.Pd", "HERMAWATININGSIH, S.Pd", "KHUBBUL FURQON, S.Pd.I"],
    status: "Terkonfirmasi",
    catatan: "Pendekatan kultural santri, banyak siswa berminat beasiswa KIP & prestasi.",
  },
  {
    no: 11,
    namaSekolah: "SMP IT ASSA`IDIYYAH",
    kecamatan: "Mejobo",
    timPraId: 2,
    hariTanggal: "Senin, 24 Nov 2026",
    jam: "09:00 - 11:00 WIB",
    jumlahKelas: "4 Kelas (Putra & Putri)",
    tempat: "Gedung Serbaguna Ponpes",
    contactPerson: { nama: "Ustz. Farida, S.Pd", jabatan: "Pembina OSIS/BK", noHp: "081234567011" },
    petugasPendamping: ["ANNA MARIA SHOFA, S.Pd", "HERMAWATININGSIH, S.Pd", "NOOR HADI, S.Pd"],
    status: "Menunggu Konfirmasi",
    catatan: "Menunggu penyesuaian jadwal ujian madrasah internal.",
  },
  {
    no: 12,
    namaSekolah: "SMP N 1 BAE",
    kecamatan: "Bae",
    timPraId: 3,
    hariTanggal: "Selasa, 25 Nov 2026",
    jam: "08:30 - 10:30 WIB",
    jumlahKelas: "7 Kelas (IX A - G)",
    tempat: "Aula Pertemuan Utama",
    contactPerson: { nama: "Ibu Kusminarsih, M.Pd", jabatan: "Koord. BK", noHp: "081234567012" },
    petugasPendamping: ["EDI SUHARTO, S.Pd.", "MOCH BAYU RAHARJO, S.T", "WIDI HARIYADI A.W, S.Pd"],
    status: "Terkonfirmasi",
    catatan: "Sekolah mitra ring 1 dekat kampus SMK Nusantara Kudus.",
  },
  {
    no: 13,
    namaSekolah: "SMP N 2 BAE",
    kecamatan: "Bae",
    timPraId: 3,
    hariTanggal: "Rabu, 26 Nov 2026",
    jam: "08:30 - 10:30 WIB",
    jumlahKelas: "6 Kelas (IX A - F)",
    tempat: "Ruang Pertemuan Guru & Siswa",
    contactPerson: { nama: "Bpk. Agus Santoso, S.Pd", jabatan: "Guru BK", noHp: "081234567013" },
    petugasPendamping: ["EDI SUHARTO, S.Pd.", "MOCH BAYU RAHARJO, S.T"],
    status: "Terkonfirmasi",
    catatan: "Alumni SMPN 2 Bae banyak yang berprestasi di jurusan TITL & Mesin.",
  },
  {
    no: 14,
    namaSekolah: "SMP N 3 BAE",
    kecamatan: "Bae",
    timPraId: 3,
    hariTanggal: "Kamis, 27 Nov 2026",
    jam: "08:00 - 10:00 WIB",
    jumlahKelas: "5 Kelas (IX A - E)",
    tempat: "Aula SMPN 3 Bae",
    contactPerson: { nama: "Ibu Hartatik, S.Pd", jabatan: "Waka Kesiswaan", noHp: "081234567014" },
    petugasPendamping: ["EDI SUHARTO, S.Pd.", "MOCH BAYU RAHARJO, S.T", "NOOR HADI, S.Pd"],
    status: "Siap Berangkat",
    catatan: "Menyediakan layanan konsultasi peminatan bakat langsung di lokasi.",
  },
  {
    no: 15,
    namaSekolah: "SMP N 1 DAWE",
    kecamatan: "Dawe",
    timPraId: 3,
    hariTanggal: "Jumat, 28 Nov 2026",
    jam: "08:00 - 09:30 WIB",
    jumlahKelas: "8 Kelas (IX A - H)",
    tempat: "Aula Terbuka SMPN 1 Dawe",
    contactPerson: { nama: "Bpk. H. Supriyono, M.Pd", jabatan: "Kepala Sekolah/BK", noHp: "081234567015" },
    petugasPendamping: ["EDI SUHARTO, S.Pd.", "MOCH BAYU RAHARJO, S.T", "ANDI SUTRIMO, S.Pd"],
    status: "Terkonfirmasi",
    catatan: "Target potensial di Dawe, banyak siswa berminat teknik industri & listrik.",
  },
  {
    no: 16,
    namaSekolah: "SMP N 2 DAWE",
    kecamatan: "Dawe",
    timPraId: 3,
    hariTanggal: "Sabtu, 29 Nov 2026",
    jam: "08:30 - 10:30 WIB",
    jumlahKelas: "6 Kelas (IX A - F)",
    tempat: "Aula Pertemuan Kajar",
    contactPerson: { nama: "Ibu Endang Sulistiyani, S.Pd", jabatan: "Guru BK", noHp: "081234567016" },
    petugasPendamping: ["EDI SUHARTO, S.Pd.", "MOCH BAYU RAHARJO, S.T"],
    status: "Terjadwal",
    catatan: "Lokasi di wilayah sejuk Dawe, dipersiapkan leaflet dan formulir pra-daftar.",
  },
  {
    no: 17,
    namaSekolah: "SMP PGRI JATI",
    kecamatan: "Jati",
    timPraId: 4,
    hariTanggal: "Senin, 01 Des 2026",
    jam: "08:30 - 10:00 WIB",
    jumlahKelas: "3 Kelas (IX A - C)",
    tempat: "Aula PGRI Jati",
    contactPerson: { nama: "Bpk. Sukirman, S.Pd", jabatan: "Kepala SMP PGRI", noHp: "081234567017" },
    petugasPendamping: ["M. SAIFUR RAHMAN, S.Pd.", "HENI YULIANTI, S.Pd."],
    status: "Terkonfirmasi",
    catatan: "Kemitraan erat yayasan pendidikan swasta, fasilitas beasiswa SPP diperkenalkan.",
  },
  {
    no: 18,
    namaSekolah: "SMP N 1 JATI",
    kecamatan: "Jati",
    timPraId: 4,
    hariTanggal: "Selasa, 02 Des 2026",
    jam: "08:30 - 10:30 WIB",
    jumlahKelas: "8 Kelas (IX A - H)",
    tempat: "Aula Pertemuan SMPN 1 Jati",
    contactPerson: { nama: "Ibu Dian Anggraini, S.Pd", jabatan: "Guru BK", noHp: "081234567018" },
    petugasPendamping: ["M. SAIFUR RAHMAN, S.Pd.", "HENI YULIANTI, S.Pd.", "M. SYAIFUR ROHMAN, S.Pd"],
    status: "Terkonfirmasi",
    catatan: "Salah satu SMP terfavorit di Jati dengan minat besar di bidang rancang bangun.",
  },
  {
    no: 19,
    namaSekolah: "SMP N 2 JATI",
    kecamatan: "Jati",
    timPraId: 4,
    hariTanggal: "Rabu, 03 Des 2026",
    jam: "09:00 - 11:00 WIB",
    jumlahKelas: "7 Kelas (IX A - G)",
    tempat: "Gedung Pertemuan Loram Kulon",
    contactPerson: { nama: "Bpk. Wahyu Utomo, S.Pd", jabatan: "Waka Humas", noHp: "081234567019" },
    petugasPendamping: ["M. SAIFUR RAHMAN, S.Pd.", "HENI YULIANTI, S.Pd.", "WAWAN KRISTIYANTO, S.T"],
    status: "Siap Berangkat",
    catatan: "Simulasi bengkel mesin & penayangan video 3D walkthrough studio DPIB.",
  },
  {
    no: 20,
    namaSekolah: "SMP N 1 KARANG ANYAR",
    kecamatan: "Karanganyar",
    timPraId: 4,
    hariTanggal: "Kamis, 04 Des 2026",
    jam: "08:30 - 10:30 WIB",
    jumlahKelas: "8 Kelas (IX A - H)",
    tempat: "Aula Besar SMPN 1 Karanganyar",
    contactPerson: { nama: "Bpk. Slamet Riyadi, M.Pd", jabatan: "Koord. BK", noHp: "081234567020" },
    petugasPendamping: ["M. SAIFUR RAHMAN, S.Pd.", "HENI YULIANTI, S.Pd.", "NARTO, S.Pd."],
    status: "Terkonfirmasi",
    catatan: "Wilayah strategis lintas batas Kudus-Demak, akses armada angkutan mudah.",
  },
  {
    no: 21,
    namaSekolah: "SMP N 2 KARANG ANYAR",
    kecamatan: "Karanganyar",
    timPraId: 4,
    hariTanggal: "Jumat, 05 Des 2026",
    jam: "08:00 - 09:30 WIB",
    jumlahKelas: "5 Kelas (IX A - E)",
    tempat: "Ruang Pertemuan Cangkring",
    contactPerson: { nama: "Ibu Siti Khotimah, S.Pd", jabatan: "Guru BK", noHp: "081234567021" },
    petugasPendamping: ["M. SAIFUR RAHMAN, S.Pd.", "HENI YULIANTI, S.Pd."],
    status: "Terjadwal",
    catatan: "Fasilitas pendaftaran online dibantu petugas di tempat.",
  },
  {
    no: 22,
    namaSekolah: "SMP N 3 KOTA",
    kecamatan: "Kota Kudus",
    timPraId: 5,
    hariTanggal: "Senin, 08 Des 2026",
    jam: "08:30 - 10:30 WIB",
    jumlahKelas: "6 Kelas (IX A - F)",
    tempat: "Aula Heritage Lantai 2",
    contactPerson: { nama: "Bpk. Teguh Wibowo, S.Pd", jabatan: "Waka Kesiswaan", noHp: "081234567022" },
    petugasPendamping: ["ANDI SUTRIMO, S.Pd.", "WAWAN K, S.T.", "EDI SUHARTO, S.Pd"],
    status: "Terkonfirmasi",
    catatan: "Pusat kota Kudus, menekankan prospek keterserapan kerja di industri manufaktur.",
  },
  {
    no: 23,
    namaSekolah: "SMP N 4 KOTA",
    kecamatan: "Kota Kudus",
    timPraId: 5,
    hariTanggal: "Selasa, 09 Des 2026",
    jam: "09:00 - 11:00 WIB",
    jumlahKelas: "6 Kelas (IX A - F)",
    tempat: "Aula Gedung Pertemuan",
    contactPerson: { nama: "Ibu Anik Setyorini, S.Pd", jabatan: "Guru BK", noHp: "081234567023" },
    petugasPendamping: ["ANDI SUTRIMO, S.Pd.", "WAWAN K, S.T.", "WIDI HARIYADI A.W, S.Pd"],
    status: "Terkonfirmasi",
    catatan: "Siswa aktif bertanya mengenai kerja sama magang ke Jepang & Astra.",
  },
  {
    no: 24,
    namaSekolah: "SMP N 1 UNDAAN",
    kecamatan: "Undaan",
    timPraId: 5,
    hariTanggal: "Rabu, 10 Des 2026",
    jam: "08:30 - 10:30 WIB",
    jumlahKelas: "7 Kelas (IX A - G)",
    tempat: "Aula SMPN 1 Undaan",
    contactPerson: { nama: "Bpk. Mas`ud, S.Pd", jabatan: "Guru BK", noHp: "081234567024" },
    petugasPendamping: ["ANDI SUTRIMO, S.Pd.", "WAWAN K, S.T.", "NOOR HADI, S.Pd"],
    status: "Siap Berangkat",
    catatan: "Undaan merupakan kantong siswa teknik potensial dengan jalur angkutan langsung.",
  },
  {
    no: 25,
    namaSekolah: "SMP N 2 UNDAAN",
    kecamatan: "Undaan",
    timPraId: 5,
    hariTanggal: "Kamis, 11 Des 2026",
    jam: "08:30 - 10:30 WIB",
    jumlahKelas: "6 Kelas (IX A - F)",
    tempat: "Ruang Serbaguna Wates",
    contactPerson: { nama: "Ibu Noor Rohmah, S.Pd", jabatan: "Humas SMP", noHp: "081234567025" },
    petugasPendamping: ["ANDI SUTRIMO, S.Pd.", "WAWAN K, S.T."],
    status: "Terjadwal",
    catatan: "Brosur dan formulir pra-sosialisasi telah diterima pihak sekolah.",
  },
  {
    no: 26,
    namaSekolah: "MTs N 2 KUDUS",
    kecamatan: "Kota Kudus",
    timPraId: 5,
    hariTanggal: "Jumat, 12 Des 2026",
    jam: "08:00 - 09:30 WIB",
    jumlahKelas: "8 Kelas (IX A - H)",
    tempat: "Aula Utama MTsN 2",
    contactPerson: { nama: "Bpk. H. Masrukin, S.Ag", jabatan: "Waka Kesiswaan MTs", noHp: "081234567026" },
    petugasPendamping: ["ANDI SUTRIMO, S.Pd.", "WAWAN K, S.T.", "KHUBBUL FURQON, S.Pd.I"],
    status: "Terkonfirmasi",
    catatan: "Audiens besar, pembagian brosur serentak dan pemutaran video profil sekolah.",
  },
];

// Helper Function: Ekspor Data ke CSV
export function exportToCsv(data: SekolahPublikasiItem[]): string {
  const headers = [
    "NO",
    "NAMA SEKOLAH",
    "KECAMATAN",
    "TIM PRA-SOSIALISASI",
    "HARI / TANGGAL",
    "JAM",
    "JUMLAH KELAS",
    "TEMPAT (AULA / KELAS)",
    "NAMA KONTAK (CP)",
    "NO. HP KONTAK",
    "STATUS",
    "CATATAN",
  ];

  const rows = data.map((item) => [
    item.no,
    `"${item.namaSekolah}"`,
    `"${item.kecamatan}"`,
    `"Tim ${item.timPraId}"`,
    `"${item.hariTanggal}"`,
    `"${item.jam}"`,
    `"${item.jumlahKelas}"`,
    `"${item.tempat}"`,
    `"${item.contactPerson.nama}"`,
    `"${item.contactPerson.noHp}"`,
    `"${item.status}"`,
    `"${item.catatan || ""}"`,
  ]);

  return [headers.join(","), ...rows.map((r) => r.join(","))].join("\r\n");
}
