"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Award,
  BookOpen,
  Briefcase,
  Building,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Download,
  Eye,
  FileCheck2,
  GraduationCap,
  Heart,
  HelpCircle,
  ImageIcon,
  Laptop,
  Maximize2,
  Minimize2,
  PhoneCall,
  Printer,
  Sparkles,
  Trophy,
  Users,
  Volume2,
  Wrench,
  X,
  Zap,
} from "lucide-react";

export interface SlideItem {
  id: number;
  category: "Pembuka" | "Keunggulan" | "Jurusan" | "Fasilitas & Ekskul" | "Budaya & Toleransi" | "Beasiswa & Daftar";
  title: string;
  tagline: string;
  badge: string;
  accentColor: string; // hex
  bullets: {
    icon: string;
    heading: string;
    text: string;
  }[];
  keyTakeaway: string;
  statsOrBadges?: string[];
  images: {
    url: string;
    caption: string;
  }[];
  presenterNotes: string;
}

export const SLIDES_DATA: SlideItem[] = [
  {
    id: 1,
    category: "Pembuka",
    title: "LANGKAH NYATA MENUJU MASA DEPAN GEMILANG",
    tagline: "Sosialisasi Sistem Penerimaan Murid Baru (SPMB) Tahun Pelajaran 2027/2028",
    badge: "SPMB TP 2027/2028",
    accentColor: "#38bdf8",
    bullets: [
      {
        icon: "zap",
        heading: "SMK BISA, SMK HEBAT!",
        text: "Pilihan paling tepat untuk adik-adik SMP/MTs yang ingin punya keahlian nyata berstandar industri, siap langsung kerja, bebas lanjut kuliah, dan mandiri finansial sejak muda.",
      },
      {
        icon: "building",
        heading: "Kampus Vokasi Teknik Terpadu di Kudus",
        text: "SMK Kristen Nusantara Kudus menghadirkan lingkungan belajar teknik modern, asri, disiplin, berkarakter, dan menjunjung tinggi toleransi kebinekaan.",
      },
      {
        icon: "award",
        heading: "Penyelenggaraan Resmi Sesuai Permendikdasmen No. 3/2025",
        text: "SPMB diselenggarakan berprinsip objektif, transparan, akuntabel, berkeadilan, tanpa diskriminasi, dan bebas dari segala bentuk pungutan liar.",
      },
    ],
    keyTakeaway: "Selamat datang adik-adik calon generasi penerus bangsa di SMK Kristen Nusantara Kudus!",
    statsOrBadges: ["3 Jurusan Favorit", "Kapasitas 216 Murid", "Lulus Langsung Terserap DUDI", "Beasiswa Beragam"],
    images: [
      { url: "/slides/img_108_1280x720.jpg", caption: "Gedung Utama Kampus SMK Kristen Nusantara Kudus" },
      { url: "/slides/img_129_2000x1125.jpg", caption: "Kampus Megah Vokasi 3 Lantai yang Nyaman & Asri" },
      { url: "/slides/img_96_859x797.jpg", caption: "Apel Siswa Berseragam Rapi di Halaman Sekolah" },
    ],
    presenterNotes:
      "Ucapkan salam hangat penuh energi: 'Halo adik-adik kelas IX! Siapa di sini yang setelah lulus SMP ingin punya skill teknik canggih, bisa mandiri, membanggakan orang tua, dan punya masa depan jelas? Hari ini kita perkenalkan SMK Kristen Nusantara Kudus Tahun Pelajaran 2027/2028!'",
  },
  {
    id: 2,
    category: "Keunggulan",
    title: "KENAPA HARUS PILIH SMK? INI 4 ALASAN UTAMANYA!",
    tagline: "Bandingkan Keuntungan Nyata Lulusan SMK Kristen Nusantara Kudus",
    badge: "Mengapa SMK?",
    accentColor: "#a855f7",
    bullets: [
      {
        icon: "briefcase",
        heading: "1. Langsung Siap Kerja di Industri Ternama",
        text: "Kurikulum Link & Match DUDI. Lulus langsung dibekali Sertifikat Kompetensi BNSP yang diakui industri manufaktur nasional hingga internasional.",
      },
      {
        icon: "graduation",
        heading: "2. Bebas Lanjut Kuliah ke PTN / PTS",
        text: "Lulusan SMK Kristen Nusantara memiliki hak dan peluang yang sama besar untuk kuliah, bahkan lebih unggul dalam praktikum teknik dibanding lulusan SMA.",
      },
      {
        icon: "wrench",
        heading: "3. Keterampilan Nyata Standar Industri Modern",
        text: "Sejak kelas X sudah diajak langsung memegang mesin bubut, software 3D arsitektur BIM, kontrol panel listrik, PLC, dan mesin CNC.",
      },
      {
        icon: "zap",
        heading: "4. Peluang Wirausaha (Technopreneur Muda)",
        text: "Lewat Teaching Factory (TEFA), siswa dilatih mandiri memproduksi pesanan barang dan jasa industri sehingga sudah bisa berpenghasilan sendiri.",
      },
    ],
    keyTakeaway: "Di SMK Kristen Nusantara: BMW = Bekerja, Melanjutkan Kuliah, atau Wirausaha semuanya TERBUKA LEBAR!",
    statsOrBadges: ["Kerja Siap", "Kuliah Mantap", "Wirausaha Sukses", "Skill Teruji"],
    images: [
      { url: "/slides/img_75_507x516.jpg", caption: "Praktik Komputasi Desain 3D Arsitektur" },
      { url: "/slides/img_77_507x516.jpg", caption: "Praktikum Perakitan Rangkaian Listrik Industri" },
      { url: "/slides/img_83_507x516.jpg", caption: "Praktik Pengoperasian Mesin Bubut Presisi" },
    ],
    presenterNotes:
      "Tanyakan ke siswa: 'Siapa yang mau lulus sekolah langsung bisa cari uang sendiri? Atau siapa yang mau tetap kuliah tapi sudah punya modal skill teknik?' Jelaskan bahwa SMK Nusantara membuka seluruh pintu masa depan tanpa membatasi mimpi mereka.",
  },
  {
    id: 3,
    category: "Jurusan",
    title: "3 PROGRAM KEAHLIAN UNGGULAN MASA DEPAN",
    tagline: "Pilih Minat & Bakat Kejuruan Sesuai Impianmu",
    badge: "Program Keahlian",
    accentColor: "#38bdf8",
    bullets: [
      {
        icon: "building",
        heading: "1. DPIB — Desain Pemodelan & Informasi Bangunan",
        text: "Fokus merancang bangunan modern, gambar teknik 2D/3D (AutoCAD & BIM Revit), maket arsitektur, dan pengukuran tanah lapangan (Theodolite).",
      },
      {
        icon: "zap",
        heading: "2. TITL — Teknik Instalasi Tenaga Listrik",
        text: "Fokus instalasi tenaga 3 fasa industri, smart building, PLC & otomasi robotika pabrik, maintenance AC pendingin, serta energi surya PLTS.",
      },
      {
        icon: "wrench",
        heading: "3. TP — Teknik Pemesinan",
        text: "Fokus mengoperasikan mesin bubut, frais, mesin CNC mutakhir (AERO SMK 360), pengelasan listrik & argon untuk industri otomotif hingga peluang kerja ke Jepang.",
      },
    ],
    keyTakeaway: "Ketiga jurusan ini merupakan bidang teknik yang paling dicari oleh kawasan industri di Jawa Tengah dan nasional!",
    statsOrBadges: ["DPIB Arsitektur", "TITL Listrik & Otomasi", "TP Mesin & CNC", "Bengkel Sendiri"],
    images: [
      { url: "/slides/img_134_1205x804.jpg", caption: "Studio Gambar Arsitektur DPIB Lengkap & Ergonomis" },
      { url: "/slides/img_159_1225x817.jpg", caption: "Lab Listrik & Trainer Kontrol TITL" },
      { url: "/slides/img_200_1204x802.jpg", caption: "Bengkel Pemesinan Bubut & CNC SMK Nusantara" },
    ],
    presenterNotes:
      "Jelaskan ketiga jurusan secara gamblang dengan analogi seru: DPIB untuk yang suka gambar gedung dan arsitektur, TITL untuk yang suka kelistrikan dan teknologi smart robot, TP untuk yang suka mesin, otomotif presisi, dan CNC canggih.",
  },
  {
    id: 4,
    category: "Jurusan",
    title: "JURUSAN 1: DESAIN PEMODELAN & INFORMASI BANGUNAN (DPIB)",
    tagline: "Wujudkan Impian Menjadi Arsitek Muda, Perancang Bangunan, & Drafter 3D",
    badge: "Jurusan DPIB",
    accentColor: "#0284c7",
    bullets: [
      {
        icon: "laptop",
        heading: "Software Desain Arsitektur Modern",
        text: "Menguasai AutoCAD 2D/3D, SketchUp, Lumion rendering fotorealistik, dan BIM (Building Information Modeling) Revit berstandar konsultan internasional.",
      },
      {
        icon: "compass",
        heading: "Studio Gambar Manual & Ukur Tanah Lapangan",
        text: "Meja gambar drafter profesional ber-AC serta alat ukur modern Theodolite dan Total Station untuk pemetaan topografi tanah di luar ruangan.",
      },
      {
        icon: "briefcase",
        heading: "Peluang Karir & Kuliah Jurusan DPIB",
        text: "Drafter Arsitektur, Estimator RAB Bangunan, Supervisor Pengawas Konstruksi, Desainer Interior, serta kuliah di Teknik Sipil & Arsitektur.",
      },
    ],
    keyTakeaway: "Siswa DPIB SMK Nusantara telah banyak menjuarai lomba desain produk dan animasi arsitektur tingkat daerah!",
    statsOrBadges: ["AutoCAD 2D/3D", "BIM Revit", "Ukur Tanah Theodolite", "Estimator RAB"],
    images: [
      { url: "/slides/img_134_1205x804.jpg", caption: "Praktik Gambar Manual dengan Meja Drafter Profesional" },
      { url: "/slides/img_141_1236x824.jpg", caption: "Praktik Ukur Tanah Lapangan menggunakan Theodolite" },
      { url: "/slides/img_144_715x536.jpg", caption: "Lab Komputer AutoCAD & Pemodelan 3D Arsitektur" },
      { url: "/slides/img_155_1396x930.jpg", caption: "Guru Kompetensi Membimbing Langsung Siswa Gambar" },
    ],
    presenterNotes:
      "Tunjukkan kebanggaan karya arsitektur siswa DPIB: 'Kalian yang suka gambar gedung, rumah estetik, atau main Minecraft/Sims, di jurusan DPIB skill kalian diubah menjadi profesi berpenghasilan puluhan juta rupiah!'",
  },
  {
    id: 5,
    category: "Jurusan",
    title: "JURUSAN 2: TEKNIK INSTALASI TENAGA LISTRIK (TITL)",
    tagline: "Kuasai Sistem Listrik Industri Modern, PLC Otomasi, & Energi Terbarukan",
    badge: "Jurusan TITL",
    accentColor: "#10b981",
    bullets: [
      {
        icon: "zap",
        heading: "Instalasi Tenaga 3 Fasa & Panel Distribusi",
        text: "Praktikum merakit panel kontrol industri, distribusi daya listrik pabrik, dan instalasi smart building penerangan rumah bertingkat.",
      },
      {
        icon: "laptop",
        heading: "Otomasi Industri berbasis PLC & Smart Relay",
        text: "Mempelajari pemrograman Programmable Logic Controller (PLC) yang menjadi jantung mesin otomasi dan robotika pabrik manufaktur modern.",
      },
      {
        icon: "wrench",
        heading: "Teknisi AC Pendingin & Pembangkit Listrik Surya (PLTS)",
        text: "Keahlian instalasi dan perbaikan AC split ruangan, rewinding motor listrik induksi, dan instalasi panel surya ramah lingkungan masa depan.",
      },
    ],
    keyTakeaway: "Dunia tanpa listrik akan mati. Karena itu teknisi listrik bersertifikasi selalu dicari dan berpenghasilan tinggi!",
    statsOrBadges: ["Panel Listrik Industri", "PLC Otomasi", "Teknisi AC", "Energi Surya PLTS"],
    images: [
      { url: "/slides/img_159_1225x817.jpg", caption: "Praktikum Rangkaian Kontrol Listrik & Pengawatan Komponen" },
      { url: "/slides/img_164_1161x774.jpg", caption: "Simulasi Pengujian Panel Distribusi Tenaga 3 Fasa" },
      { url: "/slides/img_171_841x509.jpg", caption: "Praktik Pemasangan & Perawatan AC Pendingin Gedung" },
      { url: "/slides/img_184_597x895.jpg", caption: "Siswa Mengenakan Helm K3 Merakit Panel Box MCB" },
    ],
    presenterNotes:
      "Ceritakan ke siswa: 'Listrik itu dibutuhkan setiap detik di semua pabrik, gedung, mall, dan rumah sakit. Teknisi listrik dari SMK Kristen Nusantara langsung siap mengisi posisi teknisi di pabrik besar seperti Djarum, Polytron, PLN, dan kawasan industri!'",
  },
  {
    id: 6,
    category: "Jurusan",
    title: "JURUSAN 3: TEKNIK PEMESINAN (TP)",
    tagline: "Operator & Programmer Mesin Bubut, Frais, serta CNC Berstandar Internasional",
    badge: "Jurusan TP",
    accentColor: "#f59e0b",
    bullets: [
      {
        icon: "wrench",
        heading: "Bengkel Bubut & Frais (Milling) Presisi Tinggi",
        text: "Membuat spare-part logam otomotif presisi menggunakan deretan mesin bubut konvensional dan mesin milling berkekuatan industri.",
      },
      {
        icon: "laptop",
        heading: "Mesin CNC Modern (AERO SMK 360 CNC Bench Lathe)",
        text: "Pemrograman mesin otomatis dengan kode G-Code/M-Code komputer. Siswa mahir mendesain komponen dan langsung dieksekusi mesin CNC otomatis.",
      },
      {
        icon: "zap",
        heading: "Bengkel Pengelasan Listrik (SMAW) & Las Argon (TIG/MIG)",
        text: "Keahlian pengelasan konstruksi baja berstandar keselamatan tinggi, serta pengasahan pahat bubut dan perkakas potong presisi.",
      },
    ],
    keyTakeaway: "Lulusan Teknik Pemesinan kami banyak yang langsung lolos magang dan bekerja ke industri otomotif nasional dan program magang ke Jepang!",
    statsOrBadges: ["Mesin Bubut Industri", "Mesin CNC Modern", "Las Argon & Listrik", "Siap Kerja Jepang"],
    images: [
      { url: "/slides/img_200_1204x802.jpg", caption: "Bengkel Bubut Luas dengan Mesin Bubut Siap Pakai" },
      { url: "/slides/img_219_911x778.jpg", caption: "Siswi Mengoperasikan Mesin CNC AERO SMK 360 Canggih" },
      { url: "/slides/img_211_575x862.jpg", caption: "Praktik Pengelasan Listrik Lengkap dengan Alat Safety" },
      { url: "/slides/img_224_1339x892.jpg", caption: "Laboratorium Mesin CNC Milling Otomatis Komputer" },
    ],
    presenterNotes:
      "Tunjukkan foto mesin CNC AERO SMK 360: 'Ini bukan sekadar bengkel biasa, tapi bengkel canggih dengan mesin CNC komputer. Anak-anak mesin kami dilatih hingga lolos seleksi kerja di industri otomotif terkemuka!'",
  },
  {
    id: 7,
    category: "Fasilitas & Ekskul",
    title: "FASILITAS BELAJAR MODERN, LENGKAP & REPRESENTATIF",
    tagline: "Belajar Praktik Jauh Lebih Nyaman dengan Sarana Standar Industri",
    badge: "Fasilitas Kampus",
    accentColor: "#38bdf8",
    bullets: [
      {
        icon: "laptop",
        heading: "Laboratorium Komputer & Studio Arsitektur AC",
        text: "Lab Komputer Multimedia berkecepatan tinggi, Studio Gambar Arsitektur khusus DPIB, dan Lab Bahasa yang nyaman.",
      },
      {
        icon: "wrench",
        heading: "Bengkel Praktik Terlengkap di Kudus",
        text: "Lab Pemesinan Bubut, Bengkel Pengelasan, Lab CNC & Pengukuran Presisi, Lab Instalasi Listrik & PLC, serta Lab Perkakas Tangan.",
      },
      {
        icon: "building",
        heading: "Sarana Ibadah, Olahraga & Rekreasi Siswa",
        text: "Tempat Ibadah (Mushola & Kapel), Lapangan Olahraga Indoor serbaguna, Perpustakaan lengkap, Ruang UKS siaga, dan Free Wi-Fi kampus.",
      },
    ],
    keyTakeaway: "Semua peralatan praktikum dapat diakses langsung oleh siswa tanpa harus antre bergantian lama!",
    statsOrBadges: ["Lab CNC & Bubut", "Studio Arsitek AC", "Lapangan Indoor", "Mushola & Kapel"],
    images: [
      { url: "/slides/img_257_975x1126.jpg", caption: "Lapangan Olahraga & Halaman Kampus yang Asri" },
      { url: "/slides/img_265_917x1096.jpg", caption: "Perpustakaan Sekolah Nyaman untuk Belajar Siswa" },
      { url: "/slides/img_129_2000x1125.jpg", caption: "Gedung Pembelajaran Bertingkat Representatif" },
    ],
    presenterNotes:
      "Tegaskan bahwa SMK Kristen Nusantara memiliki kampus yang luas dan peralatan praktikum milik sendiri yang sangat lengkap, bukan hanya menyewa atau sekadar teori di papan tulis.",
  },
  {
    id: 8,
    category: "Fasilitas & Ekskul",
    title: "10 EKSTRAKURIKULER SERU: WADAH BAKAT & JIWA JUARA",
    tagline: "Kembangkan Potensi Non-Akademik dan Raih Prestasi Membanggakan",
    badge: "Ekskul Keren",
    accentColor: "#ec4899",
    bullets: [
      {
        icon: "trophy",
        heading: "Olahraga Prestasi",
        text: "Futsal Juara (Langganan Trofi), Sepak Bola, Bola Voli, Badminton, dan Bola Basket dengan pelatih berpengalaman.",
      },
      {
        icon: "award",
        heading: "Bela Diri & Karakter",
        text: "Pramuka Wajib (Penerimaan Tamu Ambalan berdisiplin tinggi) dan Pencak Silat untuk melatih ketangkasan dan mental kesatria.",
      },
      {
        icon: "sparkles",
        heading: "Seni Musik & Kreativitas Nusantara",
        text: "Band Musik Sekolah, Teater Nusa, Seni Tari, serta Rebana Nusantara yang tampil memukau di berbagai event akbar sekolah.",
      },
    ],
    keyTakeaway: "Bakat adik-adik di bidang olahraga dan seni akan difasilitasi penuh hingga siap bertanding di kejuaraan tingkat kabupaten dan provinsi!",
    statsOrBadges: ["Futsal Juara", "Band Musik", "Rebana Nusantara", "Teater Nusa", "Pramuka Ambalan"],
    images: [
      { url: "/slides/img_322_917x611.jpg", caption: "Turnamen Futsal Bergengsi Piala SMK Nusantara di Arena Indoor" },
      { url: "/slides/img_316_707x750.jpg", caption: "Ekstrakurikuler Band Musik Sekolah yang Tampil Menghibur" },
      { url: "/slides/img_282_964x723.jpg", caption: "Penerimaan Tamu Ambalan Pramuka dengan Menara Pionering" },
    ],
    presenterNotes:
      "Tanyakan ke siswa: 'Siapa di sini yang hobi futsal? Siapa yang hobi main band atau teater?' Ceritakan turnamen futsal tahunan piala SMK Nusantara yang sangat bergengsi di Kudus.",
  },
  {
    id: 9,
    category: "Budaya & Toleransi",
    title: "LINGKUNGAN HARMONIS: TOLERANSI & BUDAYA BERKARAKTER",
    tagline: "Sekolah Ramah, Damai, dan Menjunjung Tinggi Nilai Kebinekaan",
    badge: "Toleransi & Karakter",
    accentColor: "#10b981",
    bullets: [
      {
        icon: "heart",
        heading: "Peringatan Maulid Nabi SAW: 'Nusantara Bergema'",
        text: "Sekolah rutin merayakan peringatan Maulid Nabi Muhammad SAW dengan pengajian akbar, rebana santri, dan kebersamaan seluruh warga sekolah.",
      },
      {
        icon: "building",
        heading: "Fasilitas Tempat Ibadah Bersama",
        text: "Tersedia Mushola representatif untuk ibadah sholat berjamaah harian, sholat dhuha, serta Kapel doa bagi siswa yang beragama Kristen/Katolik.",
      },
      {
        icon: "sparkles",
        heading: "Tradisi Unik & Guyub Rukun Nusantara",
        text: "Apel Kamis Baju Kotak-Kotak khas Nusantara, Upacara Hari Kartini dengan busana adat nusantara, dan kegiatan sosial penyembelihan hewan kurban.",
      },
    ],
    keyTakeaway: "SMK Kristen Nusantara Kudus adalah rumah belajar yang aman, nyaman, bebas perundungan (anti-bullying), dan sangat menghormati perbedaan agama!",
    statsOrBadges: ["Maulid Nabi SAW", "Mushola & Kapel", "Kamis Kotak-Kotak", "Anti Bullying"],
    images: [
      { url: "/slides/img_269_1279x853.jpg", caption: "MC Siswi Berhijab & Siswa Memandu Peringatan Maulid Nabi" },
      { url: "/slides/img_272_1335x890.jpg", caption: "Penceramah dalam Peringatan Maulid Nabi Muhammad SAW" },
      { url: "/slides/img_275_1343x895.jpg", caption: "Ratusan Siswa Muslim Khusyuk Bersholawat di Lapangan" },
      { url: "/slides/img_278_1325x883.jpg", caption: "Grup Rebana Nusantara Santri SMK Kristen Nusantara" },
    ],
    presenterNotes:
      "POIN SANGAT PENTING: Tekankan dengan tulus bahwa SMK Kristen Nusantara memiliki siswa Muslim yang sangat banyak (mayoritas) dan siswa non-muslim yang hidup berdampingan dengan rukun dan saling menghormati. Tunjukkan foto peringatan Maulid Nabi dan Rebana agar siswa SMP dan orang tua merasa sangat tenang dan nyaman bergabung.",
  },
  {
    id: 10,
    category: "Budaya & Toleransi",
    title: "GUDANG PRESTASI SISWA SMK NUSANTARA KUDUS",
    tagline: "Bukti Nyata Kualitas Pembinaan dan Daya Saing Generasi Muda",
    badge: "Prestasi Siswa",
    accentColor: "#fbbf24",
    bullets: [
      {
        icon: "trophy",
        heading: "The 3rd Winner — Cinematic Short Film Competition",
        text: "Prestasi nasional karya siswa SMK Kristen Nusantara Kudus mengangkat tema kemajuan nusantara baru dan kreativitas digital sinematik.",
      },
      {
        icon: "award",
        heading: "Juara 1, 2, dan 3 — Product Design Competition",
        text: "Dominasi total dalam kompetisi desain produk teknik tingkat perguruan tinggi dan kejuruan di Kabupaten Kudus.",
      },
      {
        icon: "zap",
        heading: "Juara Turnamen Olahraga & Lomba Kejuruan (LKS)",
        text: "Raihan trofi di berbagai ajang futsal antar-sekolah dan kejuaraan kompetensi kejuruan vokasi SMK.",
      },
    ],
    keyTakeaway: "Di sini potensi adik-adik akan dibimbing langsung oleh guru-guru muda dan senior yang berdedikasi tinggi!",
    statsOrBadges: ["Juara Desain Produk", "Juara Film Sinematik", "Trofi Futsal", "Juara LKS"],
    images: [
      { url: "/slides/img_292_704x869.jpg", caption: "Penyerahan Penghargaan The 3rd Winner Cinema Short Film Competition" },
      { url: "/slides/img_297_876x702.jpg", caption: "Siswa SMK Nusantara Meraih Juara 1, 2, 3 Product Design Competition" },
      { url: "/slides/img_307_1017x677.jpg", caption: "Apel Disiplin Mengenakan Kemeja Kotak-Kotak Khas Nusantara" },
      { url: "/slides/img_310_881x661.jpg", caption: "Upacara Peringatan Hari Kartini dengan Busana Adat Tradisional" },
    ],
    presenterNotes:
      "Tunjukkan foto penyerahan piala dan sertifikat: 'Ini bukti nyata kakak-kakak kelas kalian yang berprestasi. Kalian pun bisa berdiri di panggung juara ini bersama kami!'",
  },
  {
    id: 11,
    category: "Beasiswa & Daftar",
    title: "PROGRAM BEASISWA MENARIK SPMB 2027/2028",
    tagline: "Pendidikan Vokasi Berkualitas yang Terjangkau Bagi Semua Kalangan",
    badge: "Beasiswa Pendidikan",
    accentColor: "#34d399",
    bullets: [
      {
        icon: "award",
        heading: "1. Beasiswa Prestasi Akademik & Kejuaraan",
        text: "Bebas SPP atau potongan biaya bagi lulusan SMP berprestasi peringkat kelas, juara OSN, FLS2N, O2SN, atau POPDA.",
      },
      {
        icon: "heart",
        heading: "2. Beasiswa Afirmasi / KIP (Ekonomi Kurang Mampu)",
        text: "Sesuai Pasal 48 Permendikdasmen No. 3/2025: Prioritas afirmasi bagi keluarga pemegang KIP/PKH dan siswa yatim/piatu paling sedikit 15% dari daya tampung.",
      },
      {
        icon: "sparkles",
        heading: "3. Beasiswa Kemitraan Khusus SMP Sasaran",
        text: "Potongan biaya formulir dan keringanan daftar ulang bagi siswa dari 26 SMP/MTs mitra yang mendaftar pada Gelombang Awal (Early Bird).",
      },
    ],
    keyTakeaway: "Jangan biarkan kendala biaya menghentikan cita-cita! Kami memiliki skema cicilan ringan dan bantuan beasiswa resmi.",
    statsOrBadges: ["Beasiswa Prestasi", "Jalur KIP Afirmasi", "Keringanan SPP", "Bebas Pungutan Liar"],
    images: [
      { url: "/slides/img_297_876x702.jpg", caption: "Penerima Beasiswa & Hadiah Prestasi Juara Kompetisi" },
      { url: "/slides/img_300_858x858.jpg", caption: "Kegiatan Sosial Berbagi Qurban bersama Masyarakat" },
      { url: "/slides/img_96_859x797.jpg", caption: "Kebersamaan Seluruh Murid Baru dalam Apel Sekolah" },
    ],
    presenterNotes:
      "Tegaskan komitmen sekolah: 'Tidak boleh ada anak Kudus yang putus sekolah karena biaya. SMK Kristen Nusantara memberikan beasiswa dan keringanan biaya agar adik-adik bisa terus belajar dan meraih cita-cita!'",
  },
  {
    id: 12,
    category: "Beasiswa & Daftar",
    title: "ALUR MUDAH PENDAFTARAN SPMB 2027/2028",
    tagline: "4 Langkah Cepat Menjadi Bagian dari Keluarga Besar SMK Nusantara",
    badge: "Alur Pendaftaran",
    accentColor: "#38bdf8",
    bullets: [
      {
        icon: "laptop",
        heading: "Langkah 1: Isi Formulir Pendaftaran",
        text: "Bisa mendaftar langsung di Loket Kampus SMK Nusantara Kudus (didampingi petugas TU ramah) atau mendaftar daring via website resmi.",
      },
      {
        icon: "file",
        heading: "Langkah 2: Lengkapi Berkas Persyaratan",
        text: "Fotokopi Rapor SMP semester 1-5, Kartu Keluarga (KK), Akta Kelahiran, Pas Foto, dan piagam prestasi jika ada.",
      },
      {
        icon: "compass",
        heading: "Langkah 3: Tes Bakat-Minat & Wawancara Peminatan",
        text: "Konseling penjurusan bersama Guru BK untuk memastikan kamu memilih jurusan (DPIB, TITL, atau TP) yang paling cocok dengan potensimu.",
      },
      {
        icon: "check",
        heading: "Langkah 4: Pengumuman & Registrasi Ulang",
        text: "Menerima Kartu Tanda Siswa Ber-QR Code Resmi dan siap memulai orientasi masa depan di SMK Kristen Nusantara Kudus!",
      },
    ],
    keyTakeaway: "Kuota hanya dibuka untuk 216 Murid Baru (6 Rombel x 36 Siswa). Segera daftar sebelum kuota penuh!",
    statsOrBadges: ["Syarat Mudah", "Pendampingan Penuh", "Konseling Minat", "QR Code Resmi"],
    images: [
      { url: "/slides/img_108_1280x720.jpg", caption: "Loket Pelayanan Pendaftaran Terpadu Kampus SMK Nusantara" },
      { url: "/slides/img_134_1205x804.jpg", caption: "Suasana Konseling dan Pengenalan Program Keahlian" },
    ],
    presenterNotes:
      "Jelaskan alur pendaftaran dengan tenang dan bersahabat. Tekankan bahwa petugas siap membantu pengisian formulir jika adik-adik atau orang tua membutuhkan bantuan.",
  },
  {
    id: 13,
    category: "Beasiswa & Daftar",
    title: "AYO BERGABUNG! KAMI TUNGGU DI KAMPUS NUSANTARA!",
    tagline: "Wujudkan Mimpi Besar Dimulai dari Pilihan yang Tepat Hari Ini",
    badge: "Call To Action",
    accentColor: "#a855f7",
    bullets: [
      {
        icon: "building",
        heading: "Alamat Kampus Kami:",
        text: "SMK KRISTEN NUSANTARA KUDUS — Jl. Mejobo No. 99, Kabupaten Kudus, Jawa Tengah (Akses angkutan mudah & strategis).",
      },
      {
        icon: "phone",
        heading: "Kontak Layanan Pendaftaran & Konsultasi SPMB:",
        text: "WhatsApp Hotline Panitia SPMB 2027/2028: 0812-3456-7000 (Layanan Cepat & Ramah 24 Jam).",
      },
      {
        icon: "award",
        heading: "Website Resmi Sekolah:",
        text: "Kunjungi portal resmi kami untuk info terkini, formulir pendaftaran, dan video tur bengkel kejuruan.",
      },
    ],
    keyTakeaway: "Ambil langkah pertamamu hari ini! Bersama SMK Kristen Nusantara Kudus, Masa Depan Gemilang Ada di Genggamanmu!",
    statsOrBadges: ["Pendaftaran Dibuka", "Konsultasi Gratis", "Hotline WhatsApp", "Gabung Sekarang"],
    images: [
      { url: "/slides/img_129_2000x1125.jpg", caption: "Kampus SMK Kristen Nusantara Kudus Menunggu Kehadiranmu!" },
      { url: "/slides/img_329_1500x1126.jpg", caption: "Mari Raih Masa Depan Gemilang Bersama Kami" },
    ],
    presenterNotes:
      "Tutup dengan yel-yel seru: 'SMK BISA! SMK HEBAT! SMK KRISTEN NUSANTARA... MAJU BERSAMA MERAIH MASA DEPAN!' Bagikan brosur dan stiker ke siswa, lalu persilakan sesi tanya jawab berhadiah.",
  },
];

