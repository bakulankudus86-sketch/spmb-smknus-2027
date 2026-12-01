"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  ExternalLink,
  FileCheck,
  GraduationCap,
  Megaphone,
  Printer,
  Search,
  Shield,
  ShieldCheck,
  Sparkles,
  Users,
  Wrench,
  X,
} from "lucide-react";
import {
  committeeData,
  getAllCommitteeMembers,
  type CommitteeMember,
  type CoordinatorSection,
  type ExecutiveLeader,
} from "@/lib/committee-data";
import {
  CommitteeToolkitModal,
  type ActiveToolMeta,
} from "./committee-toolkit-modal";

type TabId = "all" | "executive" | "sosialisasi" | "pendaftaran" | "medsos" | "perlengkapan";

export function getActiveToolInfo(
  coordinatorId: "sosialisasi" | "pendaftaran" | "medsos" | "perlengkapan" | "executive",
  tupoksiIndex: number
) {
  const tools: Record<string, Array<{ toolTitle: string; toolBadge: string; actionLabel: string; regulationBasis: string }>> = {
    sosialisasi: [
      {
        toolTitle: "Agenda & Surat Tugas Roadshow SMP/MTs",
        toolBadge: "Roadshow SMP",
        actionLabel: "Buka Agenda & Cetak Surat Tugas Roadshow",
        regulationBasis: "Standar Layanan Informasi Publik & Kemitraan Vokasi",
      },
      {
        toolTitle: "Toolkit Slide Presentasi & Brosur 3 Jurusan (DPIB, TITL, TP)",
        toolBadge: "Kurikulum & Slide",
        actionLabel: "Unduh Slide PPTX & Brosur Vokasi",
        regulationBasis: "Kurikulum Merdeka SMK & Promosi Kejuruan",
      },
      {
        toolTitle: "Direktori Guru BK SMP Mitra & Draf Pesan WA",
        toolBadge: "Kontak & WA",
        actionLabel: "Kirim Undangan WhatsApp Resmi ke Guru BK",
        regulationBasis: "Komunikasi Resmi & Kemitraan Sekolah Menengah",
      },
      {
        toolTitle: "Matriks Distribusi Tim Penyuluhan Zonasi",
        toolBadge: "Plotting Tim",
        actionLabel: "Lihat Matriks Pembagian Tim & Wilayah",
        regulationBasis: "Manajemen Operasional SPMB Sekolah",
      },
      {
        toolTitle: "Kuis Diagnostik Rekomendasi Minat Bakat Jurusan",
        toolBadge: "Konseling Vokasi",
        actionLabel: "Mulai Kuis Rekomendasi Minat Bakat Jurusan",
        regulationBasis: "Layanan Bimbingan Konseling & Peminatan Vokasi",
      },
    ],
    pendaftaran: [
      {
        toolTitle: "Sistem Display Antrean Front Office & Panggilan Loket",
        toolBadge: "Front Office",
        actionLabel: "Kelola Antrean Loket Pendaftaran Digital",
        regulationBasis: "Standar Layanan Minimal SPMB Permendikdasmen No. 3/2025 Pasal 37-39",
      },
      {
        toolTitle: "Formulir Verifikator Kelengkapan Berkas (Permendikdasmen No. 3/2025)",
        toolBadge: "Validasi Dokumen",
        actionLabel: "Ceklis Berkas & Cetak Tanda Terima",
        regulationBasis: "SOP Verifikasi Dokumen & Anti-Pemalsuan Pasal 13-14 & 41",
      },
      {
        toolTitle: "Input Cepat Pendaftar Walk-in & Layanan Pendampingan",
        toolBadge: "Entri & Asistensi",
        actionLabel: "Input Pendaftaran & Pendampingan Unggah",
        regulationBasis: "Layanan Pendampingan Akun SPMB Pasal 39 ayat 4-5",
      },
      {
        toolTitle: "Monitor Kuota Jalur SPMB SMK Permendikdasmen (Target 216 Murid)",
        toolBadge: "Daya Tampung Live",
        actionLabel: "Pantau Keterisian Kuota & Ekspor Laporan",
        regulationBasis: "Pasal 48 Permendikdasmen No. 3/2025 (Afirmasi min. 15% & Domisili maks. 10%)",
      },
      {
        toolTitle: "Generator Kartu Tanda Bukti Registrasi Ber-QR Code Resmi",
        toolBadge: "Kartu Murid Baru",
        actionLabel: "Terbitkan & Cetak Kartu Murid Ber-QR Code",
        regulationBasis: "Standar Administrasi Registrasi Murid Baru Pasal 52",
      },
    ],
    medsos: [
      {
        toolTitle: "Kalender Editorial Media Sosial (Instagram, TikTok, YouTube)",
        toolBadge: "Jadwal Konten",
        actionLabel: "Buka Kalender Editorial Konten Mingguan",
        regulationBasis: "Pedoman Publikasi Resmi Pasal 36 ayat 5 Permendikdasmen No. 3/2025",
      },
      {
        toolTitle: "Pusat Aset Desain & Template Banner Promosi",
        toolBadge: "Materi Kreatif",
        actionLabel: "Unduh Flyer & Template Desain Promosi",
        regulationBasis: "Standar Komunikasi Visual & Branding Vokasi",
      },
      {
        toolTitle: "Template Auto-Text Respon DM Instagram & WA CS",
        toolBadge: "Customer Service",
        actionLabel: "Salin Template Respon DM & WhatsApp CS",
        regulationBasis: "Standar Pelayanan Informasi Cepat & Ramah",
      },
      {
        toolTitle: "Drive Sinkronisasi Dokumentasi Event (Google Cloud)",
        toolBadge: "Cloud Media",
        actionLabel: "Unggah Dokumentasi Foto & Video Kegiatan",
        regulationBasis: "Dokumentasi & Pengelolaan Aset Digital",
      },
      {
        toolTitle: "Analisis Efektivitas Saluran Promosi & Leads",
        toolBadge: "Analitik Leads",
        actionLabel: "Lihat Analisis Sumber Pendaftar Masuk",
        regulationBasis: "Evaluasi Berkala Ketercapaian Promosi",
      },
    ],
    perlengkapan: [
      {
        toolTitle: "Checklist Audit Standar Kesiapan Ruang Pelayanan & Loket",
        toolBadge: "Audit Sarpras",
        actionLabel: "Cek Kelayakan Ruang Pendaftaran & AC",
        regulationBasis: "Standar Sarana Prasarana Pelayanan Publik",
      },
      {
        toolTitle: "Inspeksi Perangkat Komputer, Laser Printer, & Wi-Fi SPMB",
        toolBadge: "Hardware & Jaringan",
        actionLabel: "Uji Kesiapan PC, Printer & Wi-Fi Tamu",
        regulationBasis: "Standar Infrastruktur IT & Keandalan Jaringan",
      },
      {
        toolTitle: "Peta Titik Pasang Baliho, Spanduk & Petunjuk Arah",
        toolBadge: "Media Luar Ruang",
        actionLabel: "Cek Titik Pemasangan Baliho di Kudus",
        regulationBasis: "Peraturan Daerah & Izin Reklame Publik",
      },
      {
        toolTitle: "Inventaris Logistik, Map Berkas Jurusan, & ATK SPMB",
        toolBadge: "Stok Logistik",
        actionLabel: "Kelola Stok Map Warna & Formulir Fisik",
        regulationBasis: "Manajemen Logistik & Efisiensi Anggaran",
      },
      {
        toolTitle: "SOP Denah Alur Satu Arah & Pos Keamanan",
        toolBadge: "Sirkulasi Alur",
        actionLabel: "Cetak Denah Alur Masuk-Keluar Tamu",
        regulationBasis: "Standar K3 & Manajemen Antrean Tertib",
      },
    ],
    executive: [
      {
        toolTitle: "Draf SK Penetapan Kuota & Pengesahan Kelulusan",
        toolBadge: "SK & Kebijakan",
        actionLabel: "Buka Draf SK Kuota Kepala Sekolah",
        regulationBasis: "Kewenangan Kepala Sekolah Permendikdasmen No. 3/2025 Pasal 28 & 49",
      },
      {
        toolTitle: "Master Time-Schedule & Target SPMB 2027/2028",
        toolBadge: "Time-Schedule",
        actionLabel: "Buka Monitoring Target & Timeline",
        regulationBasis: "Pedoman Teknis SPMB SMK Dinas Dikbud Jateng & Permendikdasmen No. 3/2025",
      },
      {
        toolTitle: "Buku Induk Registrasi & Sinkronisasi Dapodik",
        toolBadge: "Buku Induk TU",
        actionLabel: "Buka Rekapitulasi Berkas & Dapodik",
        regulationBasis: "Standar Pengelolaan Murid Baru Dapodik Pasal 53 Permendikdasmen No. 3/2025",
      },
      {
        toolTitle: "Rencana Anggaran Biaya (RAB) Bebas Pungli & Buku Kas",
        toolBadge: "Keuangan SPMB",
        actionLabel: "Kelola Rencana Anggaran (RAB) & Kas",
        regulationBasis: "Prinsip Akuntabilitas & Bebas Pungli Pasal 3 & 37 ayat 2 Permendikdasmen No. 3/2025",
      },
    ],
  };

  const list = tools[coordinatorId] || [];
  return (
    list[tupoksiIndex] || {
      toolTitle: "Instrumen Pelaksana Tupoksi",
      toolBadge: "SOP Resmi",
      actionLabel: "Buka Instrumen Pelaksana",
      regulationBasis: "Permendikdasmen RI No. 3 Tahun 2025",
    }
  );
}

