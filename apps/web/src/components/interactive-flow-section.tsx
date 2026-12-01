"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Download,
  FileCheck,
  FileSpreadsheet,
  FileText,
  HelpCircle,
  Info,
  Laptop,
  MapPin,
  MessageSquare,
  Printer,
  QrCode,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";

export interface FlowStep {
  title: string;
  description: string;
}

export interface FlowSectionProps {
  eyebrow: string;
  title: string;
  description: string;
  steps: FlowStep[];
  schoolName?: string;
}

export function InteractiveFlowSection({
  eyebrow,
  title,
  description,
  steps,
  schoolName = "SMK Kristen Nusantara Kudus",
}: FlowSectionProps) {
  const [selectedStep, setSelectedStep] = useState<number | null>(null);

  // STEP 2: Interactive Document Checklist State
  const [docChecklist, setDocChecklist] = useState({
    nisn: true,
    skl: true,
    kk: true,
    akta: true,
    rapor: true,
    butaWarna: true,
    afirmasi: false,
  });

  // STEP 4: Live Status Tracker Simulation State
  const [searchQuery, setSearchQuery] = useState("SPMB27-DPIB-042");
  const [searchResult, setSearchResult] = useState<{
    noDaftar: string;
    nama: string;
    sekolahAsal: string;
    jurusan1: string;
    jurusan2: string;
    statusVerifikasi: "TERVERIFIKASI" | "MENUNGGU" | "PERBAIKAN";
    statusSeleksi: "DITERIMA" | "PROSES" | "CADANGAN";
    tanggal: string;
  } | null>({
    noDaftar: "SPMB27-DPIB-042",
    nama: "Budi Santoso",
    sekolahAsal: "SMP Negeri 1 Kudus",
    jurusan1: "Desain Pemodelan & Informasi Bangunan (DPIB)",
    jurusan2: "Teknik Instalasi Tenaga Listrik (TITL)",
    statusVerifikasi: "TERVERIFIKASI",
    statusSeleksi: "DITERIMA",
    tanggal: "28 Oktober 2026",
  });

  const handleSimulateCheck = () => {
    if (!searchQuery.trim()) return;
    setSearchResult({
      noDaftar: searchQuery.toUpperCase(),
      nama: searchQuery.toUpperCase().includes("TITL") ? "Rina Wijaya" : "Budi Santoso",
      sekolahAsal: "SMP Masehi Kudus",
      jurusan1: searchQuery.toUpperCase().includes("TITL")
        ? "Teknik Instalasi Tenaga Listrik (TITL)"
        : "Desain Pemodelan & Informasi Bangunan (DPIB)",
      jurusan2: "Teknik Pemesinan (TP)",
      statusVerifikasi: "TERVERIFIKASI",
      statusSeleksi: "DITERIMA",
      tanggal: "28 Oktober 2026",
    });
  };

  const completedDocsCount = Object.entries(docChecklist).filter(([key, val]) =>
    key === "afirmasi" ? false : val
  ).length;

  const stepMeta = [
    {
      stepNum: "01",
      icon: BookOpen,
      badgeText: "Contoh & Regulasi Resmi",
      shortSummary: "Pengumuman kuota 216 murid & jalur seleksi",
      color: "#38bdf8",
      accentBg: "rgba(56, 189, 248, 0.12)",
    },
    {
      stepNum: "02",
      icon: ClipboardCheck,
      badgeText: "Checklist Interaktif",
      shortSummary: "Cek kelengkapan 6 dokumen wajib calon murid",
      color: "#34d399",
      accentBg: "rgba(52, 211, 153, 0.12)",
    },
    {
      stepNum: "03",
      icon: Laptop,
      badgeText: "2 Pilihan Alur",
      shortSummary: "Mandiri online atau pendampingan loket sekolah",
      color: "#a855f7",
      accentBg: "rgba(168, 85, 247, 0.12)",
    },
    {
      stepNum: "04",
      icon: ShieldCheck,
      badgeText: "Simulasi Lacak Live",
      shortSummary: "Pantau verifikasi berkas & hasil kelulusan",
      color: "#fbbf24",
      accentBg: "rgba(251, 191, 36, 0.12)",
    },
  ];

  return (
    <section className="split-band interactive-flow-band" aria-labelledby="steps-title">
      <div className="split-inner shell">
        {/* Left Column: Heading, Subtitle & Interactive Quick Guide */}
        <div className="split-copy">
          <div className="flow-eyebrow-pill">
            <span className="pulse-dot green" />
            <span className="section-kicker" style={{ margin: 0 }}>{eyebrow}</span>
          </div>

          <h2 id="steps-title" className="flow-headline">
            {title}
          </h2>

          <p className="flow-desc">
            {description}
          </p>

          <div className="flow-cta-box">
            <div className="flow-cta-text">
              <Sparkles style={{ width: 16, height: 16, color: "#38bdf8", flexShrink: 0 }} />
              <span><strong>Point 1 s.d. 4 Aktif:</strong> Klik masing-masing langkah untuk melihat panduan alur, contoh berkas, dan simulasi interaktif.</span>
            </div>
            <button
              type="button"
              className="button button-primary flow-open-btn"
              onClick={() => setSelectedStep(0)}
            >
              <span>Buka Panduan Lengkap (Point 1 - 4)</span>
              <ArrowRight style={{ width: 15, height: 15 }} />
            </button>
          </div>
        </div>

        {/* Right Column: 4 Interactive Active Step Cards */}
        <div className="steps-cards-container" role="list" aria-label="Alur 4 Langkah Penerimaan Murid Baru">
          {steps.map((step, index) => {
            const meta = stepMeta[index] ?? stepMeta[0];
            const StepIcon = meta.icon;
            const isOpened = selectedStep === index;

            return (
              <button
                type="button"
                key={step.title}
                onClick={() => setSelectedStep(index)}
                className={`interactive-step-card${isOpened ? " active-selected" : ""}`}
                style={{
                  "--accent-color": meta.color,
                  "--accent-bg": meta.accentBg,
                } as React.CSSProperties}
                aria-label={`Buka detail dan contoh ${step.title}`}
              >
                <div className="step-card-header">
                  <div className="step-card-badge-wrap">
                    <span className="step-num-pill">{meta.stepNum}</span>
                    <span className="step-sub-badge">{meta.badgeText}</span>
                  </div>
                  <div className="step-icon-bubble" aria-hidden="true">
                    <StepIcon style={{ width: 16, height: 16, color: meta.color }} />
                  </div>
                </div>

                <div className="step-card-body">
                  <h3 className="step-card-title">{step.title}</h3>
                  <p className="step-card-desc">{step.description}</p>
                </div>

                <div className="step-card-action">
                  <span className="step-action-label">
                    <span>Lihat Contoh &amp; Cara Alur</span>
                    <ChevronRight style={{ width: 14, height: 14 }} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ====================================================================
          INTERACTIVE STEP DETAIL MODAL (CARA ALUR & CONTOH POINT 1 - 4)
          ==================================================================== */}
      {selectedStep !== null && (
        <div
          className="flow-modal-backdrop"
          onClick={() => setSelectedStep(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="flow-modal-heading"
        >
          <div
            className="flow-modal-container"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header with Step Switcher Tabs */}
            <div className="flow-modal-header">
              <div className="flow-modal-header-top">
                <div className="flow-modal-title-group">
                  <span className="step-pill-indicator">
                    Langkah {stepMeta[selectedStep].stepNum} dari 04
                  </span>
                  <h3 id="flow-modal-heading" className="flow-modal-heading">
                    {steps[selectedStep].title}
                  </h3>
                </div>
                <button
                  type="button"
                  className="flow-modal-close-btn"
                  onClick={() => setSelectedStep(null)}
                  aria-label="Tutup jendela alur"
                >
                  <X style={{ width: 18, height: 18 }} />
                </button>
              </div>

              {/* Quick Tab Selector for Steps 01 to 04 */}
              <div className="flow-step-tab-bar" role="tablist">
                {steps.map((st, sIdx) => {
                  const m = stepMeta[sIdx];
                  const active = selectedStep === sIdx;
                  return (
                    <button
                      type="button"
                      role="tab"
                      key={st.title}
                      aria-selected={active}
                      onClick={() => setSelectedStep(sIdx)}
                      className={`flow-tab-btn${active ? " active" : ""}`}
                    >
                      <span className="tab-btn-num">{m.stepNum}</span>
                      <span className="tab-btn-text">{st.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Modal Scrollable Body */}
            <div className="flow-modal-body">
              {/* ==========================================================
                  POINT 01: BACA PENGUMUMAN & REGULASI RESMI
                  ========================================================== */}
              {selectedStep === 0 && (
                <div className="flow-step-content-view">
                  <div className="flow-highlight-banner">
                    <Info style={{ width: 20, height: 20, color: "#38bdf8", flexShrink: 0 }} />
                    <div>
                      <strong>Dasar Regulasi: Permendikdasmen RI No. 3 Tahun 2025 (Pasal 28, 36, 38, &amp; 48)</strong>
                      <p>
                        Pemerintah melalui Kementerian Pendidikan Dasar dan Menengah mewajibkan seluruh pengumuman pendaftaran
                        memuat informasi terbuka mengenai daya tampung, syarat kelulusan, jadwal, dan komitmen bebas pungutan liar.
                      </p>
                    </div>
                  </div>

                  <div className="flow-two-col-grid">
                    {/* Alur Membaca Pengumuman */}
                    <div className="flow-card-box">
                      <h4 className="flow-box-title">
                        <CheckCircle2 style={{ width: 16, height: 16, color: "#38bdf8" }} />
                        <span>Cara &amp; Alur Membaca Pengumuman SPMB</span>
                      </h4>
                      <ol className="flow-ordered-steps">
                        <li>
                          <strong>1. Periksa Daya Tampung &amp; Jurusan Vokasi</strong>
                          <span>
                            SMK Kristen Nusantara Kudus membuka kuota resmi <strong>216 murid</strong> (6 rombongan belajar @ 36 siswa)
                            untuk 3 Konsentrasi Keahlian: DPIB (Arsitektur), TITL (Kelistrikan), dan TP (Teknik Pemesinan).
                          </span>
                        </li>
                        <li>
                          <strong>2. Tentukan Jalur Seleksi yang Tepat (Pasal 48)</strong>
                          <span>
                            • <strong>Jalur Rapor &amp; Bakat Minat Industri</strong> (Penilaian rapor semester 1-5 + uji bakat bersama DUDI).<br />
                            • <strong>Jalur Afirmasi</strong> (Minimal 15% untuk keluarga ekonomi tidak mampu KIP/PKH dan penyandang disabilitas).<br />
                            • <strong>Jalur Domisili Terdekat</strong> (Maksimal 10% untuk radius lingkungan sekolah).
                          </span>
                        </li>
                        <li>
                          <strong>3. Catat Jadwal Gelombang &amp; Bebas Pungli</strong>
                          <span>
                            Seluruh proses seleksi dan pendaftaran <strong>100% bebas dari segala bentuk pungutan liar</strong> (Pasal 37 ayat 2).
                          </span>
                        </li>
                      </ol>
                    </div>

                    {/* Contoh Dokumen Pengumuman Resmi */}
                    <div className="flow-card-box sample-doc-box">
                      <div className="sample-doc-header">
                        <FileText style={{ width: 16, height: 16, color: "#38bdf8" }} />
                        <span>Contoh Surat Pengumuman Resmi Satuan Pendidikan</span>
                      </div>
                      <div className="sample-doc-paper">
                        <div className="doc-letterhead">
                          <strong>SMK KRISTEN NUSANTARA KUDUS</strong>
                          <small>NPSN: 20317548 • Terakreditasi Nasional</small>
                          <hr />
                        </div>
                        <div className="doc-meta">
                          <span>Nomor: 421.5/028/SMK.KN/SPMB/2027</span>
                          <span>Hal: Pengumuman Penerimaan Murid Baru TP 2027/2028</span>
                        </div>
                        <p className="doc-body-text">
                          Berdasarkan Permendikdasmen No. 3 Tahun 2025, Satuan Pendidikan membuka pendaftaran murid baru
                          dengan alokasi daya tampung 216 murid terbagi pada:
                        </p>
                        <ul className="doc-list-small">
                          <li>• DPIB (Desain Pemodelan Bangunan): 72 Kursi (2 Rombel)</li>
                          <li>• TITL (Instalasi Tenaga Listrik): 72 Kursi (2 Rombel)</li>
                          <li>• TP (Teknik Pemesinan Presisi): 72 Kursi (2 Rombel)</li>
                        </ul>
                        <div className="doc-sign-stamp">
                          <small>Kudus, 28 Oktober 2026</small>
                          <strong>Kepala Sekolah</strong>
                          <span className="doc-signed-pill">TERVERIFIKASI DIGITAL</span>
                        </div>
                      </div>

                      <div className="sample-doc-actions">
                        <Link href="/program-keahlian" className="button button-primary">
                          <span>Jelajahi 3 Program Keahlian</span>
                          <ArrowRight style={{ width: 14, height: 14 }} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ==========================================================
                  POINT 02: SIAPKAN DOKUMEN (INTERACTIVE CHECKLIST)
                  ========================================================== */}
              {selectedStep === 1 && (
                <div className="flow-step-content-view">
                  <div className="flow-highlight-banner green">
                    <ClipboardCheck style={{ width: 20, height: 20, color: "#34d399", flexShrink: 0 }} />
                    <div>
                      <strong>Persyaratan Dokumen Resmi: Permendikdasmen No. 3/2025 Pasal 13-14 &amp; 41</strong>
                      <p>
                        Gunakan checklist mandiri di bawah ini untuk mencentang berkas yang sudah Anda siapkan di rumah.
                        Berkas dapat berupa fotokopi legalisir atau scan digital format PDF/JPG (maksimal 2MB per dokumen).
                      </p>
                    </div>
                  </div>

                  <div className="flow-two-col-grid">
                    {/* Interactive Checklist Form */}
                    <div className="flow-card-box">
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                        <h4 className="flow-box-title" style={{ margin: 0 }}>
                          <span>Checklist Mandiri Persyaratan Calon Murid</span>
                        </h4>
                        <span className="checklist-counter-badge">
                          {completedDocsCount} / 6 Wajib Siap
                        </span>
                      </div>

                      <div className="flow-checklist-container">
                        <label className="flow-check-item">
                          <input
                            type="checkbox"
                            checked={docChecklist.nisn}
                            onChange={(e) => setDocChecklist({ ...docChecklist, nisn: e.target.checked })}
                          />
                          <div className="check-text">
                            <strong>1. NISN (Nomor Induk Siswa Nasional)</strong>
                            <span>Nomor aktif dan tercatat valid pada pangkalan data Pusdatin Kemendikdasmen / Dapodik.</span>
                          </div>
                        </label>

                        <label className="flow-check-item">
                          <input
                            type="checkbox"
                            checked={docChecklist.skl}
                            onChange={(e) => setDocChecklist({ ...docChecklist, skl: e.target.checked })}
                          />
                          <div className="check-text">
                            <strong>2. Ijazah SMP / Surat Keterangan Lulus (SKL)</strong>
                            <span>Dokumen resmi asli atau fotokopi yang disahkan dari SMP/MTs asal (Pasal 13 ayat 1).</span>
                          </div>
                        </label>

                        <label className="flow-check-item">
                          <input
                            type="checkbox"
                            checked={docChecklist.kk}
                            onChange={(e) => setDocChecklist({ ...docChecklist, kk: e.target.checked })}
                          />
                          <div className="check-text">
                            <strong>3. Kartu Keluarga (KK) Min. 1 Tahun</strong>
                            <span>Diterbitkan paling singkat 1 tahun sebelum tanggal pendaftaran (Pasal 14 ayat 2).</span>
                          </div>
                        </label>

                        <label className="flow-check-item">
                          <input
                            type="checkbox"
                            checked={docChecklist.akta}
                            onChange={(e) => setDocChecklist({ ...docChecklist, akta: e.target.checked })}
                          />
                          <div className="check-text">
                            <strong>4. Akta Kelahiran Asli / Legalisir</strong>
                            <span>Sebagai bukti usia calon murid paling tinggi 21 tahun pada 1 Juli (Pasal 13 &amp; 17).</span>
                          </div>
                        </label>

                        <label className="flow-check-item">
                          <input
                            type="checkbox"
                            checked={docChecklist.rapor}
                            onChange={(e) => setDocChecklist({ ...docChecklist, rapor: e.target.checked })}
                          />
                          <div className="check-text">
                            <strong>5. Buku Rapor SMP Semester 1 s.d. 5 + Surat Peringkat</strong>
                            <span>Memuat nilai kognitif 5 semester terakhir dan surat peringkat nilai rapor (Pasal 48 ayat 1 &amp; 2).</span>
                          </div>
                        </label>

                        <label className="flow-check-item">
                          <input
                            type="checkbox"
                            checked={docChecklist.butaWarna}
                            onChange={(e) => setDocChecklist({ ...docChecklist, butaWarna: e.target.checked })}
                          />
                          <div className="check-text">
                            <strong>6. Surat Keterangan Sehat &amp; Bebas Buta Warna</strong>
                            <span>Syarat khusus kompetensi keahlian teknik DPIB, TITL, dan TP (Pasal 13 ayat 2).</span>
                          </div>
                        </label>

                        <label className="flow-check-item optional">
                          <input
                            type="checkbox"
                            checked={docChecklist.afirmasi}
                            onChange={(e) => setDocChecklist({ ...docChecklist, afirmasi: e.target.checked })}
                          />
                          <div className="check-text">
                            <strong>7. Dokumen Afirmasi KIP / PKH / Disabilitas (Opsional)</strong>
                            <span>Khusus calon murid yang mendaftar melalui kuota afirmasi ekonomi tidak mampu (Pasal 48 ayat 3).</span>
                          </div>
                        </label>
                      </div>
                    </div>

                    {/* Panduan Scan & Penyimpanan Berkas */}
                    <div className="flow-card-box">
                      <h4 className="flow-box-title">
                        <FileCheck style={{ width: 16, height: 16, color: "#34d399" }} />
                        <span>Petunjuk Format &amp; Pengunggahan Dokumen</span>
                      </h4>

                      <div className="tips-grid">
                        <div className="tip-card">
                          <span className="tip-badge">Format File</span>
                          <strong>PDF atau JPG / PNG</strong>
                          <p>Gunakan format PDF untuk ijazah &amp; rapor, JPG/PNG untuk pas foto dan kartu identitas.</p>
                        </div>
                        <div className="tip-card">
                          <span className="tip-badge">Ukuran Maksimal</span>
                          <strong>Maksimal 2.0 MB per File</strong>
                          <p>Pastikan ukuran berkas tidak melebihi 2MB agar proses unggah cepat dan lancar.</p>
                        </div>
                        <div className="tip-card">
                          <span className="tip-badge">Kualitas Dokumen</span>
                          <strong>Resolusi Jelas &amp; Tidak Buram</strong>
                          <p>Semua teks, nomor seri ijazah, dan stempel sekolah wajib terbaca dengan tajam.</p>
                        </div>
                        <div className="tip-card">
                          <span className="tip-badge">Warna Map Berkas</span>
                          <strong>Map Fisik Sesuai Jurusan</strong>
                          <p>
                            • DPIB: Map Warna Biru<br />
                            • TITL: Map Warna Kuning<br />
                            • TP: Map Warna Merah
                          </p>
                        </div>
                      </div>

                      <div className="checklist-status-alert">
                        <ShieldCheck style={{ width: 18, height: 18, color: completedDocsCount === 6 ? "#34d399" : "#fbbf24" }} />
                        <div>
                          <strong>{completedDocsCount === 6 ? "Selamat! Berkas Wajib Lengkap 100%" : "Ada Berkas yang Belum Lengkap"}</strong>
                          <p>
                            {completedDocsCount === 6
                              ? "Anda siap melanjutkan ke Langkah 03 (Ajukan Pendaftaran Daring atau Pendampingan)."
                              : `Anda telah menandai ${completedDocsCount} dari 6 berkas wajib. Lengkapi berkas lainnya sebelum pendaftaran dibuka.`}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ==========================================================
                  POINT 03: AJUKAN PENDAFTARAN (2 ALUR PILIHAN)
                  ========================================================== */}
              {selectedStep === 2 && (
                <div className="flow-step-content-view">
                  <div className="flow-highlight-banner purple">
                    <Laptop style={{ width: 20, height: 20, color: "#c084fc", flexShrink: 0 }} />
                    <div>
                      <strong>Kemudahan Pendaftaran: Permendikdasmen No. 3/2025 Pasal 39</strong>
                      <p>
                        SMK Kristen Nusantara Kudus menyelenggarakan pendaftaran berbasis daring yang ramah gawai,
                        serta menyediakan <strong>Layanan Pendampingan Langsung di Loket Sekolah</strong> bagi calon murid/wali yang memerlukan asistensi.
                      </p>
                    </div>
                  </div>

                  <div className="flow-two-col-grid">
                    {/* Alur A: Mandiri Online */}
                    <div className="flow-card-box path-card">
                      <div className="path-header">
                        <span className="path-tag primary">PILIHAN 1</span>
                        <h4 className="path-title">Pendaftaran Mandiri Secara Daring (Online)</h4>
                        <p className="path-desc">Dapat dilakukan kapan saja dari rumah melalui ponsel pintar, tablet, atau komputer.</p>
                      </div>

                      <ol className="path-steps-list">
                        <li>
                          <span className="path-step-icon">1</span>
                          <div>
                            <strong>Buka Portal Pendaftaran Resmi</strong>
                            <span>Kunjungi formulir online di website resmi SMK Kristen Nusantara Kudus.</span>
                          </div>
                        </li>
                        <li>
                          <span className="path-step-icon">2</span>
                          <div>
                            <strong>Entri Biodata &amp; Pilihan Jurusan</strong>
                            <span>Masukkan data NISN, nama lengkap, kontak WhatsApp aktif, serta jurusan kejuruan pilihan 1 dan 2.</span>
                          </div>
                        </li>
                        <li>
                          <span className="path-step-icon">3</span>
                          <div>
                            <strong>Unggah Berkas Persyaratan</strong>
                            <span>Upload scan SKL, KK, Akta Kelahiran, dan rapor sesuai format yang ditentukan.</span>
                          </div>
                        </li>
                        <li>
                          <span className="path-step-icon">4</span>
                          <div>
                            <strong>Terima Tanda Bukti Ber-QR Code &amp; Notifikasi WA</strong>
                            <span>Sistem secara otomatis mengirimkan bukti pendaftaran resmi dan konfirmasi via WhatsApp.</span>
                          </div>
                        </li>
                      </ol>

                      <Link href="/pendaftaran" className="button button-primary" style={{ width: "100%", justifyContent: "center", marginTop: 16 }}>
                        <span>Buka Formulir Pendaftaran Online</span>
                        <ArrowRight style={{ width: 14, height: 14 }} />
                      </Link>
                    </div>

                    {/* Alur B: Layanan Pendampingan Sekolah */}
                    <div className="flow-card-box path-card alt">
                      <div className="path-header">
                        <span className="path-tag accent">PILIHAN 2 (PASAL 39 AYAT 4 &amp; 5)</span>
                        <h4 className="path-title">Layanan Pendampingan Langsung di Loket Sekolah</h4>
                        <p className="path-desc">Khusus calon murid yang kesulitan akses gawai, internet, atau membutuhkan bimbingan teknis.</p>
                      </div>

                      <div className="offline-benefits">
                        <div className="benefit-item">
                          <CheckCircle2 style={{ width: 16, height: 16, color: "#34d399", flexShrink: 0 }} />
                          <div>
                            <strong>Dibimbing Petugas Loket Berpengalaman</strong>
                            <span>Petugas operator TU membantu proses pembuatan akun, pengisian data, hingga unggah berkas.</span>
                          </div>
                        </div>
                        <div className="benefit-item">
                          <CheckCircle2 style={{ width: 16, height: 16, color: "#34d399", flexShrink: 0 }} />
                          <div>
                            <strong>Fasilitas Komputer &amp; Scanner Disediakan Gratis</strong>
                            <span>Tersedia perangkat komputer dan scanner berkecepatan tinggi di ruang pendaftaran sekolah.</span>
                          </div>
                        </div>
                        <div className="benefit-item">
                          <CheckCircle2 style={{ width: 16, height: 16, color: "#34d399", flexShrink: 0 }} />
                          <div>
                            <strong>Konsultasi Minat Bakat Bersama Guru BK</strong>
                            <span>Calon murid dapat berkonsultasi langsung mengenai kecocokan bakat dengan 3 pilihan jurusan teknik.</span>
                          </div>
                        </div>
                      </div>

                      <div className="counter-schedule-box">
                        <div className="schedule-item">
                          <Calendar style={{ width: 14, height: 14, color: "#c084fc" }} />
                          <span>Senin – Sabtu: 08.00 – 14.00 WIB</span>
                        </div>
                        <div className="schedule-item">
                          <MapPin style={{ width: 14, height: 14, color: "#c084fc" }} />
                          <span>Lokasi: Ruang Pendaftaran SPMB, Kampus SMK Kristen Nusantara Kudus</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ==========================================================
                  POINT 04: PANTAU VERIFIKASI & HASIL SELEKSI
                  ========================================================== */}
              {selectedStep === 3 && (
                <div className="flow-step-content-view">
                  <div className="flow-highlight-banner gold">
                    <ShieldCheck style={{ width: 20, height: 20, color: "#fbbf24", flexShrink: 0 }} />
                    <div>
                      <strong>Seleksi Transparan &amp; Akuntabel: Permendikdasmen No. 3/2025 Pasal 48 &amp; 49</strong>
                      <p>
                        Seleksi kelas 10 SMK dilaksanakan melalui verifikasi nilai rapor 5 semester, surat keterangan peringkat,
                        prestasi akademik/nonakademik, dan tes bakat minat sesuai kriteria sekolah bersama dunia industri (DUDI).
                      </p>
                    </div>
                  </div>

                  <div className="flow-two-col-grid">
                    {/* Alur Tahapan Pemantauan */}
                    <div className="flow-card-box">
                      <h4 className="flow-box-title">
                        <span>4 Tahapan Pemantauan Hingga Diterima</span>
                      </h4>

                      <div className="monitoring-timeline">
                        <div className="timeline-step">
                          <div className="tl-dot completed" />
                          <div className="tl-content">
                            <strong>Tahap 1: Verifikasi Administratif (1-2 Hari Kerja)</strong>
                            <p>Panitia memvalidasi berkas fisik &amp; digital. Anda akan menerima notifikasi WA otomatis status berkas valid.</p>
                          </div>
                        </div>

                        <div className="timeline-step">
                          <div className="tl-dot in-progress" />
                          <div className="tl-content">
                            <strong>Tahap 2: Tes Minat &amp; Bakat Kejuruan DUDI (Pasal 48 ayat 1 huruf c)</strong>
                            <p>Wawancara peminatan kejuruan dan tes fisik bebas buta warna bersama instruktur industri mitra.</p>
                          </div>
                        </div>

                        <div className="timeline-step">
                          <div className="tl-dot" />
                          <div className="tl-content">
                            <strong>Tahap 3: Rapat Dewan Guru &amp; Penetapan Kelulusan (Pasal 49 ayat 2)</strong>
                            <p>Kepala Satuan Pendidikan menetapkan daftar resmi murid baru yang diterima berdasarkan berita acara dewan guru.</p>
                          </div>
                        </div>

                        <div className="timeline-step">
                          <div className="tl-dot" />
                          <div className="tl-content">
                            <strong>Tahap 4: Registrasi Daftar Ulang (Pasal 52)</strong>
                            <p>Calon murid yang dinyatakan diterima melakukan daftar ulang dan pengukuran seragam praktik.</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Interactive Live Status Simulator */}
                    <div className="flow-card-box">
                      <h4 className="flow-box-title">
                        <QrCode style={{ width: 16, height: 16, color: "#fbbf24" }} />
                        <span>Simulasi Cek Status Pendaftaran &amp; Kelulusan</span>
                      </h4>
                      <p style={{ fontSize: 12, color: "var(--muted)", margin: "0 0 12px", lineHeight: 1.6 }}>
                        Masukkan contoh nomor pendaftaran untuk mencoba fitur pengecekan mandiri transparan:
                      </p>

                      <div className="simulation-search-bar">
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Masukkan No. Registrasi (contoh: SPMB27-DPIB-042)"
                          className="simulation-input"
                        />
                        <button
                          type="button"
                          className="button button-primary"
                          onClick={handleSimulateCheck}
                        >
                          <Search style={{ width: 14, height: 14 }} />
                          <span>Cek Status</span>
                        </button>
                      </div>

                      {searchResult && (
                        <div className="simulation-result-card">
                          <div className="sim-res-top">
                            <div>
                              <span className="sim-reg-no">{searchResult.noDaftar}</span>
                              <h5 className="sim-name">{searchResult.nama}</h5>
                              <span className="sim-school">{searchResult.sekolahAsal}</span>
                            </div>
                            <div className="sim-status-badge accepted">
                              <CheckCircle2 style={{ width: 14, height: 14 }} />
                              <span>{searchResult.statusSeleksi}</span>
                            </div>
                          </div>

                          <div className="sim-res-grid">
                            <div className="sim-item">
                              <span className="sim-label">Pilihan Jurusan 1</span>
                              <strong className="sim-val">{searchResult.jurusan1}</strong>
                            </div>
                            <div className="sim-item">
                              <span className="sim-label">Status Dokumen</span>
                              <strong className="sim-val" style={{ color: "#34d399" }}>
                                {searchResult.statusVerifikasi} (LENGKAP)
                              </strong>
                            </div>
                            <div className="sim-item">
                              <span className="sim-label">Jalur Pendaftaran</span>
                              <strong className="sim-val">Rapor &amp; Bakat Minat Vokasi</strong>
                            </div>
                            <div className="sim-item">
                              <span className="sim-label">Tanggal Registrasi</span>
                              <strong className="sim-val">{searchResult.tanggal}</strong>
                            </div>
                          </div>

                          <div className="sim-res-footer">
                            <QrCode style={{ width: 24, height: 24, color: "#38bdf8" }} />
                            <span>Surat Keputusan Resmi Kepala Sekolah No: 421.5/028/SMK.KN/SPMB/2027</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Bottom Footer Navigation */}
            <div className="flow-modal-footer">
              <div className="modal-footer-left">
                {selectedStep > 0 && (
                  <button
                    type="button"
                    className="button button-outline"
                    onClick={() => setSelectedStep(selectedStep - 1)}
                  >
                    <span>← Kembali ke Langkah {stepMeta[selectedStep - 1].stepNum}</span>
                  </button>
                )}
              </div>

              <div className="modal-footer-right">
                {selectedStep < 3 ? (
                  <button
                    type="button"
                    className="button button-primary"
                    onClick={() => setSelectedStep(selectedStep + 1)}
                  >
                    <span>Lanjut ke Langkah {stepMeta[selectedStep + 1].stepNum}: {steps[selectedStep + 1].title} →</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    className="button button-primary"
                    onClick={() => setSelectedStep(null)}
                  >
                    <CheckCircle2 style={{ width: 14, height: 14 }} />
                    <span>Selesai &amp; Tutup Panduan</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