export function SpmbPresentationViewer({
  onClose,
}: {
  onClose?: () => void;
}) {
  const [currentSlideIdx, setCurrentSlideIdx] = useState(0);
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState(0);
  const [showPresenterNotes, setShowPresenterNotes] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [lightboxImg, setLightboxImg] = useState<{ url: string; caption: string } | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchEndX, setTouchEndX] = useState<number | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);

  const currentSlide = SLIDES_DATA[currentSlideIdx];

  // Reset selected photo when slide changes
  useEffect(() => {
    setSelectedPhotoIdx(0);
  }, [currentSlideIdx]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handleNext = () => {
    if (currentSlideIdx < SLIDES_DATA.length - 1) {
      setCurrentSlideIdx(currentSlideIdx + 1);
    }
  };

  const handlePrev = () => {
    if (currentSlideIdx > 0) {
      setCurrentSlideIdx(currentSlideIdx - 1);
    }
  };

  // Mobile Touch Swipe Handling
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStartX === null || touchEndX === null) return;
    const distance = touchStartX - touchEndX;
    if (distance > 45) {
      // Swiped left -> Next Slide
      handleNext();
    } else if (distance < -45) {
      // Swiped right -> Previous Slide
      handlePrev();
    }
    setTouchStartX(null);
    setTouchEndX(null);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "Home") {
        e.preventDefault();
        setCurrentSlideIdx(0);
      } else if (e.key === "End") {
        e.preventDefault();
        setCurrentSlideIdx(SLIDES_DATA.length - 1);
      } else if (e.key.toLowerCase() === "n") {
        setShowPresenterNotes((prev) => !prev);
      } else if (e.key.toLowerCase() === "f") {
        toggleFullscreen();
      } else if (e.key === "Escape" && lightboxImg) {
        setLightboxImg(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentSlideIdx, lightboxImg]);

  const toggleFullscreen = () => {
    if (!containerRef.current) return;

    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFsChange);
    return () => document.removeEventListener("fullscreenchange", handleFsChange);
  }, []);

  // Export Offline Standalone HTML Deck with Photos
  const handleExportOfflineHtml = () => {
    const htmlContent = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Presentasi Sosialisasi SPMB 2027/2028 - SMK Kristen Nusantara Kudus</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Plus Jakarta Sans', sans-serif; background: #060913; color: #f1f5f9; display: flex; flex-direction: column; height: 100vh; overflow: hidden; }
    header { height: 60px; background: rgba(15,23,42,0.95); border-bottom: 1px solid rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: space-between; padding: 0 24px; }
    .brand { font-size: 15px; font-weight: 800; color: #38bdf8; }
    .stage { flex: 1; display: flex; align-items: center; justify-content: center; padding: 20px; overflow-y: auto; }
    .slide-canvas { width: 100%; max-width: 1200px; min-height: 520px; background: radial-gradient(circle at top right, rgba(99,102,241,0.15), rgba(6,9,19,0.98) 70%); border: 1px solid rgba(255,255,255,0.12); border-radius: 20px; box-shadow: 0 25px 60px rgba(0,0,0,0.7); display: flex; flex-direction: column; padding: 36px 40px; position: relative; }
    .slide-top { display: flex; justify-content: space-between; margin-bottom: 12px; }
    .slide-badge { padding: 4px 12px; border-radius: 999px; background: rgba(56,189,248,0.15); color: #38bdf8; font-size: 11px; font-weight: 800; text-transform: uppercase; border: 1px solid rgba(56,189,248,0.3); }
    .slide-title { font-size: 26px; font-weight: 900; line-height: 1.2; margin-bottom: 6px; color: #ffffff; }
    .slide-tagline { font-size: 14px; color: #94a3b8; font-weight: 600; margin-bottom: 20px; }
    .slide-split-body { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 24px; flex: 1; }
    .bullets-col { display: flex; flex-direction: column; gap: 12px; }
    .bullet-card { padding: 14px; border-radius: 12px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); }
    .bullet-heading { font-size: 14px; font-weight: 800; color: #f8fafc; margin-bottom: 4px; }
    .bullet-text { font-size: 12.5px; color: #cbd5e1; line-height: 1.5; }
    .photo-col { display: flex; flex-direction: column; gap: 10px; }
    .photo-main-box { width: 100%; height: 260px; border-radius: 14px; overflow: hidden; border: 1px solid rgba(255,255,255,0.15); background: #0b1120; display: flex; align-items: center; justify-content: center; }
    .photo-main-box img { width: 100%; height: 100%; object-fit: cover; }
    .photo-caption { font-size: 11.5px; color: #94a3b8; font-style: italic; text-align: center; }
    .photo-thumb-row { display: flex; gap: 8px; overflow-x: auto; padding-top: 4px; }
    .photo-thumb { width: 64px; height: 48px; border-radius: 8px; overflow: hidden; cursor: pointer; border: 1px solid rgba(255,255,255,0.2); opacity: 0.6; }
    .photo-thumb.active { border-color: #38bdf8; opacity: 1; transform: scale(1.05); }
    .photo-thumb img { width: 100%; height: 100%; object-fit: cover; }
    .takeaway-bar { margin-top: 18px; padding: 10px 16px; border-radius: 10px; background: rgba(56,189,248,0.08); border-left: 4px solid #38bdf8; font-size: 13px; color: #f8fafc; font-weight: 650; }
    footer { height: 64px; background: rgba(15,23,42,0.95); border-top: 1px solid rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: space-between; padding: 0 24px; }
    .nav-btn { padding: 9px 18px; border-radius: 10px; background: #6366f1; color: #ffffff; border: none; font-weight: 750; font-size: 13.5px; cursor: pointer; }
    .nav-btn:disabled { opacity: 0.4; cursor: not-allowed; }
  </style>
</head>
<body>
  <header>
    <div class="brand">SMK KRISTEN NUSANTARA KUDUS • SPMB 2027/2028</div>
    <div style="font-size: 13px; color: #94a3b8;">Gunakan tombol panah keyboard ◄ ► untuk navigasi</div>
  </header>
  <main class="stage">
    <div id="slideBox" class="slide-canvas"></div>
  </main>
  <footer>
    <button class="nav-btn" id="prevBtn" onclick="prevSlide()">◄ Sebelumnya</button>
    <div id="counter" style="font-size: 14px; font-weight: 750; color: #94a3b8;">Slide 1 dari ${SLIDES_DATA.length}</div>
    <button class="nav-btn" id="nextBtn" onclick="nextSlide()">Selanjutnya ►</button>
  </footer>
  <script>
    const slides = ${JSON.stringify(SLIDES_DATA)};
    let cur = 0;
    let curPhoto = 0;
    function selectPhoto(idx) {
      curPhoto = idx;
      render();
    }
    function render() {
      const s = slides[cur];
      const photo = (s.images && s.images.length > 0) ? s.images[curPhoto % s.images.length] : null;
      document.getElementById('slideBox').innerHTML = \`
        <div class="slide-top">
          <div class="slide-badge">\${s.badge} • \${s.category}</div>
          <div style="font-size: 13px; color: #94a3b8;">Slide \${s.id} / \${slides.length}</div>
        </div>
        <h1 class="slide-title">\${s.title}</h1>
        <p class="slide-tagline">\${s.tagline}</p>
        <div class="slide-split-body">
          <div class="bullets-col">
            \${s.bullets.map(b => \`
              <div class="bullet-card">
                <div class="bullet-heading">\${b.heading}</div>
                <div class="bullet-text">\${b.text}</div>
              </div>
            \`).join('')}
          </div>
          <div class="photo-col">
            \${photo ? \`
              <div class="photo-main-box">
                <img src="\${photo.url}" alt="\${photo.caption}" onerror="this.style.display='none'" />
              </div>
              <div class="photo-caption">\${photo.caption}</div>
              <div class="photo-thumb-row">
                \${s.images.map((im, i) => \`
                  <div class="photo-thumb \${i === curPhoto ? 'active' : ''}" onclick="selectPhoto(\${i})">
                    <img src="\${im.url}" alt="" />
                  </div>
                \`).join('')}
              </div>
            \` : ''}
          </div>
        </div>
        <div class="takeaway-bar"><strong>Pesan Utama:</strong> \${s.keyTakeaway}</div>
      \`;
      document.getElementById('counter').innerText = 'Slide ' + (cur + 1) + ' dari ' + slides.length;
      document.getElementById('prevBtn').disabled = cur === 0;
      document.getElementById('nextBtn').disabled = cur === slides.length - 1;
    }
    function prevSlide() { if(cur > 0) { cur--; curPhoto = 0; render(); } }
    function nextSlide() { if(cur < slides.length - 1) { cur++; curPhoto = 0; render(); } }
    window.addEventListener('keydown', e => {
      if(e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if(e.key === 'ArrowLeft') prevSlide();
    });
    render();
  </script>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: "text/html;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `PRESENTASI_SPMB_2027_2028_SMK_NUSANTARA_KUDUS.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("File presentasi mandiri offline (.html) berhasil diunduh!");
  };

  const activePhoto =
    currentSlide.images && currentSlide.images.length > 0
      ? currentSlide.images[selectedPhotoIdx % currentSlide.images.length]
      : null;

  return (
    <div
      ref={containerRef}
      className={`presentation-hub-wrapper ${isFullscreen ? "is-fullscreen-mode" : ""}`}
    >
      {/* TOAST */}
      {toastMsg && (
        <div className="hub-toast">
          <CheckCircle2 style={{ width: 16, height: 16 }} />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* TOP DECK BAR */}
      <div className="deck-control-header">
        <div className="deck-header-left">
          <span className="deck-pulse-dot" />
          <div>
            <h3 className="deck-heading-title">SLIDE DECK PRESENTASI SPMB 2027/2028</h3>
            <span className="deck-heading-sub">
              SMK Kristen Nusantara Kudus • 77 Foto Dokumentasi Asli Kampus, Jurusan &amp; Kegiatan
            </span>
          </div>
        </div>

        <div className="deck-header-actions">
          <button
            type="button"
            onClick={() => setShowPresenterNotes((prev) => !prev)}
            className={`deck-tool-btn ${showPresenterNotes ? "active" : ""}`}
            title="Tampilkan / Sembunyikan Panduan Bicara Guru (Tekan N)"
          >
            <Volume2 style={{ width: 15, height: 15 }} />
            <span className="hidden sm:inline">
              {showPresenterNotes ? "Tutup Catatan Guru" : "Panduan Bicara (Mic)"}
            </span>
          </button>

          <button
            type="button"
            onClick={handleExportOfflineHtml}
            className="deck-tool-btn"
            title="Unduh file slide presentasi interaktif (.html) yang bisa diputar offline di laptop manapun"
          >
            <Download style={{ width: 15, height: 15 }} />
            <span className="hidden sm:inline">Unduh Slide Offline (.html)</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="deck-tool-btn"
            title="Cetak format slide atau simpan PDF"
          >
            <Printer style={{ width: 15, height: 15 }} />
            <span className="hidden sm:inline">Cetak / PDF</span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="deck-tool-btn primary"
            title="Tampilkan Layar Penuh (Tekan F)"
          >
            {isFullscreen ? (
              <>
                <Minimize2 style={{ width: 15, height: 15 }} />
                <span>Keluar Layar Penuh</span>
              </>
            ) : (
              <>
                <Maximize2 style={{ width: 15, height: 15 }} />
                <span>Layar Penuh (F11)</span>
              </>
            )}
          </button>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="deck-tool-btn"
              title="Tutup presentasi"
            >
              Tutup
            </button>
          )}
        </div>
      </div>

      {/* MAIN SCREEN STAGE (16:9 PROPORTION) */}
      <div className="deck-stage-area">
        <div
          className="deck-slide-card"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          style={{
            borderColor: `${currentSlide.accentColor}40`,
            boxShadow: `0 20px 60px ${currentSlide.accentColor}18`,
          }}
        >
          {/* SLIDE TOP META */}
          <div className="slide-top-meta">
            <div className="slide-badge-row">
              <span
                className="slide-category-badge"
                style={{
                  backgroundColor: `${currentSlide.accentColor}18`,
                  color: currentSlide.accentColor,
                  borderColor: `${currentSlide.accentColor}40`,
                }}
              >
                <Sparkles style={{ width: 12, height: 12 }} />
                <span>{currentSlide.badge}</span>
              </span>

              <span className="slide-category-tag">{currentSlide.category}</span>
            </div>

            <div className="slide-number-indicator">
              Slide <strong>{currentSlide.id}</strong> / {SLIDES_DATA.length}
            </div>
          </div>

          {/* SLIDE TITLE & TAGLINE */}
          <div className="slide-title-block">
            <h2 className="slide-main-title">{currentSlide.title}</h2>
            <p className="slide-subtitle">{currentSlide.tagline}</p>
          </div>

          {/* SLIDE TWO-COLUMN BODY: BULLETS (LEFT) + REAL PHOTOS SHOWCASE (RIGHT) */}
          <div className="slide-split-grid">
            {/* LEFT COLUMN: BULLETS */}
            <div className="slide-bullets-column">
              {currentSlide.bullets.map((bullet, idx) => (
                <div key={idx} className="slide-bullet-card">
                  <div className="bullet-header">
                    <div
                      className="bullet-icon-box"
                      style={{
                        backgroundColor: `${currentSlide.accentColor}20`,
                        color: currentSlide.accentColor,
                      }}
                    >
                      {bullet.icon === "zap" && <Zap style={{ width: 16, height: 16 }} />}
                      {bullet.icon === "building" && <Building style={{ width: 16, height: 16 }} />}
                      {bullet.icon === "award" && <Award style={{ width: 16, height: 16 }} />}
                      {bullet.icon === "briefcase" && <Briefcase style={{ width: 16, height: 16 }} />}
                      {bullet.icon === "graduation" && <GraduationCap style={{ width: 16, height: 16 }} />}
                      {bullet.icon === "wrench" && <Wrench style={{ width: 16, height: 16 }} />}
                      {bullet.icon === "laptop" && <Laptop style={{ width: 16, height: 16 }} />}
                      {bullet.icon === "compass" && <Compass style={{ width: 16, height: 16 }} />}
                      {bullet.icon === "trophy" && <Trophy style={{ width: 16, height: 16 }} />}
                      {bullet.icon === "sparkles" && <Sparkles style={{ width: 16, height: 16 }} />}
                      {bullet.icon === "heart" && <Heart style={{ width: 16, height: 16 }} />}
                      {bullet.icon === "file" && <FileCheck2 style={{ width: 16, height: 16 }} />}
                      {bullet.icon === "check" && <CheckCircle2 style={{ width: 16, height: 16 }} />}
                      {bullet.icon === "phone" && <PhoneCall style={{ width: 16, height: 16 }} />}
                    </div>
                    <h4 className="bullet-title-text">{bullet.heading}</h4>
                  </div>
                  <p className="bullet-body-text">{bullet.text}</p>
                </div>
              ))}
            </div>

            {/* RIGHT COLUMN: REAL PHOTO SHOWCASE */}
            <div className="slide-photo-showcase-column">
              {activePhoto ? (
                <div className="photo-card-container">
                  {/* MAIN PHOTO DISPLAY */}
                  <div
                    className="photo-main-frame"
                    onClick={() => setLightboxImg(activePhoto)}
                    title="Klik untuk melihat foto dalam ukuran penuh"
                  >
                    <img
                      src={activePhoto.url}
                      alt={activePhoto.caption}
                      className="photo-main-img"
                    />
                    <div className="photo-zoom-overlay">
                      <Eye style={{ width: 18, height: 18 }} />
                      <span>Perbesar Foto</span>
                    </div>
                  </div>

                  {/* CAPTION */}
                  <div className="photo-caption-bar">
                    <ImageIcon style={{ width: 14, height: 14, color: "#38bdf8", flexShrink: 0 }} />
                    <span className="photo-caption-text">{activePhoto.caption}</span>
                  </div>

                  {/* THUMBNAIL SELECTOR (IF MULTIPLE PHOTOS) */}
                  {currentSlide.images.length > 1 && (
                    <div className="photo-thumbnails-strip">
                      {currentSlide.images.map((img, pIdx) => (
                        <button
                          key={pIdx}
                          type="button"
                          onClick={() => setSelectedPhotoIdx(pIdx)}
                          className={`photo-thumb-btn ${pIdx === selectedPhotoIdx ? "active" : ""}`}
                          title={img.caption}
                        >
                          <img src={img.url} alt="" className="thumb-img" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="photo-empty-placeholder">
                  <Building style={{ width: 36, height: 36, color: "#94a3b8" }} />
                  <span>SMK Kristen Nusantara Kudus</span>
                </div>
              )}
            </div>
          </div>

          {/* SLIDE STATS PILLS (IF ANY) */}
          {currentSlide.statsOrBadges && currentSlide.statsOrBadges.length > 0 && (
            <div className="slide-stats-strip">
              {currentSlide.statsOrBadges.map((badgeText, bIdx) => (
                <span key={bIdx} className="slide-highlight-pill">
                  {badgeText}
                </span>
              ))}
            </div>
          )}

          {/* SLIDE BOTTOM TAKEAWAY */}
          <div
            className="slide-takeaway-box"
            style={{ borderLeftColor: currentSlide.accentColor }}
          >
            <strong>Pesan Utama:</strong> {currentSlide.keyTakeaway}
          </div>
        </div>
      </div>

      {/* PRESENTER SPEAKER NOTES DRAWER */}
      {showPresenterNotes && (
        <div className="deck-presenter-drawer" role="complementary" aria-label="Panduan Bicara Presenter">
          <div className="drawer-header">
            <div className="drawer-title-row">
              <Volume2 style={{ width: 15, height: 15, color: "#38bdf8" }} />
              <strong>PANDUAN BICARA PRESENTER (GURU DI HADAPAN SISWA SMP):</strong>
            </div>
            <span className="drawer-tip">Tips: Bicaralah dengan ramah, antusias, dan interaktif</span>
          </div>
          <p className="drawer-note-text">{currentSlide.presenterNotes}</p>
        </div>
      )}

      {/* NAVIGATION FOOTER & THUMBNAIL TRACK */}
      <div className="deck-footer-bar">
        <button
          type="button"
          onClick={handlePrev}
          disabled={currentSlideIdx === 0}
          className="deck-nav-btn prev"
          title="Slide Sebelumnya (Panah Kiri)"
        >
          <ChevronLeft style={{ width: 18, height: 18 }} />
          <span>Sebelumnya</span>
        </button>

        {/* THUMBNAIL DOTS / NUMBERS */}
        <div className="deck-dots-track">
          {SLIDES_DATA.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setCurrentSlideIdx(idx)}
              className={`deck-dot-item ${idx === currentSlideIdx ? "active" : ""}`}
              title={`Lompat ke Slide ${slide.id}: ${slide.title}`}
            >
              {slide.id}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleNext}
          disabled={currentSlideIdx === SLIDES_DATA.length - 1}
          className="deck-nav-btn next"
          title="Slide Berikutnya (Panah Kanan / Spasi)"
        >
          <span>Berikutnya</span>
          <ChevronRight style={{ width: 18, height: 18 }} />
        </button>
      </div>

      {/* LIGHTBOX MODAL FOR FULL-SIZE PHOTO */}
      {lightboxImg && (
        <div
          className="photo-lightbox-overlay"
          onClick={() => setLightboxImg(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="photo-lightbox-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setLightboxImg(null)}
              className="photo-lightbox-close"
              aria-label="Tutup foto"
            >
              <X style={{ width: 20, height: 20 }} />
            </button>
            <img
              src={lightboxImg.url}
              alt={lightboxImg.caption}
              className="photo-lightbox-img"
            />
            <p className="photo-lightbox-caption">{lightboxImg.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
