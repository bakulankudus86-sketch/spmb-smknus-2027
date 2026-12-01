export interface CommitteeMember {
  no: number;
  name: string;
  committeeRole: string;
  officialRole: string;
  isCoordinator?: boolean;
}

export interface CoordinatorSection {
  id: "sosialisasi" | "pendaftaran" | "medsos" | "perlengkapan";
  title: string;
  shortTitle: string;
  badge: string;
  gradient: string;
  accentColor: string;
  coordinator: CommitteeMember;
  regulationReference: string;
  tupoksi: string[];
  members: CommitteeMember[];
}

export interface ExecutiveLeader {
  no: number;
  name: string;
  committeeRole: string;
  officialRole: string;
  tupoksi: string[];
}

export interface CommitteeData {
  title: string;
  academicYear: string;
  schoolName: string;
  skNumber: string;
  lastUpdated: string;
  regulationBasis: string[];
  executive: ExecutiveLeader[];
  coordinators: CoordinatorSection[];
}

export const committeeData: CommitteeData = {
  title: "PANITIA SISTEM PENERIMAAN MURID BARU (SPMB)",
  academicYear: "2027/2028",
  schoolName: "SMK KRISTEN NUSANTARA KUDUS",
  skNumber: "421.5/028/SMK.KN/SPMB/2027",
  lastUpdated: "2026-10-28",
  regulationBasis: [
    "Peraturan Menteri Pendidikan Dasar dan Menengah RI (Permendikdasmen) No. 3 Tahun 2025 tentang Sistem Penerimaan Murid Baru (SPMB) — Mencabut dan Menggantikan Permendikbudristek No. 1 Tahun 2021 (Pasal 66).",
    "Pedoman Teknis Pelaksanaan SPMB Satuan Pendidikan Menengah Kejuruan (SMK) Dinas Pendidikan dan Kebudayaan Provinsi Jawa Tengah.",
    "Keputusan Kepala SMK Kristen Nusantara Kudus Nomor: 421.5/028/SMK.KN/SPMB/2027 tentang Penetapan Struktur dan Tupoksi Panitia SPMB Tahun Pelajaran 2027/2028."
  ],
  executive: [
    {
      no: 1,
      name: "Fransiska, S.Ag., M.Si",
      committeeRole: "Penanggungjawab",
      officialRole: "Kepala Sekolah",
      tupoksi: [
        "Menetapkan dan mengesahkan Keputusan Kepala Satuan Pendidikan tentang Pembentukan Panitia SPMB 2027/2028 paling lambat 3 (tiga) bulan sebelum pengumuman pendaftaran (Pasal 34 ayat 4 & 6 Permendikdasmen No. 3/2025).",
        "Menetapkan kapasitas daya tampung dan jumlah rombongan belajar 3 Konsentrasi Keahlian (DPIB, TITL, TP) berdasarkan data Aplikasi Dapodik dan standar pengelolaan (Pasal 28 & Lampiran Permendikdasmen No. 3/2025).",
        "Menjamin pelaksanaan SPMB berpedoman teguh pada asas objektif, transparan, akuntabel, berkeadilan, tanpa diskriminasi, serta bebas dari segala bentuk pungutan liar (Pasal 3 & Pasal 37 ayat 2 Permendikdasmen No. 3/2025).",
        "Memimpin rapat dewan guru dan mengesahkan keputusan resmi penetapan kelulusan calon Murid baru yang diterima (Pasal 49 ayat 2 Permendikdasmen No. 3/2025)."
      ]
    },
    {
      no: 2,
      name: "Narto, S.Pd",
      committeeRole: "Ketua Panitia",
      officialRole: "Waka Kesiswaan",
      tupoksi: [
        "Memimpin dan mengoordinasikan seluruh tahapan SPMB: pengumuman pendaftaran terbuka, pendaftaran daring/luring, seleksi, pengumuman penetapan, dan daftar ulang (Pasal 24 & Pasal 37 ayat 1 Permendikdasmen No. 3/2025).",
        "Menerapkan seleksi kelas 10 SMK berdasarkan nilai rapor 5 semester + surat keterangan peringkat, prestasi akademik/nonakademik, dan tes bakat-minat bersama DUDI (Pasal 48 ayat 1 & 2 Permendikdasmen No. 3/2025).",
        "Memastikan pemenuhan kuota prioritas afirmasi bagi calon Murid dari keluarga ekonomi tidak mampu dan/atau penyandang disabilitas paling sedikit 15% dari daya tampung (Pasal 48 ayat 3 Permendikdasmen No. 3/2025).",
        "Mengawasi proses daftar ulang dan pengisian kuota dari calon Murid cadangan serta menyusun laporan pelaksanaan SPMB kepada Pemerintah Daerah melalui Dinas Pendidikan (Pasal 52 & Pasal 54 Permendikdasmen No. 3/2025)."
      ]
    },
    {
      no: 3,
      name: "Fierida Harjanto, S.T",
      committeeRole: "Sekretaris",
      officialRole: "Kepala TU",
      tupoksi: [
        "Mengelola mekanisme pendaftaran daring serta menyediakan layanan pendampingan bagi calon Murid yang membutuhkan bantuan pembuatan akun dan unggah berkas (Pasal 39 ayat 3, 4, & 5 Permendikdasmen No. 3/2025).",
        "Menyelenggarakan verifikasi dan validasi kelengkapan dokumen persyaratan (akta kelahiran, ijazah/SKL, KK, buku rapor 5 semester, dan surat peringkat nilai rapor) serta pemeriksaan lapangan bila diperlukan (Pasal 14 & Pasal 41 Permendikdasmen No. 3/2025).",
        "Melakukan integrasi data hasil penerimaan murid baru ke dalam Aplikasi Data Pokok Pendidikan (Dapodik) secara berkesinambungan (Pasal 53 Permendikdasmen No. 3/2025).",
        "Menatausahakan kanal pelaporan/aduan masyarakat, pembukuan buku induk registrasi Murid baru, dan inventarisasi berkas resmi SPMB (Pasal 33 ayat 4 & Pasal 54 ayat 2 Permendikdasmen No. 3/2025)."
      ]
    },
    {
      no: 4,
      name: "Dwi Rahardi, S.T",
      committeeRole: "Bendahara",
      officialRole: "Bendahara Sekolah",
      tupoksi: [
        "Menyusun dan mengelola Rencana Anggaran Biaya (RAB) operasional kepanitiaan SPMB berprinsip transparansi, efisiensi, dan akuntabilitas (Pasal 3 Permendikdasmen No. 3/2025).",
        "Memastikan pelaksanaan SPMB bebas dari segala bentuk pungutan liar dan mengoordinasikan skema bantuan/keringanan biaya pendidikan bagi calon Murid keluarga ekonomi tidak mampu (Pasal 37 ayat 2 & Pasal 51 Permendikdasmen No. 3/2025).",
        "Menatausahakan pembukuan keuangan seluruh bidang kerja (sosialisasi roadshow, promosi media sosial, loket pendaftaran, dan pengadaan logistik sarpras).",
        "Menyusun Laporan Pertanggungjawaban (LPJ) Keuangan SPMB secara periodik untuk diaudit dan disahkan oleh pimpinan sekolah dan yayasan."
      ]
    }
  ],
  coordinators: [
    {
      id: "sosialisasi",
      title: "Koordinator Sosialisasi",
      shortTitle: "Sosialisasi",
      badge: "Kemitraan SMP/MTs & Edukasi Kejuruan",
      gradient: "linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%)",
      accentColor: "#38bdf8",
      coordinator: {
        no: 5,
        name: "Widi Haryadi W, S.Pd",
        committeeRole: "Koordi Sosialisasi",
        officialRole: "Waka Kurikulum",
        isCoordinator: true
      },
      regulationReference: "Sesuai Pasal 25-27, Pasal 36, dan Pasal 48 Permendikdasmen No. 3/2025 tentang Sosialisasi Terbuka, Pendekatan Wilayah, & Peminatan Vokasi",
      tupoksi: [
        "Melaksanakan sosialisasi terbuka pelaksanaan SPMB kepada calon Murid, orang tua/wali, dan sekolah mitra melalui pertemuan tatap muka, bimbingan teknis, dan media massa (Pasal 36 ayat 4 & 5 Permendikdasmen No. 3/2025).",
        "Menyusun peta wilayah administratif dan radius sebaran domisili lulusan SMP/MTs sasaran di Kabupaten Kudus guna mendekatkan akses layanan pendidikan vokasi berkualitas (Pasal 25-27 Permendikdasmen No. 3/2025).",
        "Menyajikan presentasi kurikulum industri dan keunggulan 3 Program Keahlian (DPIB, TITL, TP) yang selaras dengan kebutuhan dunia usaha, dunia industri, dan asosiasi profesi (Pasal 48 ayat 1 huruf c Permendikdasmen No. 3/2025).",
        "Membangun kemitraan dan koordinasi proaktif dengan Kepala Satuan Pendidikan dan Koordinator Guru BK SMP/MTs mitra di wilayah Kudus dan sekitarnya (Pasal 36 ayat 3 Permendikdasmen No. 3/2025).",
        "Menyelenggarakan layanan konseling dan tes bakat-minat kejuruan bekerja sama dengan DUDI agar calon Murid memilih konsentrasi keahlian sesuai potensi dirinya (Pasal 48 ayat 1 huruf c Permendikdasmen No. 3/2025)."
      ],
      members: [
        { no: 6, name: "Edi Suharto, S.Pd", committeeRole: "Anggota", officialRole: "K-3 TKL" },
        { no: 7, name: "M. Syaifur Rohman, S.Pd", committeeRole: "Anggota", officialRole: "K-3 DPIB" },
        { no: 8, name: "Andi Sutrimo, S.Pd", committeeRole: "Anggota", officialRole: "K-3 TM" },
        { no: 9, name: "Noorhadi, S.Pd", committeeRole: "Anggota", officialRole: "Guru BK" },
        { no: 10, name: "Wawan Kristiyanto, S.T", committeeRole: "Anggota", officialRole: "Guru TM" },
        { no: 11, name: "Moh Bayu Raharjo, ST", committeeRole: "Anggota", officialRole: "Guru TKL" },
        { no: 12, name: "Hermawatiningsih, S.Pd", committeeRole: "Anggota", officialRole: "Guru Normada" },
        { no: 13, name: "Heni Yuliyanti, S.Pd", committeeRole: "Anggota", officialRole: "Guru Normada" },
        { no: 14, name: "Anna Maria Shofa, S.Pd", committeeRole: "Anggota", officialRole: "Guru Normada" },
        { no: 15, name: "Khubbul Furqon, S.Pd.I", committeeRole: "Anggota", officialRole: "Guru Normada" },
        { no: 16, name: "Novy Agustien, SPd", committeeRole: "Anggota", officialRole: "Guru Normada" }
      ]
    },
    {
      id: "pendaftaran",
      title: "Koordinator Pendaftaran",
      shortTitle: "Pendaftaran",
      badge: "Loket Pelayanan, Validasi Berkas & Database",
      gradient: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
      accentColor: "#34d399",
      coordinator: {
        no: 17,
        name: "Slamet Mujiono, S.Ak",
        committeeRole: "Koordi Pendaftaran",
        officialRole: "Tata Usaha",
        isCoordinator: true
      },
      regulationReference: "Sesuai Pasal 13-14, Pasal 39, Pasal 41, dan Pasal 48 Permendikdasmen No. 3/2025 tentang Persyaratan, Verifikasi Berkas, Layanan Pendampingan, & Kuota Afirmasi",
      tupoksi: [
        "Membuka loket pendaftaran daring dan menyediakan layanan pendampingan khusus pembuatan akun serta unggah berkas bagi calon Murid yang terkendala akses teknologi (Pasal 39 ayat 4 & 5 Permendikdasmen No. 3/2025).",
        "Memeriksa dan memvalidasi keabsahan dokumen persyaratan: ijazah/SKL, akta kelahiran, KK min. 1 tahun, rapor 5 semester + surat peringkat, serta persyaratan khusus keahlian teknik (Pasal 13, 14, 17, & 41 Permendikdasmen No. 3/2025).",
        "Mengelola kuota prioritas afirmasi ekonomi tidak mampu/disabilitas paling sedikit 15% dan prioritas domisili terdekat paling banyak 10% dari daya tampung (Pasal 48 ayat 3 & 4 Permendikdasmen No. 3/2025).",
        "Menginput dan memverifikasi data calon Murid baru ke dalam sistem aplikasi basis data sekolah yang terhubung dengan Dapodik secara faktual (Pasal 35 ayat 3 & Pasal 53 Permendikdasmen No. 3/2025).",
        "Mendiskualifikasi dokumen palsu (Pasal 41 ayat 4), menerbitkan tanda bukti pendaftaran resmi ber-QR Code, serta menyelenggarakan registrasi daftar ulang bagi calon Murid yang diterima (Pasal 52 Permendikdasmen No. 3/2025)."
      ],
      members: [
        { no: 18, name: "Laurensia MK, Amd", committeeRole: "Anggota", officialRole: "Tata Usaha" },
        { no: 19, name: "Fierida Harjanto, S.T", committeeRole: "Anggota", officialRole: "Tata Usaha" },
        { no: 20, name: "Dwi Rahardi, S.T", committeeRole: "Anggota", officialRole: "Tata Usaha" },
        { no: 21, name: "Rheztika Puspa", committeeRole: "Anggota", officialRole: "Tata Usaha" },
        { no: 22, name: "Agus Hariyanto", committeeRole: "Anggota", officialRole: "Tata Usaha" }
      ]
    },
    {
      id: "medsos",
      title: "Koordinator Promosi & Media Sosial",
      shortTitle: "Promosi Medsos",
      badge: "Kampanye Digital, Multimedia & Publikasi Kreatif",
      gradient: "linear-gradient(135deg, #a855f7 0%, #ec4899 100%)",
      accentColor: "#c084fc",
      coordinator: {
        no: 23,
        name: "Ruly Setyawan, S.T",
        committeeRole: "Koordi Promosi Medsos",
        officialRole: "Guru TM",
        isCoordinator: true
      },
      regulationReference: "Sesuai Pasal 33 ayat 4, Pasal 36 ayat 5, dan Pasal 38 ayat 4 Permendikdasmen No. 3/2025 tentang Keterbukaan Informasi Publik, Media Sosial Sekolah, & Kanal Aduan",
      tupoksi: [
        "Merancang kampanye digital kreatif dan menyiarkan informasi SPMB melalui media sosial resmi Satuan Pendidikan (Instagram, TikTok, YouTube, WhatsApp) dan kanal informasi publik (Pasal 36 ayat 5 huruf h Permendikdasmen No. 3/2025).",
        "Mempublikasikan informasi wajib SPMB secara terbuka: persyaratan umur/kelulusan, tanggal pendaftaran, kuota daya tampung, jadwal pengumuman seleksi, dan komitmen bebas pungutan liar (Pasal 38 ayat 4 Permendikdasmen No. 3/2025).",
        "Mengelola layanan interaktif (DM medsos & Helpdesk WhatsApp) secara responsif dan santun serta menyediakan kanal informasi aduan resmi bagi masyarakat (Pasal 33 ayat 4 Permendikdasmen No. 3/2025).",
        "Membuat konten multimedia edukasi vokasi: video profil bengkel pemesinan CNC, studio gambar arsitektur 3D DPIB, instalasi kelistrikan TITL, dan testimoni keterserapan kerja alumni di DUDI.",
        "Memantau dan mengevaluasi efektivitas jangkauan publikasi digital secara berkala guna mendukung asas keterbukaan dan transparansi penerimaan Murid baru (Pasal 3 ayat 1 Permendikdasmen No. 3/2025)."
      ],
      members: [
        { no: 24, name: "Dwi Rahardi, S.T", committeeRole: "Anggota", officialRole: "Tata Usaha" },
        { no: 25, name: "Ray Alexander GW, S.Kom", committeeRole: "Anggota", officialRole: "Guru Normada" },
        { no: 26, name: "Slamet Mujiono, S.Ak", committeeRole: "Anggota", officialRole: "Tata Usaha" },
        { no: 27, name: "Anna Maria Shofa, S.Pd", committeeRole: "Anggota", officialRole: "Guru Normada" },
        { no: 28, name: "Aditya Fariz Wijaya, S.T", committeeRole: "Anggota", officialRole: "Guru TKL" },
        { no: 29, name: "Bagas Praduta, S.Fil", committeeRole: "Anggota", officialRole: "Guru Normada" },
        { no: 30, name: "Agus Hariyanto", committeeRole: "Anggota", officialRole: "Tata Usaha" }
      ]
    },
    {
      id: "perlengkapan",
      title: "Koordinator Perlengkapan & Sarana Prasarana",
      shortTitle: "Perlengkapan",
      badge: "Infrastruktur Pelayanan, Jaringan & Logistik",
      gradient: "linear-gradient(135deg, #f59e0b 0%, #ea580c 100%)",
      accentColor: "#fbbf24",
      coordinator: {
        no: 31,
        name: "Esti Dwi Suryani, S.Pd",
        committeeRole: "Koordi Perlengkapan",
        officialRole: "Waka Sarpras/SDM",
        isCoordinator: true
      },
      regulationReference: "Sesuai Pasal 33 ayat 4, Pasal 35 ayat 2, dan Pasal 38 ayat 5 Permendikdasmen No. 3/2025 tentang Kesiapan Sarpras, Keandalan Jaringan Listrik & Internet, serta Papan Pengumuman",
      tupoksi: [
        "Menyiapkan dan memastikan keandalan sarana pendukung: pasokan listrik (termasuk backup UPS/genset), unit komputer verifikasi, laser printer, scanner ADF, dan jaringan internet stabil (Pasal 35 ayat 2 Permendikdasmen No. 3/2025).",
        "Menata ruang loket pendaftaran, ruang konsultasi peminatan, dan ruang tunggu orang tua yang ber-AC, sejuk, bersih, representatif, serta dilengkapi fasilitas air minum dan sanitasi higienis.",
        "Memasang media pengumuman resmi fisik: papan pengumuman Satuan Pendidikan, spanduk, baliho informasi kuota, serta rambu petunjuk alur pendaftaran yang mudah diakses (Pasal 38 ayat 5 Permendikdasmen No. 3/2025).",
        "Mengelola pengadaan dan distribusi logistik fisik secara efisien: map snelhecter warna pembeda jurusan (Biru DPIB, Kuning TITL, Merah TP), formulir cetak cadangan, dan ATK meja loket.",
        "Menerapkan standar operasional prosedur (SOP) alur antrean satu arah (one-way traffic), pengamanan pos tamu, dan tata tertib lingkungan sekolah demi keselamatan (K3) dan kenyamanan bersama."
      ],
      members: [
        { no: 32, name: "Nurwahid", committeeRole: "Anggota", officialRole: "Tata Usaha" },
        { no: 33, name: "Agus Hariyanto", committeeRole: "Anggota", officialRole: "Tata Usaha" },
        { no: 34, name: "Agus Eko Supriyanto", committeeRole: "Anggota", officialRole: "Tata Usaha" },
        { no: 35, name: "Sanukri", committeeRole: "Anggota", officialRole: "Tata Usaha" }
      ]
    }
  ]
};

export function getAllCommitteeMembers(): CommitteeMember[] {
  const result: CommitteeMember[] = [];
  for (const exec of committeeData.executive) {
    result.push({
      no: exec.no,
      name: exec.name,
      committeeRole: exec.committeeRole,
      officialRole: exec.officialRole
    });
  }
  for (const coord of committeeData.coordinators) {
    result.push(coord.coordinator);
    for (const member of coord.members) {
      result.push(member);
    }
  }
  return result;
}