export function KepanitiaanClient() {
  const [activeTab, setActiveTab] = useState<TabId>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeModalTool, setActiveModalTool] = useState<ActiveToolMeta | null>(null);

  const allMembers = useMemo(() => getAllCommitteeMembers(), []);

  // Filtered members based on search
  const filteredMembers = useMemo(() => {
    if (!searchQuery.trim()) return allMembers;
    const q = searchQuery.toLowerCase().trim();
    return allMembers.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.committeeRole.toLowerCase().includes(q) ||
        m.officialRole.toLowerCase().includes(q)
    );
  }, [allMembers, searchQuery]);

  const activeCoordinator = useMemo(() => {
    return committeeData.coordinators.find((c) => c.id === activeTab) || null;
  }, [activeTab]);

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const handleOpenTool = (
    coordId: "sosialisasi" | "pendaftaran" | "medsos" | "perlengkapan" | "executive",
    tupoksiIdx: number,
    tupoksiText: string,
    coordTitle: string,
    coordName: string
  ) => {
    const meta = getActiveToolInfo(coordId, tupoksiIdx);
    setActiveModalTool({
      id: `${coordId}-${tupoksiIdx}`,
      coordinatorId: coordId,
      coordinatorTitle: coordTitle,
      coordinatorName: coordName,
      tupoksiIndex: tupoksiIdx,
      tupoksiText,
      toolTitle: meta.toolTitle,
      toolBadge: meta.toolBadge,
      regulationBasis: meta.regulationBasis,
    });
  };

  return (
    <div className="committee-page-container">
      {/* ====================================================================
          HERO BANNER & OFFICIAL BADGES
          ==================================================================== */}
      <section className="committee-hero-section shell">
        <div className="committee-hero-content">
          <div className="committee-badge-row">
            <span className="committee-pill glow">
              <ShieldCheck style={{ width: 14, height: 14 }} />
              <span>SK No: {committeeData.skNumber}</span>
            </span>
            <span className="committee-pill">
              <Award style={{ width: 14, height: 14 }} />
              <span>Tahun Pelajaran {committeeData.academicYear}</span>
            </span>
            <span className="committee-pill accent">
              <Sparkles style={{ width: 14, height: 14 }} />
              <span>Regulasi Permendikdasmen No. 3/2025</span>
            </span>
          </div>

          <h1 className="committee-main-title">
            Struktur Kepanitiaan &amp; Tupoksi SPMB
          </h1>
          <p className="committee-hero-desc">
            Berdasarkan Keputusan Kepala {committeeData.schoolName}, berikut adalah susunan resmi Panitia
            Sistem Penerimaan Murid Baru (SPMB) Tahun Pelajaran {committeeData.academicYear} per koordinator
            beserta Tugas Pokok dan Fungsi (TUPOKSI) yang dilengkapi <strong>Menu Aktif Operasional</strong> sesuai regulasi nasional terbaru <strong>Permendikdasmen RI No. 3 Tahun 2025</strong>.
          </p>

          <div className="committee-hero-actions no-print">
            <button className="button button-primary" onClick={handlePrint} type="button">
              <Printer style={{ width: 16, height: 16 }} />
              <span>Cetak SK &amp; Tupoksi</span>
            </button>
            <div className="committee-search-wrapper">
              <Search className="committee-search-icon" style={{ width: 16, height: 16 }} />
              <input
                aria-label="Cari nama atau jabatan panitia"
                className="committee-search-input"
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari nama, jabatan kepanitiaan, atau kedinasan..."
                type="text"
                value={searchQuery}
              />
              {searchQuery && (
                <button
                  aria-label="Bersihkan pencarian"
                  className="committee-search-clear"
                  onClick={() => setSearchQuery("")}
                  type="button"
                >
                  <X style={{ width: 14, height: 14 }} />
                </button>
              )}
            </div>
          </div>

          {searchQuery && (
            <div className="committee-search-status">
              Menampilkan <strong>{filteredMembers.length}</strong> dari 35 personel untuk kata kunci &ldquo;{searchQuery}&rdquo;
            </div>
          )}
        </div>
      </section>

      {/* ====================================================================
          INTERACTIVE SUB-MENU PER KOORDINATOR (STICKY SUB-NAV)
          ==================================================================== */}
      <section className="committee-tabs-nav-sticky no-print">
        <div className="shell">
          <div className="committee-tabs-list" role="tablist" aria-label="Sub menu kepanitiaan per koordinator">
            <button
              aria-selected={activeTab === "all"}
              className={`committee-tab-btn${activeTab === "all" ? " active" : ""}`}
              onClick={() => setActiveTab("all")}
              role="tab"
              type="button"
            >
              <Users style={{ width: 16, height: 16 }} />
              <span>Semua Struktur</span>
              <span className="committee-tab-count">35</span>
            </button>

            <button
              aria-selected={activeTab === "executive"}
              className={`committee-tab-btn${activeTab === "executive" ? " active" : ""}`}
              onClick={() => setActiveTab("executive")}
              role="tab"
              type="button"
            >
              <Award style={{ width: 16, height: 16 }} />
              <span>Pimpinan Inti</span>
              <span className="committee-tab-count">4</span>
            </button>

            {committeeData.coordinators.map((c) => {
              const count = 1 + c.members.length;
              return (
                <button
                  aria-selected={activeTab === c.id}
                  className={`committee-tab-btn${activeTab === c.id ? " active" : ""}`}
                  key={c.id}
                  onClick={() => setActiveTab(c.id)}
                  role="tab"
                  type="button"
                >
                  {c.id === "sosialisasi" && <Megaphone style={{ width: 16, height: 16 }} />}
                  {c.id === "pendaftaran" && <ClipboardList style={{ width: 16, height: 16 }} />}
                  {c.id === "medsos" && <Sparkles style={{ width: 16, height: 16 }} />}
                  {c.id === "perlengkapan" && <Wrench style={{ width: 16, height: 16 }} />}
                  <span>Koordi {c.shortTitle}</span>
                  <span className="committee-tab-count">{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          TAB CONTENT AREA
          ==================================================================== */}
      <div className="shell committee-content-body">
        {/* VIEW 1: SEMUA STRUKTUR */}
        {activeTab === "all" && (
          <div className="committee-view-all page-slide-up-fade">
            {/* Executive Leadership Grid */}
            <div className="committee-section-header">
              <span className="committee-section-kicker">Struktur Pimpinan</span>
              <h2>Pimpinan Inti &amp; Penanggung Jawab</h2>
              <p>Pengarah kebijakan umum, legalitas, operasional, dan pengelolaan akuntabilitas dana SPMB 2027/2028.</p>
            </div>

            <div className="committee-exec-grid">
              {committeeData.executive.map((exec, eIdx) => {
                const execTool = getActiveToolInfo("executive", eIdx);
                return (
                  <article className="committee-exec-card" key={exec.no}>
                    <div className="committee-exec-top">
                      <span className="committee-no-pill">#{exec.no}</span>
                      <span className="committee-role-badge primary">{exec.committeeRole}</span>
                    </div>
                    <h3 className="committee-person-name">{exec.name}</h3>
                    <p className="committee-official-role">
                      <Briefcase style={{ width: 13, height: 13 }} />
                      <span>Jabatan Dinas: <strong>{exec.officialRole}</strong></span>
                    </p>
                    <div className="committee-tupoksi-preview">
                      <div className="committee-tupoksi-header">
                        <FileCheck style={{ width: 14, height: 14 }} />
                        <span>Tupoksi Inti ({exec.tupoksi.length})</span>
                      </div>
                      <ul className="committee-tupoksi-list-mini">
                        {exec.tupoksi.slice(0, 2).map((item, idx) => (
                          <li key={idx}>
                            <CheckCircle2 style={{ width: 13, height: 13 }} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <button
                        className="committee-active-tool-btn"
                        onClick={() => handleOpenTool("executive", eIdx, exec.tupoksi[0], exec.committeeRole, exec.name)}
                        type="button"
                        style={{ marginTop: 8 }}
                      >
                        <div className="tool-btn-left">
                          <Sparkles style={{ width: 13, height: 13, color: "#fbbf24" }} />
                          <span>Menu Aktif: <strong>{execTool.toolBadge}</strong></span>
                        </div>
                        <ChevronRight style={{ width: 13, height: 13, color: "#fbbf24" }} />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* 4 Coordinators Highlight Cards */}
            <div className="committee-section-header" style={{ marginTop: 48 }}>
              <span className="committee-section-kicker">Sub Komisi Bidang</span>
              <h2>4 Koordinator Bidang Kerja &amp; Menu Aktif</h2>
              <p>Masing-masing koordinator dilengkapi menu aktif digital untuk mempermudah pelaksanaan tugas lapangan.</p>
            </div>

            <div className="committee-coordinator-overview-grid">
              {committeeData.coordinators.map((c) => (
                <article className="committee-coord-summary-card" key={c.id}>
                  <div className="committee-coord-top-bar" style={{ background: c.gradient }}>
                    <span className="committee-coord-kicker">{c.badge}</span>
                    <h3>{c.title}</h3>
                  </div>
                  <div className="committee-coord-summary-body">
                    <div className="committee-coord-lead-row">
                      <div className="committee-avatar-badge">
                        {c.coordinator.name.charAt(0)}
                      </div>
                      <div>
                        <span className="committee-lead-label">Koordinator Utama:</span>
                        <strong className="committee-lead-name">{c.coordinator.name}</strong>
                        <span className="committee-lead-sub">
                          {c.coordinator.officialRole} (No. {c.coordinator.no})
                        </span>
                      </div>
                    </div>

                    <div className="committee-coord-meta-row">
                      <span><strong>{c.members.length}</strong> Anggota Teknis</span>
                      <span><strong>5</strong> Menu Aktif Siap Pakai</span>
                    </div>

                    <div className="committee-coord-tools-pill-row">
                      <Sparkles style={{ width: 13, height: 13, color: c.accentColor }} />
                      <span>Dilengkapi 5 Alat Bantu Operasional Digital</span>
                    </div>

                    <p className="committee-regulation-ref-text">
                      <ShieldCheck style={{ width: 13, height: 13 }} />
                      <span>{c.regulationReference}</span>
                    </p>

                    <button
                      className="button button-secondary committee-btn-full"
                      onClick={() => setActiveTab(c.id)}
                      type="button"
                    >
                      <span>Buka Menu Aktif &amp; {c.members.length} Anggota</span>
                      <ChevronRight style={{ width: 14, height: 14 }} />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Official SK Table 35 Personel */}
            <div className="committee-section-header" style={{ marginTop: 56 }}>
              <span className="committee-section-kicker">Dokumen Resmi Sekolah</span>
              <h2>Tabel SK Susunan Panitia Lengkap (35 Personel)</h2>
              <p>Transkripsi lengkap sesuai Surat Keputusan Panitia Penerimaan Peserta Didik Baru SMK Kristen &ldquo;Nusantara&rdquo; Kudus.</p>
            </div>

            <div className="committee-table-card">
              <div className="committee-table-responsive">
                <table className="committee-official-table">
                  <thead>
                    <tr>
                      <th style={{ width: "60px", textAlign: "center" }}>No</th>
                      <th>Nama Lengkap &amp; Gelar</th>
                      <th>Jabatan Kepanitiaan</th>
                      <th>Jabatan Kedinasan</th>
                      <th style={{ width: "140px" }}>Aksi Menu</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredMembers.map((m) => {
                      const isExec = m.no <= 4;
                      const isCoord = m.isCoordinator;
                      return (
                        <tr
                          className={isExec ? "row-exec" : isCoord ? "row-coord" : ""}
                          key={`${m.no}-${m.name}`}
                        >
                          <td style={{ textAlign: "center" }}>
                            <span className="committee-table-no">{m.no}</span>
                          </td>
                          <td>
                            <strong className="committee-table-name">{m.name}</strong>
                            {isExec && <span className="committee-mini-tag gold">Pimpinan</span>}
                            {isCoord && <span className="committee-mini-tag cyan">Koordinator</span>}
                          </td>
                          <td>
                            <span className={`committee-pill-table ${isExec ? "exec" : isCoord ? "coord" : "member"}`}>
                              {m.committeeRole}
                            </span>
                          </td>
                          <td>
                            <span className="committee-table-official">{m.officialRole}</span>
                          </td>
                          <td>
                            {m.no <= 4 ? (
                              <button
                                className="committee-table-link-btn"
                                onClick={() => setActiveTab("executive")}
                                type="button"
                              >
                                Menu Pimpinan
                              </button>
                            ) : m.no <= 16 ? (
                              <button
                                className="committee-table-link-btn"
                                onClick={() => setActiveTab("sosialisasi")}
                                type="button"
                              >
                                Menu Sosialisasi
                              </button>
                            ) : m.no <= 22 ? (
                              <button
                                className="committee-table-link-btn"
                                onClick={() => setActiveTab("pendaftaran")}
                                type="button"
                              >
                                Menu Pendaftaran
                              </button>
                            ) : m.no <= 30 ? (
                              <button
                                className="committee-table-link-btn"
                                onClick={() => setActiveTab("medsos")}
                                type="button"
                              >
                                Menu Promosi
                              </button>
                            ) : (
                              <button
                                className="committee-table-link-btn"
                                onClick={() => setActiveTab("perlengkapan")}
                                type="button"
                              >
                                Menu Perlengkapan
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="committee-table-footer-note">
                <p>
                  <strong>Nb:</strong> Mohon maaf apabila ada kesalahan dalam penulisan nama dan gelar. Segala pembaruan dapat dikoordinasikan melalui Sekretariat SPMB SMK Kristen Nusantara Kudus.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: PIMPINAN INTI */}
        {activeTab === "executive" && (
          <div className="committee-view-executive page-slide-up-fade">
            <div className="committee-tab-banner">
              <div>
                <span className="committee-section-kicker">Tupoksi Pimpinan Inti</span>
                <h2>Struktur &amp; Tupoksi Dewan Pengarah dan Pelaksana Inti</h2>
                <p>Pedoman peran Penanggungjawab, Ketua Panitia, Sekretaris, dan Bendahara lengkap dengan Menu Aktif Kebijakan.</p>
              </div>
              <button
                className="button button-secondary"
                onClick={() => setActiveTab("all")}
                type="button"
              >
                &larr; Kembali ke Semua Struktur
              </button>
            </div>

            <div className="committee-detailed-exec-list">
              {committeeData.executive.map((exec, eIdx) => {
                const execTool = getActiveToolInfo("executive", eIdx);
                return (
                  <article className="committee-detailed-exec-item" key={exec.no}>
                    <div className="committee-exec-header-strip">
                      <div className="committee-exec-id-block">
                        <span className="committee-badge-num">No. {exec.no}</span>
                        <div>
                          <h3>{exec.name}</h3>
                          <div className="committee-roles-combo">
                            <span className="role-tag-committee">{exec.committeeRole}</span>
                            <span className="role-tag-slash">/</span>
                            <span className="role-tag-official">{exec.officialRole}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="committee-tupoksi-full-box">
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, flexWrap: "wrap", gap: 10 }}>
                        <h4 className="committee-tupoksi-box-title" style={{ margin: 0 }}>
                          <ClipboardList style={{ width: 16, height: 16 }} />
                          <span>Rincian Tugas Pokok &amp; Fungsi (TUPOKSI) Regulasi:</span>
                        </h4>
                        <span className="committee-pill accent" style={{ fontSize: 10.5 }}>
                          <Sparkles style={{ width: 12, height: 12 }} />
                          <span>Tersedia Menu Aktif</span>
                        </span>
                      </div>

                      <ol className="committee-tupoksi-numbered-list">
                        {exec.tupoksi.map((point, idx) => (
                          <li className="committee-exec-tupoksi-item" key={idx}>
                            <div className="exec-tupoksi-main">
                              <span className="tupoksi-num-bubble">{idx + 1}</span>
                              <p className="tupoksi-text">{point}</p>
                            </div>
                            {idx === 0 && (
                              <button
                                className="committee-active-tool-btn"
                                onClick={() => handleOpenTool("executive", eIdx, point, exec.committeeRole, exec.name)}
                                type="button"
                                style={{ marginTop: 8 }}
                              >
                                <div className="tool-btn-left">
                                  <Sparkles style={{ width: 13, height: 13, color: "#fbbf24" }} />
                                  <span>Gunakan Menu Aktif: <strong>{execTool.actionLabel}</strong></span>
                                </div>
                                <ChevronRight style={{ width: 14, height: 14, color: "#fbbf24" }} />
                              </button>
                            )}
                          </li>
                        ))}
                      </ol>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* VIEW 3: KOORDINATOR SPESIFIK */}
        {activeCoordinator && (
          <div className="committee-view-coordinator page-slide-up-fade">
            {/* Coordinator Header Card */}
            <div className="committee-coord-hero-card" style={{ borderTop: `4px solid ${activeCoordinator.accentColor}` }}>
              <div className="committee-coord-hero-header">
                <div>
                  <span className="committee-badge-glow" style={{ color: activeCoordinator.accentColor }}>
                    {activeCoordinator.badge}
                  </span>
                  <h2>{activeCoordinator.title}</h2>
                  <p className="committee-regulation-callout">
                    <ShieldCheck style={{ width: 14, height: 14 }} />
                    <span><strong>Dasar Regulasi:</strong> {activeCoordinator.regulationReference}</span>
                  </p>
                </div>
                <button
                  className="button button-secondary no-print"
                  onClick={() => setActiveTab("all")}
                  type="button"
                >
                  &larr; Lihat Semua Struktur
                </button>
              </div>

              {/* Coordinator Person Profile */}
              <div className="committee-leader-spotlight">
                <div className="committee-leader-avatar" style={{ background: activeCoordinator.gradient }}>
                  {activeCoordinator.coordinator.name.charAt(0)}
                </div>
                <div className="committee-leader-meta">
                  <span className="committee-leader-tag">Penanggung Jawab / Koordinator Utama</span>
                  <h3>{activeCoordinator.coordinator.name}</h3>
                  <div className="committee-leader-roles">
                    <span className="role-item">
                      <Award style={{ width: 13, height: 13 }} />
                      <span>Jabatan Panitia: <strong>{activeCoordinator.coordinator.committeeRole}</strong></span>
                    </span>
                    <span className="role-dot">•</span>
                    <span className="role-item">
                      <Briefcase style={{ width: 13, height: 13 }} />
                      <span>Jabatan Kedinasan: <strong>{activeCoordinator.coordinator.officialRole}</strong></span>
                    </span>
                    <span className="role-dot">•</span>
                    <span className="role-item">
                      <span>No. Urut Dokumen: <strong>#{activeCoordinator.coordinator.no}</strong></span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* TUPOKSI SECTION WITH ACTIVE TOOLS */}
            <section className="committee-tupoksi-detail-section">
              <div className="committee-tupoksi-section-head">
                <div className="committee-tupoksi-icon-pill" style={{ background: activeCoordinator.gradient }}>
                  <ClipboardList style={{ width: 18, height: 18, color: "#ffffff" }} />
                </div>
                <div>
                  <h3>Tugas Pokok &amp; Fungsi (TUPOKSI) &amp; Menu Aktif Operasional</h3>
                  <p>
                    Setiap butir Tupoksi diselaraskan dengan pasal-pasal <strong>Permendikdasmen RI No. 3 Tahun 2025</strong> dan dilengkapi <strong>Menu Aktif</strong> untuk kemudahan tugas operasional:
                  </p>
                </div>
              </div>

              <div className="committee-tupoksi-cards-grid">
                {activeCoordinator.tupoksi.map((point, index) => {
                  const toolInfo = getActiveToolInfo(activeCoordinator.id, index);
                  return (
                    <div className="committee-tupoksi-point-card" key={index}>
                      <div className="committee-tupoksi-point-top">
                        <span className="committee-point-number" style={{ color: activeCoordinator.accentColor }}>
                          0{index + 1}
                        </span>
                        <span
                          className="committee-tool-badge-pill"
                          style={{
                            borderColor: `${activeCoordinator.accentColor}55`,
                            color: activeCoordinator.accentColor,
                            background: `${activeCoordinator.accentColor}15`,
                          }}
                        >
                          <Sparkles style={{ width: 10, height: 10 }} />
                          <span>{toolInfo.toolBadge}</span>
                        </span>
                        <CheckCircle2 style={{ width: 16, height: 16, color: activeCoordinator.accentColor }} />
                      </div>
                      <p className="committee-point-text">{point}</p>

                      {/* ACTIVE TOOL ACTION BUTTON */}
                      <div className="committee-tupoksi-action-footer">
                        <button
                          className="committee-active-tool-btn"
                          onClick={() =>
                            handleOpenTool(
                              activeCoordinator.id,
                              index,
                              point,
                              activeCoordinator.title,
                              activeCoordinator.coordinator.name
                            )
                          }
                          type="button"
                          style={{
                            borderColor: `${activeCoordinator.accentColor}55`,
                          }}
                        >
                          <div className="tool-btn-left">
                            <Sparkles style={{ width: 13, height: 13, color: activeCoordinator.accentColor }} />
                            <span>Gunakan Menu Aktif: <strong>{toolInfo.actionLabel}</strong></span>
                          </div>
                          <ChevronRight style={{ width: 14, height: 14, color: activeCoordinator.accentColor }} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* MEMBERS SECTION UNDER THIS COORDINATOR */}
            <section className="committee-members-section">
              <div className="committee-section-header">
                <span className="committee-section-kicker">Tim Pelaksana Bidang</span>
                <h2>Anggota Bidang {activeCoordinator.shortTitle} ({activeCoordinator.members.length} Personel)</h2>
                <p>Tenaga pendidik dan kependidikan yang bertugas dalam operasional lapangan {activeCoordinator.shortTitle}.</p>
              </div>

              <div className="committee-members-grid">
                {activeCoordinator.members.map((member) => (
                  <article className="committee-member-card" key={member.no}>
                    <div className="committee-member-top">
                      <span className="committee-member-no">No. {member.no}</span>
                      <span className="committee-member-badge">Anggota</span>
                    </div>
                    <h4 className="committee-member-name">{member.name}</h4>
                    <p className="committee-member-official">
                      <Briefcase style={{ width: 13, height: 13 }} />
                      <span>{member.officialRole}</span>
                    </p>
                  </article>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Regulatory Basis Legal Reference Box */}
        <section className="committee-legal-footer-box">
          <div className="committee-legal-icon">
            <ShieldCheck style={{ width: 28, height: 28, color: "#38bdf8" }} />
          </div>
          <div className="committee-legal-content">
            <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 6 }}>
              <h3 style={{ margin: 0 }}>Landasan Regulasi &amp; Komitmen Pelayanan SPMB 2027/2028</h3>
              <span className="committee-pill glow" style={{ fontSize: 11, padding: "2px 10px" }}>
                Permendikdasmen No. 3/2025
              </span>
            </div>
            <p>
              Seluruh struktur panitia di atas menjalankan tugas dengan berpedoman pada regulasi resmi pemerintah dan keputusan yayasan/sekolah:
            </p>
            <ul className="committee-legal-list">
              {committeeData.regulationBasis.map((reg, idx) => (
                <li key={idx}>
                  <CheckCircle2 style={{ width: 15, height: 15, color: "#38bdf8", flexShrink: 0, marginTop: 2 }} />
                  <span>{reg}</span>
                </li>
              ))}
            </ul>

            <div style={{
              marginTop: 16,
              padding: "12px 16px",
              background: "rgba(14, 165, 233, 0.08)",
              border: "1px solid rgba(56, 189, 248, 0.2)",
              borderRadius: "8px",
              fontSize: 13,
              lineHeight: 1.6,
              color: "var(--foreground)"
            }}>
              <strong style={{ color: "#38bdf8" }}>Catatan Yuridis &amp; Penyelenggaraan:</strong> Berdasarkan <strong>Pasal 66 Permendikdasmen RI No. 3 Tahun 2025</strong> (ditetapkan oleh Mendikdasmen Abdul Mu&apos;ti), regulasi sebelumnya (Permendikbud No. 1 Tahun 2021) telah <em>dicabut dan dinyatakan tidak berlaku</em>. Seluruh tahapan SPMB SMK Kristen Nusantara Kudus 2027/2028 diselenggarakan berasaskan objektif, transparan, akuntabel, berkeadilan, tanpa diskriminasi (Pasal 3), serta bebas pungutan liar (Pasal 37 ayat 2).
            </div>
          </div>
        </section>
      </div>

      {/* ====================================================================
          OPERATIONAL TOOLKIT MODAL (ACTIVE MENU)
          ==================================================================== */}
      {activeModalTool && (
        <CommitteeToolkitModal
          onClose={() => setActiveModalTool(null)}
          tool={activeModalTool}
        />
      )}
    </div>
  );
}
