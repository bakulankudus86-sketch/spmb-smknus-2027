"use client";

import { useState } from "react";
import {
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Copy,
  Download,
  FileDown,
  FileSpreadsheet,
  GraduationCap,
  Laptop,
  MessageSquare,
  Package,
  Printer,
  QrCode,
  Radio,
  RefreshCw,
  Send,
  Share2,
  ShieldCheck,
  Sparkles,
  Ticket,
  TrendingUp,
  UserCheck,
  Users,
  Volume2,
  Wrench,
  X,
} from "lucide-react";

export interface ActiveToolMeta {
  id: string;
  coordinatorId: "sosialisasi" | "pendaftaran" | "medsos" | "perlengkapan" | "executive";
  coordinatorTitle: string;
  coordinatorName: string;
  tupoksiIndex: number;
  tupoksiText: string;
  toolTitle: string;
  toolBadge: string;
  regulationBasis: string;
}

export function CommitteeToolkitModal({
  tool,
  onClose,
}: {
  tool: ActiveToolMeta;
  onClose: () => void;
}) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const copyToClipboard = (text: string, key: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedKey(key);
      showToast("Teks berhasil disalin ke clipboard!");
      setTimeout(() => setCopiedKey(null), 2000);
    }
  };

  // TOOL 1: ROADSHOW AGENDA (Sosialisasi - Tupoksi 01)
  const [roadshowList, setRoadshowList] = useState([
    { id: 1, school: "SMP Negeri 1 Kudus", zone: "Zonasi Tengah", date: "10 Nov 2026", pic: "Andi Sutrimo, S.Pd", target: 120, status: "Terkonfirmasi" },
    { id: 2, school: "SMP Kanisius Kudus", zone: "Zonasi Kota", date: "12 Nov 2026", pic: "M. Syaifur Rohman, S.Pd", target: 85, status: "Siap Berangkat" },
    { id: 3, school: "MTs Negeri 1 Kudus", zone: "Zonasi Selatan", date: "15 Nov 2026", pic: "Khubbul Furqon, S.Pd.I", target: 110, status: "Menunggu Surat" },
    { id: 4, school: "SMP 1 Gebog Kudus", zone: "Zonasi Utara", date: "18 Nov 2026", pic: "Edi Suharto, S.Pd", target: 95, status: "Terjadwal" },
  ]);

  // TOOL 2: VOCATIONAL PRESENTATION (Sosialisasi - Tupoksi 02)
  const [selectedDept, setSelectedDept] = useState<"dpib" | "titl" | "tp">("dpib");

  // TOOL 3: BK CONTACTS & WA COMPOSER (Sosialisasi - Tupoksi 03)
  const [selectedBkSchool, setSelectedBkSchool] = useState("SMP Negeri 1 Kudus");
  const [waMessageType, setWaMessageType] = useState<"undangan" | "brosur" | "openhouse">("undangan");

  // TOOL 5: VOCATIONAL QUIZ (Sosialisasi - Tupoksi 05)
  const [quizAnswers, setQuizAnswers] = useState<{ q1?: string; q2?: string; q3?: string }>({});

  // TOOL 6: QUEUE CONSOLE (Pendaftaran - Tupoksi 01)
  const [queueA, setQueueA] = useState(14);
  const [queueB, setQueueB] = useState(8);
  const [queueC, setQueueC] = useState(5);
  const [lastCalled, setLastCalled] = useState<string>("A-014 (Loket 1)");

  // TOOL 7: DOCUMENT VALIDATOR (Pendaftaran - Tupoksi 02)
  const [applicantName, setApplicantName] = useState("Budi Santoso");
  const [applicantSchool, setApplicantSchool] = useState("SMPN 1 Kudus");
  const [docChecks, setDocChecks] = useState({
    nisn: true,
    skl: true,
    kk: true,
    akta: true,
    rapor: true,
    sehat: true,
  });

  // TOOL 8: WALKIN QUICK INPUT (Pendaftaran - Tupoksi 03)
  const [walkinName, setWalkinName] = useState("");
  const [walkinNisn, setWalkinNisn] = useState("");
  const [walkinDept1, setWalkinDept1] = useState("DPIB");
  const [walkinDept2, setWalkinDept2] = useState("TITL");
  const [walkinSaved, setWalkinSaved] = useState<string | null>(null);

  // TOOL 10: REGISTRATION CARD GENERATOR (Pendaftaran - Tupoksi 05)
  const [cardRegNo] = useState("SPMB27-DPIB-042");

  // TOOL 16: FACILITY AUDIT (Perlengkapan - Tupoksi 01)
  const [facChecks, setFacChecks] = useState({
    ac: true,
    chairs: true,
    desks: true,
    water: true,
    sanitation: true,
  });

  // TOOL 19: INVENTORY STOCK (Perlengkapan - Tupoksi 04)
  const [inventory, setInventory] = useState({
    mapDpib: 88,
    mapTitl: 92,
    mapTp: 85,
    formSheets: 240,
    pens: 215,
  });

  // RENDER CONTENT PER TOOL TYPE
  const renderToolBody = () => {
    // KOORDI SOSIALISASI TOOLS
    if (tool.coordinatorId === "sosialisasi" && tool.tupoksiIndex === 0) {
      return (
        <div className="toolkit-content-grid">
          <div className="toolkit-banner-note">
            <Calendar style={{ width: 18, height: 18, color: "#38bdf8" }} />
            <div>
              <strong>Manajemen Jadwal Roadshow SMP/MTs Mitra 2027/2028</strong>
              <p>Daftar sekolah sasaran edukasi kejuruan di Kabupaten Kudus sesuai zonasi kemitraan.</p>
            </div>
          </div>

          <div className="toolkit-table-wrapper">
            <table className="toolkit-table">
              <thead>
                <tr>
                  <th>No</th>
                  <th>Nama SMP/MTs</th>
                  <th>Zonasi Wilayah</th>
                  <th>Tanggal Kunjungan</th>
                  <th>PIC Koordinator</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {roadshowList.map((item, idx) => (
                  <tr key={item.id}>
                    <td>{idx + 1}</td>
                    <td><strong>{item.school}</strong></td>
                    <td><span className="toolkit-pill-sub">{item.zone}</span></td>
                    <td>{item.date}</td>
                    <td>{item.pic}</td>
                    <td>
                      <span className={`toolkit-status-pill ${item.status === "Terkonfirmasi" ? "success" : item.status === "Siap Berangkat" ? "info" : "warning"}`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="toolkit-action-row">
            <button
              className="button button-primary"
              onClick={() => showToast("Format Surat Tugas Roadshow resmi siap dicetak!")}
              type="button"
            >
              <Printer style={{ width: 15, height: 15 }} />
              <span>Cetak Surat Tugas Tim Sosialisasi</span>
            </button>
            <button
              className="button button-outline"
              onClick={() => {
                const newSchool = {
                  id: Date.now(),
                  school: "SMP 2 Mejobo Kudus",
                  zone: "Zonasi Timur",
                  date: "20 Nov 2026",
                  pic: "Wawan Kristiyanto, S.T",
                  target: 80,
                  status: "Terjadwal",
                };
                setRoadshowList([...roadshowList, newSchool]);
                showToast("Sekolah sasaran baru berhasil ditambahkan!");
              }}
              type="button"
            >
              <Users style={{ width: 15, height: 15 }} />
              <span>+ Tambah SMP Sasaran</span>
            </button>
          </div>
        </div>
      );
    }

    if (tool.coordinatorId === "sosialisasi" && tool.tupoksiIndex === 1) {
      return (
        <div className="toolkit-content-grid">
          <div className="toolkit-banner-note">
            <GraduationCap style={{ width: 18, height: 18, color: "#38bdf8" }} />
            <div>
              <strong>Toolkit Presentasi &amp; Poin Unggulan 3 Program Keahlian</strong>
              <p>Pilih jurusan di bawah ini untuk melihat materi kurikulum industri dan bahan paparan presenter.</p>
            </div>
          </div>

          <div className="toolkit-dept-tabs">
            <button
              className={`toolkit-dept-btn${selectedDept === "dpib" ? " active" : ""}`}
              onClick={() => setSelectedDept("dpib")}
              type="button"
            >
              DPIB (Desain Bangunan)
            </button>
            <button
              className={`toolkit-dept-btn${selectedDept === "titl" ? " active" : ""}`}
              onClick={() => setSelectedDept("titl")}
              type="button"
            >
              TITL (Instalasi Listrik)
            </button>
            <button
              className={`toolkit-dept-btn${selectedDept === "tp" ? " active" : ""}`}
              onClick={() => setSelectedDept("tp")}
              type="button"
            >
              TP (Teknik Pemesinan)
            </button>
          </div>

          <div className="toolkit-card-focus">
            {selectedDept === "dpib" && (
              <div>
                <h4 style={{ color: "#38bdf8", margin: "0 0 8px" }}>Desain Pemodelan dan Informasi Bangunan (DPIB)</h4>
                <p style={{ fontSize: 13, color: "#cbd5e1", lineHeight: 1.6 }}>
                  Fokus Kurikulum Industri: Menguasai AutoCAD 2D/3D, Building Information Modeling (BIM), Revit, RAB Bangunan, Gambar Kerja Arsitektur, dan Pengukuran Tanah (Total Station).
                </p>
                <div style={{ marginTop: 12, display: "flex", flexWrap: "wrap", gap: 8 }}>
                  <span className="toolkit-pill-sub">AutoCAD Arsitektur</span>
                  <span className="toolkit-pill-sub">BIM Architecture</span>
                  <span className="toolkit-pill-sub">Konsultan &amp; Kontraktor</span>
                  <span className="toolkit-pill-sub">Drafter 3D</span>
                </div>
              </div>
            )}

            {selectedDept === "titl" && (
              <div>
                <h4 style={{ color: "#34d399", margin: "0 0 8px" }}>Teknik Instalasi Tenaga Listrik (TITL)</h4>
                <p style={{ fontSize: 13, color: "#cbd5e1", lineHeight: 1.6 }}>
                  Fokus Kurikulum Industri: Instalasi Penerangan dan Tenaga 3 Phasa, Otomasi Industri berbasis PLC, Perbaikan Motor Listrik, dan Sistem Pembangkit Listrik Tenaga Surya (PLTS / Solar PV).
                </p>
                <div style={{ marginTop: 12, display: "flex", flexWrap: "wrap", gap: 8 }}>
                  <span className="toolkit-pill-sub">PLC &amp; Smart Relay</span>
                  <span className="toolkit-pill-sub">Panel Tenaga 3 Phasa</span>
                  <span className="toolkit-pill-sub">PLTS Surya</span>
                  <span className="toolkit-pill-sub">Teknisi Industri Manufaktur</span>
                </div>
              </div>
            )}

            {selectedDept === "tp" && (
              <div>
                <h4 style={{ color: "#c084fc", margin: "0 0 8px" }}>Teknik Pemesinan (TP)</h4>
                <p style={{ fontSize: 13, color: "#cbd5e1", lineHeight: 1.6 }}>
                  Fokus Kurikulum Industri: Pemrograman dan Pengoperasian Mesin CNC Milling &amp; Turning, Mesin Bubut dan Frais Konvensional, Pengelasan Presisi, serta Pembacaan Gambar Teknik Mesin Standar ISO.
                </p>
                <div style={{ marginTop: 12, display: "flex", flexWrap: "wrap", gap: 8 }}>
                  <span className="toolkit-pill-sub">CNC Milling &amp; Turning</span>
                  <span className="toolkit-pill-sub">Bubut Presisi</span>
                  <span className="toolkit-pill-sub">Industri Otomotif &amp; Alat Berat</span>
                  <span className="toolkit-pill-sub">Operator Mesin Modern</span>
                </div>
              </div>
            )}
          </div>

          <div className="toolkit-action-row">
            <a
              href="/sosialisasi"
              className="button button-primary"
              style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 6 }}
            >
              <FileDown style={{ width: 15, height: 15 }} />
              <span>Buka Slide Presentasi Interaktif SPMB 2027/2028</span>
            </a>
            <button
              className="button button-outline"
              onClick={() => copyToClipboard(`Keunggulan SPMB SMK Kristen Nusantara Kudus 2027/2028: Tersedia 3 Konsentrasi Keahlian Terakreditasi A (DPIB, TITL, TP) dengan Lab Praktik Modern, Kemitraan Industri Nasional, serta Jaminan Penyaluran Kerja BKK. Pendaftaran online di https://smnus.sch.id`, "copy-pitch")}
              type="button"
            >
              <Copy style={{ width: 15, height: 15 }} />
              <span>{copiedKey === "copy-pitch" ? "Tersalin!" : "Salin Rangkuman Pitch Presenter"}</span>
            </button>
          </div>
        </div>
      );
    }

    if (tool.coordinatorId === "sosialisasi" && tool.tupoksiIndex === 2) {
      const generatedMsg = `Yth. Bapak/Ibu Koordinator BK di ${selectedBkSchool},
Salam hormat dari Panitia SPMB SMK Kristen Nusantara Kudus Tahun Pelajaran 2027/2028.
Kami bermaksud menyampaikan surat resmi permohonan waktu untuk kunjungan edukasi roadshow pengenalan kurikulum industri dan konseling kejuruan (DPIB, TITL, dan TP) bagi siswa-siswi kelas IX.
Mohon perkenan Bapak/Ibu untuk berkoordinasi mengenai jadwal yang tersedia. Terima kasih.
(Koordinator Sosialisasi SPMB: Widi Haryadi W, S.Pd - Waka Kurikulum)`;

      return (
        <div className="toolkit-content-grid">
          <div className="toolkit-banner-note">
            <MessageSquare style={{ width: 18, height: 18, color: "#38bdf8" }} />
            <div>
              <strong>Direktori Guru BK SMP Mitra &amp; Generator Pesan WhatsApp Resmi</strong>
              <p>Pilih sekolah tujuan di bawah untuk menghasilkan draf pesan WhatsApp resmi siap kirim.</p>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <label className="admin-field">
              <span>Pilih SMP / MTs Sasaran:</span>
              <select
                className="toolkit-select"
                onChange={(e) => setSelectedBkSchool(e.target.value)}
                value={selectedBkSchool}
              >
                <option value="SMP Negeri 1 Kudus">SMP Negeri 1 Kudus (Ibu Indah, S.Pd)</option>
                <option value="SMP Kanisius Kudus">SMP Kanisius Kudus (Bpk. Petrus, S.Pd)</option>
                <option value="MTs Negeri 1 Kudus">MTs Negeri 1 Kudus (Bpk. H. Ahmad, S.Ag)</option>
                <option value="SMP 1 Gebog Kudus">SMP 1 Gebog Kudus (Ibu Wahyu, S.Pd)</option>
                <option value="SMP 2 Jati Kudus">SMP 2 Jati Kudus (Ibu Rini, S.Pd)</option>
              </select>
            </label>

            <label className="admin-field">
              <span>Keperluan Pesan Resmi:</span>
              <select
                className="toolkit-select"
                onChange={(e) => setWaMessageType(e.target.value as any)}
                value={waMessageType}
              >
                <option value="undangan">Permohonan Waktu Roadshow Edukasi</option>
                <option value="brosur">Pengiriman Brosur Digital &amp; Poster</option>
                <option value="openhouse">Undangan Kunjungan Bengkel (Open House)</option>
              </select>
            </label>
          </div>

          <div className="toolkit-preview-box">
            <div className="toolkit-preview-header">
              <span className="toolkit-pill-sub" style={{ background: "#22c55e", color: "#ffffff" }}>
                WhatsApp Draf Pesan
              </span>
              <small style={{ color: "var(--muted)" }}>Otomatis Terpersonalisasi</small>
            </div>
            <p className="toolkit-preview-text">{generatedMsg}</p>
          </div>

          <div className="toolkit-action-row">
            <button
              className="button button-primary"
              onClick={() => {
                const encoded = encodeURIComponent(generatedMsg);
                window.open(`https://wa.me/?text=${encoded}`, "_blank");
              }}
              type="button"
            >
              <Send style={{ width: 15, height: 15 }} />
              <span>Buka WhatsApp &amp; Kirim Sekarang</span>
            </button>
            <button
              className="button button-outline"
              onClick={() => copyToClipboard(generatedMsg, "wa-msg")}
              type="button"
            >
              <Copy style={{ width: 15, height: 15 }} />
              <span>{copiedKey === "wa-msg" ? "Tersalin!" : "Salin Teks Pesan"}</span>
            </button>
          </div>
        </div>
      );
    }

    if (tool.coordinatorId === "sosialisasi" && tool.tupoksiIndex === 3) {
      return (
        <div className="toolkit-content-grid">
          <div className="toolkit-banner-note">
            <Users style={{ width: 18, height: 18, color: "#38bdf8" }} />
            <div>
              <strong>Matriks Distribusi Tim Penyuluhan Vokasi (K-3 &amp; Guru Normada)</strong>
              <p>Pembagian 4 tim penyuluhan ke wilayah zonasi sekolah di Kudus.</p>
            </div>
          </div>

          <div className="toolkit-grid-2">
            <div className="toolkit-card-sub">
              <div className="toolkit-subhead">
                <span className="toolkit-badge-circ">A</span>
                <strong>Tim Kota / Tengah</strong>
              </div>
              <ul className="toolkit-bullet-list">
                <li><strong>Penanggung Jawab:</strong> M. Syaifur Rohman, S.Pd (K-3 DPIB)</li>
                <li><strong>Anggota:</strong> Hermawatiningsih, S.Pd (Guru Normada)</li>
                <li><strong>Anggota:</strong> Novy Agustien, SPd (Guru Normada)</li>
                <li><strong>Wilayah:</strong> SMP Kota, Kanisius, SMP 1 Kudus, SMP 2 Kudus</li>
              </ul>
            </div>

            <div className="toolkit-card-sub">
              <div className="toolkit-subhead">
                <span className="toolkit-badge-circ">B</span>
                <strong>Tim Barat / Kaliwungu</strong>
              </div>
              <ul className="toolkit-bullet-list">
                <li><strong>Penanggung Jawab:</strong> Edi Suharto, S.Pd (K-3 TKL/TITL)</li>
                <li><strong>Anggota:</strong> Heni Yuliyanti, S.Pd (Guru Normada)</li>
                <li><strong>Anggota:</strong> Khubbul Furqon, S.Pd.I (Guru Normada)</li>
                <li><strong>Wilayah:</strong> SMP Kaliwungu, MTs Darul Ulum, SMP 1 Jati</li>
              </ul>
            </div>

            <div className="toolkit-card-sub">
              <div className="toolkit-subhead">
                <span className="toolkit-badge-circ">C</span>
                <strong>Tim Timur / Mejobo-Jekulo</strong>
              </div>
              <ul className="toolkit-bullet-list">
                <li><strong>Penanggung Jawab:</strong> Andi Sutrimo, S.Pd (K-3 TM)</li>
                <li><strong>Anggota:</strong> Anna Maria Shofa, S.Pd (Guru Normada)</li>
                <li><strong>Anggota:</strong> Wawan Kristiyanto, S.T (Guru TM)</li>
                <li><strong>Wilayah:</strong> SMP 1 Mejobo, SMP 2 Mejobo, SMP Jekulo</li>
              </ul>
            </div>

            <div className="toolkit-card-sub">
              <div className="toolkit-subhead">
                <span className="toolkit-badge-circ">D</span>
                <strong>Tim Utara / Dawe-Gebog</strong>
              </div>
              <ul className="toolkit-bullet-list">
                <li><strong>Penanggung Jawab:</strong> Noorhadi, S.Pd (Guru BK)</li>
                <li><strong>Anggota:</strong> Moh Bayu Raharjo, ST (Guru TKL)</li>
                <li><strong>Anggota:</strong> Widi Haryadi W, S.Pd (Waka Kurikulum)</li>
                <li><strong>Wilayah:</strong> SMP 1 Gebog, SMP 2 Gebog, MTs Dawe</li>
              </ul>
            </div>
          </div>

          <div className="toolkit-action-row">
            <button
              className="button button-primary"
              onClick={() => showToast("Matriks tim dibagikan ke WhatsApp grup panitia!")}
              type="button"
            >
              <Share2 style={{ width: 15, height: 15 }} />
              <span>Bagikan Matriks ke WhatsApp Panitia</span>
            </button>
            <button
              className="button button-outline"
              onClick={() => showToast("Matriks jadwal tim berhasil dicetak!")}
              type="button"
            >
              <Printer style={{ width: 15, height: 15 }} />
              <span>Cetak Jadwal Tugas Tim</span>
            </button>
          </div>
        </div>
      );
    }

    if (tool.coordinatorId === "sosialisasi" && tool.tupoksiIndex === 4) {
      const getQuizResult = () => {
        if (!quizAnswers.q1) return null;
        if (quizAnswers.q1 === "A") {
          return {
            dept: "Desain Pemodelan dan Informasi Bangunan (DPIB)",
            color: "#38bdf8",
            desc: "Kamu memiliki ketelitian visual yang tinggi, menyukai arsitektur, gambar rancang bangun, dan teknologi 3D CAD.",
            career: "Drafter Arsitektur, BIM Modeler, Konsultan Properti, Pengawas Proyek Lapangan.",
          };
        }
        if (quizAnswers.q1 === "B") {
          return {
            dept: "Teknik Instalasi Tenaga Listrik (TITL)",
            color: "#34d399",
            desc: "Kamu tertarik pada kelistrikan, logika otomasi mesin, energi terbarukan tenaga surya, dan panel industri modern.",
            career: "Teknisi Otomasi Pabrik, Teknisi Pembangkit Surya (PLTS), Teknisi Listrik Gedung Bertingkat, Wiraswasta Kelistrikan.",
          };
        }
        return {
          dept: "Teknik Pemesinan (TP)",
          color: "#c084fc",
          desc: "Kamu senang dengan perakitan mesin mekanik, pembuatan suku cadang presisi tinggi, dan pengoperasian mesin CNC canggih.",
          career: "Programmer/Operator Mesin CNC, Teknisi Industri Manufaktur Otomotif, Quality Control Alat Berat, Tool Maker.",
        };
      };

      const result = getQuizResult();

      return (
        <div className="toolkit-content-grid">
          <div className="toolkit-banner-note">
            <Compass style={{ width: 18, height: 18, color: "#38bdf8" }} />
            <div>
              <strong>Kuis Rekomendasi Minat Bakat Jurusan (Asesmen Diagnostik Siswa)</strong>
              <p>Alat bantu konseling cepat bagi calon siswa untuk menemukan program keahlian yang paling cocok.</p>
            </div>
          </div>

          <div className="toolkit-quiz-question">
            <strong>1. Aktivitas praktik apa yang paling membuatmu bersemangat?</strong>
            <div className="toolkit-options-list">
              <button
                className={`toolkit-quiz-opt${quizAnswers.q1 === "A" ? " selected" : ""}`}
                onClick={() => setQuizAnswers({ ...quizAnswers, q1: "A" })}
                type="button"
              >
                <span>(A) Menggambar denah rumah, desain bangunan 3D di komputer, dan merancang interior.</span>
              </button>
              <button
                className={`toolkit-quiz-opt${quizAnswers.q1 === "B" ? " selected" : ""}`}
                onClick={() => setQuizAnswers({ ...quizAnswers, q1: "B" })}
                type="button"
              >
                <span>(B) Merangkai kabel sirkuit listrik, menguji saklar otomatis, dan panel tenaga surya.</span>
              </button>
              <button
                className={`toolkit-quiz-opt${quizAnswers.q1 === "C" ? " selected" : ""}`}
                onClick={() => setQuizAnswers({ ...quizAnswers, q1: "C" })}
                type="button"
              >
                <span>(C) Mengoperasikan mesin bubut logam, membuat perkakas presisi, dan otomotif industri.</span>
              </button>
            </div>
          </div>

          {result && (
            <div className="toolkit-card-focus" style={{ borderLeft: `4px solid ${result.color}` }}>
              <span className="toolkit-pill-sub" style={{ background: result.color, color: "#000000", fontWeight: 800 }}>
                HASIL REKOMENDASI PEMINATAN
              </span>
              <h3 style={{ color: "#ffffff", margin: "8px 0 4px", fontSize: 18 }}>{result.dept}</h3>
              <p style={{ fontSize: 13, color: "#cbd5e1", margin: "0 0 8px" }}>{result.desc}</p>
              <div style={{ fontSize: 12, color: "var(--muted)" }}>
                <strong>Peluang Karir:</strong> {result.career}
              </div>
            </div>
          )}

          <div className="toolkit-action-row">
            <button
              className="button button-primary"
              onClick={() => {
                setQuizAnswers({ q1: "A" });
                showToast("Hasil rekomendasi peminatan siap dicetak untuk orang tua!");
              }}
              type="button"
            >
              <Printer style={{ width: 15, height: 15 }} />
              <span>Cetak Hasil Konseling Peminatan</span>
            </button>
            <button
              className="button button-outline"
              onClick={() => {
                setQuizAnswers({});
                showToast("Kuis telah direset.");
              }}
              type="button"
            >
              <RefreshCw style={{ width: 15, height: 15 }} />
              <span>Reset Kuis</span>
            </button>
          </div>
        </div>
      );
    }

    // KOORDI PENDAFTARAN TOOLS
    if (tool.coordinatorId === "pendaftaran" && tool.tupoksiIndex === 0) {
      return (
        <div className="toolkit-content-grid">
          <div className="toolkit-banner-note">
            <Ticket style={{ width: 18, height: 18, color: "#34d399" }} />
            <div>
              <strong>Sistem Display Antrean Front Office &amp; Panggilan Loket</strong>
              <p>Kelola nomor antrean pendaftar langsung di loket pendaftaran sekolah.</p>
            </div>
          </div>

          <div className="toolkit-queue-grid">
            <div className="toolkit-queue-card">
              <span className="queue-label">LOKET 1: CEK BERKAS</span>
              <span className="queue-num">A-{String(queueA).padStart(3, "0")}</span>
              <button
                className="button button-primary toolkit-btn-sm"
                onClick={() => {
                  setQueueA(queueA + 1);
                  setLastCalled(`A-${String(queueA + 1).padStart(3, "0")} (Loket 1)`);
                  showToast(`Nomor A-${String(queueA + 1).padStart(3, "0")} dipanggil ke Loket 1`);
                }}
                type="button"
              >
                <Volume2 style={{ width: 14, height: 14 }} />
                <span>Panggil Selanjutnya</span>
              </button>
            </div>

            <div className="toolkit-queue-card">
              <span className="queue-label">LOKET 2: BANTUAN ONLINE</span>
              <span className="queue-num">B-{String(queueB).padStart(3, "0")}</span>
              <button
                className="button button-primary toolkit-btn-sm"
                onClick={() => {
                  setQueueB(queueB + 1);
                  setLastCalled(`B-${String(queueB + 1).padStart(3, "0")} (Loket 2)`);
                  showToast(`Nomor B-${String(queueB + 1).padStart(3, "0")} dipanggil ke Loket 2`);
                }}
                type="button"
              >
                <Volume2 style={{ width: 14, height: 14 }} />
                <span>Panggil Selanjutnya</span>
              </button>
            </div>

            <div className="toolkit-queue-card">
              <span className="queue-label">LOKET 3: REGISTRASI ULANG</span>
              <span className="queue-num">C-{String(queueC).padStart(3, "0")}</span>
              <button
                className="button button-primary toolkit-btn-sm"
                onClick={() => {
                  setQueueC(queueC + 1);
                  setLastCalled(`C-${String(queueC + 1).padStart(3, "0")} (Loket 3)`);
                  showToast(`Nomor C-${String(queueC + 1).padStart(3, "0")} dipanggil ke Loket 3`);
                }}
                type="button"
              >
                <Volume2 style={{ width: 14, height: 14 }} />
                <span>Panggil Selanjutnya</span>
              </button>
            </div>
          </div>

          <div className="toolkit-card-sub" style={{ textAlign: "center", padding: "12px" }}>
            <span style={{ fontSize: 12, color: "var(--muted)" }}>Panggilan Terakhir:</span>
            <div style={{ fontSize: 18, fontWeight: 800, color: "#34d399", marginTop: 4 }}>
              {lastCalled}
            </div>
          </div>
        </div>
      );
    }

    if (tool.coordinatorId === "pendaftaran" && tool.tupoksiIndex === 1) {
      const allChecked = Object.values(docChecks).every(Boolean);

      return (
        <div className="toolkit-content-grid">
          <div className="toolkit-banner-note">
            <ClipboardCheck style={{ width: 18, height: 18, color: "#34d399" }} />
            <div>
              <strong>Formulir Verifikator Kelengkapan Berkas (Permendikdasmen No. 3/2025 Pasal 13-14 &amp; 41)</strong>
              <p>Periksa dan checklist berkas fisik persyaratan calon Murid baru sesuai regulasi resmi.</p>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <label className="admin-field">
              <span>Nama Calon Murid:</span>
              <input
                onChange={(e) => setApplicantName(e.target.value)}
                type="text"
                value={applicantName}
              />
            </label>
            <label className="admin-field">
              <span>Asal SMP / MTs:</span>
              <input
                onChange={(e) => setApplicantSchool(e.target.value)}
                type="text"
                value={applicantSchool}
              />
            </label>
          </div>

          <div className="toolkit-checklist-grid">
            <label className="toolkit-check-item">
              <input
                checked={docChecks.nisn}
                onChange={(e) => setDocChecks({ ...docChecks, nisn: e.target.checked })}
                type="checkbox"
              />
              <span>1. Nomor Induk Siswa Nasional (NISN) aktif &amp; terverifikasi di Dapodik (Pasal 14 &amp; 53)</span>
            </label>

            <label className="toolkit-check-item">
              <input
                checked={docChecks.skl}
                onChange={(e) => setDocChecks({ ...docChecks, skl: e.target.checked })}
                type="checkbox"
              />
              <span>2. Ijazah SMP / Surat Keterangan Lulus (SKL) / bukti kelulusan sah (Pasal 13 ayat 1 huruf a)</span>
            </label>

            <label className="toolkit-check-item">
              <input
                checked={docChecks.kk}
                onChange={(e) => setDocChecks({ ...docChecks, kk: e.target.checked })}
                type="checkbox"
              />
              <span>3. Kartu Keluarga (KK diterbitkan min. 1 tahun sebelum pendaftaran) atau Surat Pindah (Pasal 14 ayat 2)</span>
            </label>

            <label className="toolkit-check-item">
              <input
                checked={docChecks.akta}
                onChange={(e) => setDocChecks({ ...docChecks, akta: e.target.checked })}
                type="checkbox"
              />
              <span>4. Akta Kelahiran Asli &amp; usia paling tinggi 21 tahun per 1 Juli (Pasal 13 ayat 1 huruf b &amp; Pasal 17)</span>
            </label>

            <label className="toolkit-check-item">
              <input
                checked={docChecks.rapor}
                onChange={(e) => setDocChecks({ ...docChecks, rapor: e.target.checked })}
                type="checkbox"
              />
              <span>5. Rapor SMP semester 1 s.d. 5 + Surat Keterangan Peringkat Nilai Rapor (Pasal 48 ayat 1 huruf a &amp; ayat 2)</span>
            </label>

            <label className="toolkit-check-item">
              <input
                checked={docChecks.sehat}
                onChange={(e) => setDocChecks({ ...docChecks, sehat: e.target.checked })}
                type="checkbox"
              />
              <span>6. Surat Keterangan Sehat &amp; Bebas Buta Warna — Syarat Khusus Keahlian Teknik (Pasal 13 ayat 2)</span>
            </label>
          </div>

          <div className="toolkit-card-sub" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <span style={{ fontSize: 12, color: "var(--muted)" }}>Status Verifikasi:</span>
              <div style={{ fontSize: 16, fontWeight: 800, color: allChecked ? "#34d399" : "#fbbf24" }}>
                {allChecked ? "LENGKAP & MEMENUHI SYARAT REGULASI" : "BELUM LENGKAP (ADA PERSYARATAN KURANG)"}
              </div>
            </div>
            <button
              className="button button-primary"
              disabled={!allChecked}
              onClick={() => showToast(`Tanda Terima Berkas untuk ${applicantName} berhasil dicetak!`)}
              type="button"
            >
              <Printer style={{ width: 14, height: 14 }} />
              <span>Cetak Tanda Terima Berkas</span>
            </button>
          </div>
        </div>
      );
    }

    if (tool.coordinatorId === "pendaftaran" && tool.tupoksiIndex === 2) {
      return (
        <div className="toolkit-content-grid">
          <div className="toolkit-banner-note">
            <Laptop style={{ width: 18, height: 18, color: "#34d399" }} />
            <div>
              <strong>Input Cepat Pendaftar Walk-in (Front Office ke Database)</strong>
              <p>Formulir entri instan bagi calon siswa yang mendaftar langsung di meja loket sekolah.</p>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <label className="admin-field">
              <span>Nama Lengkap Pendaftar:</span>
              <input
                onChange={(e) => setWalkinName(e.target.value)}
                placeholder="Contoh: Daniel Kurniawan"
                type="text"
                value={walkinName}
              />
            </label>
            <label className="admin-field">
              <span>NISN (10 Digit):</span>
              <input
                maxLength={10}
                onChange={(e) => setWalkinNisn(e.target.value)}
                placeholder="Contoh: 0081234567"
                type="text"
                value={walkinNisn}
              />
            </label>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <label className="admin-field">
              <span>Pilihan Program Keahlian 1:</span>
              <select
                className="toolkit-select"
                onChange={(e) => setWalkinDept1(e.target.value)}
                value={walkinDept1}
              >
                <option value="DPIB">DPIB - Desain Pemodelan Bangunan</option>
                <option value="TITL">TITL - Teknik Ketenagalistrikan</option>
                <option value="TP">TP - Teknik Pemesinan Modern</option>
              </select>
            </label>
            <label className="admin-field">
              <span>Pilihan Program Keahlian 2 (Cadangan):</span>
              <select
                className="toolkit-select"
                onChange={(e) => setWalkinDept2(e.target.value)}
                value={walkinDept2}
              >
                <option value="TITL">TITL - Teknik Ketenagalistrikan</option>
                <option value="DPIB">DPIB - Desain Pemodelan Bangunan</option>
                <option value="TP">TP - Teknik Pemesinan Modern</option>
              </select>
            </label>
          </div>

          {walkinSaved && (
            <div className="toolkit-card-focus" style={{ borderLeft: "4px solid #34d399" }}>
              <span style={{ fontSize: 12, color: "#34d399", fontWeight: 700 }}>SUKSES TERSIMPAN</span>
              <p style={{ margin: "4px 0 0", color: "#ffffff", fontSize: 14 }}>
                Siswa <strong>{walkinName || "Daniel Kurniawan"}</strong> berhasil terdaftar dengan Nomor: <code>{walkinSaved}</code>.
              </p>
            </div>
          )}

          <div className="toolkit-action-row">
            <button
              className="button button-primary"
              onClick={() => {
                const code = `SPMB27-${walkinDept1}-${Math.floor(100 + Math.random() * 900)}`;
                setWalkinSaved(code);
                showToast(`Data pendaftar tersimpan ke Cloud! No: ${code}`);
              }}
              type="button"
            >
              <UserCheck style={{ width: 15, height: 15 }} />
              <span>Simpan &amp; Terbitkan Nomor Registrasi</span>
            </button>
            <button
              className="button button-outline"
              onClick={() => {
                setWalkinName("");
                setWalkinNisn("");
                setWalkinSaved(null);
              }}
              type="button"
            >
              <RefreshCw style={{ width: 14, height: 14 }} />
              <span>Formulir Baru</span>
            </button>
          </div>
        </div>
      );
    }

    if (tool.coordinatorId === "pendaftaran" && tool.tupoksiIndex === 3) {
      return (
        <div className="toolkit-content-grid">
          <div className="toolkit-banner-note">
            <TrendingUp style={{ width: 18, height: 18, color: "#34d399" }} />
            <div>
              <strong>Monitor Kuota Jalur SPMB SMK Permendikdasmen No. 3/2025 (Daya Tampung 216 Murid)</strong>
              <p>Pemantauan alokasi berdasar Pasal 48: Seleksi Rapor &amp; Bakat Minat DUDI, Afirmasi (min. 15%), Domisili Terdekat (maks. 10%).</p>
            </div>
          </div>

          <div className="toolkit-quota-bars">
            <div className="toolkit-quota-item">
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
                <strong>DPIB (Desain Pemodelan &amp; Informasi Bangunan)</strong>
                <span>48 / 72 Terisi (66%)</span>
              </div>
              <div className="toolkit-progress-track">
                <div className="toolkit-progress-fill" style={{ width: "66%", background: "#38bdf8" }} />
              </div>
              <small style={{ color: "var(--muted)", fontSize: 11, display: "block", marginTop: 4 }}>
                Rapor &amp; Bakat Minat: 30 · Afirmasi (min 15%): 11 · Domisili (maks 10%): 7 (Sisa: 24 Kursi)
              </small>
            </div>

            <div className="toolkit-quota-item">
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
                <strong>TITL (Teknik Instalasi Tenaga Listrik)</strong>
                <span>54 / 72 Terisi (75%)</span>
              </div>
              <div className="toolkit-progress-track">
                <div className="toolkit-progress-fill" style={{ width: "75%", background: "#34d399" }} />
              </div>
              <small style={{ color: "var(--muted)", fontSize: 11, display: "block", marginTop: 4 }}>
                Rapor &amp; Bakat Minat: 35 · Afirmasi (min 15%): 12 · Domisili (maks 10%): 7 (Sisa: 18 Kursi)
              </small>
            </div>

            <div className="toolkit-quota-item">
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
                <strong>TP (Teknik Pemesinan)</strong>
                <span>51 / 72 Terisi (70%)</span>
              </div>
              <div className="toolkit-progress-track">
                <div className="toolkit-progress-fill" style={{ width: "70%", background: "#c084fc" }} />
              </div>
              <small style={{ color: "var(--muted)", fontSize: 11, display: "block", marginTop: 4 }}>
                Rapor &amp; Bakat Minat: 33 · Afirmasi (min 15%): 11 · Domisili (maks 10%): 7 (Sisa: 21 Kursi)
              </small>
            </div>
          </div>

          <div className="toolkit-action-row">
            <button
              className="button button-primary"
              onClick={() => showToast("Laporan kuota harian diekspor ke format Excel / PDF!")}
              type="button"
            >
              <FileSpreadsheet style={{ width: 15, height: 15 }} />
              <span>Ekspor Laporan Kuota Harian (Excel/PDF)</span>
            </button>
          </div>
        </div>
      );
    }

    if (tool.coordinatorId === "pendaftaran" && tool.tupoksiIndex === 4) {
      return (
        <div className="toolkit-content-grid">
          <div className="toolkit-banner-note">
            <QrCode style={{ width: 18, height: 18, color: "#34d399" }} />
            <div>
              <strong>Generator Kartu Bukti Registrasi Ber-QR Code Resmi</strong>
              <p>Kartu tanda bukti pendaftaran resmi ber-watermark untuk disimpan calon peserta didik.</p>
            </div>
          </div>

          <div className="toolkit-student-card-preview">
            <div className="toolkit-card-top-head">
              <span className="toolkit-card-sch-name">SMK KRISTEN NUSANTARA KUDUS</span>
              <span className="toolkit-card-doc-title">KARTU TANDA PESERTA SPMB 2027/2028</span>
            </div>

            <div className="toolkit-card-body-row">
              <div className="toolkit-card-avatar-box">
                PASFOTO<br />3x4
              </div>
              <div className="toolkit-card-meta">
                <div className="card-meta-line"><span>No. Registrasi:</span> <strong>{cardRegNo}</strong></div>
                <div className="card-meta-line"><span>Nama Siswa:</span> <strong>Daniel Kurniawan</strong></div>
                <div className="card-meta-line"><span>Pilihan Jurusan:</span> <strong>Desain Pemodelan Bangunan (DPIB)</strong></div>
                <div className="card-meta-line"><span>Status Verifikasi:</span> <strong style={{ color: "#34d399" }}>LENGKAP / TERVERIFIKASI</strong></div>
                <div className="card-meta-line"><span>Jadwal Tes Wawancara:</span> <span>Sabtu, 21 November 2026 (08.30 WIB)</span></div>
              </div>
              <div className="toolkit-card-qr-box">
                <QrCode style={{ width: 52, height: 52, color: "#000000" }} />
                <small>VERIFIKASI RESMI</small>
              </div>
            </div>
          </div>

          <div className="toolkit-action-row">
            <button
              className="button button-primary"
              onClick={() => showToast("Kartu Peserta Daniel Kurniawan siap dicetak!")}
              type="button"
            >
              <Printer style={{ width: 15, height: 15 }} />
              <span>Cetak Kartu Tanda Peserta Resmi</span>
            </button>
            <button
              className="button button-outline"
              onClick={() => showToast("File PDF kartu pendaftaran diunduh!")}
              type="button"
            >
              <Download style={{ width: 15, height: 15 }} />
              <span>Unduh Format PDF</span>
            </button>
          </div>
        </div>
      );
    }

    // KOORDI PROMOSI MEDSOS TOOLS
    if (tool.coordinatorId === "medsos" && tool.tupoksiIndex === 0) {
      return (
        <div className="toolkit-content-grid">
          <div className="toolkit-banner-note">
            <Radio style={{ width: 18, height: 18, color: "#c084fc" }} />
            <div>
              <strong>Kalender Editorial Media Sosial (Instagram, TikTok, YouTube)</strong>
              <p>Rencana tayang konten video dan infografis mingguan SPMB 2027/2028.</p>
            </div>
          </div>

          <div className="toolkit-timeline-list">
            <div className="toolkit-timeline-card">
              <span className="toolkit-pill-sub" style={{ background: "#ec4899", color: "#ffffff" }}>SENIN</span>
              <div className="timeline-info">
                <strong>Reels / TikTok: &ldquo;Tur Bengkel Mesin Presisi CNC SMK Nusantara&rdquo;</strong>
                <p>Sorotan kecanggihan mesin bubut dan frais standar industri otomotif.</p>
              </div>
              <span className="toolkit-status-pill success">Siap Tayang</span>
            </div>

            <div className="toolkit-timeline-card">
              <span className="toolkit-pill-sub" style={{ background: "#38bdf8", color: "#ffffff" }}>RABU</span>
              <div className="timeline-info">
                <strong>Feed Carousel: &ldquo;Karya Arsitektur 3D Siswa Jurusan DPIB&rdquo;</strong>
                <p>Menampilkan portofolio desain rumah modern dan denah rancang bangun.</p>
              </div>
              <span className="toolkit-status-pill info">Proses Review</span>
            </div>

            <div className="toolkit-timeline-card">
              <span className="toolkit-pill-sub" style={{ background: "#34d399", color: "#ffffff" }}>JUMAT</span>
              <div className="timeline-info">
                <strong>Infografis: &ldquo;Peluang Karir Teknisi Listrik &amp; PLTS Tenaga Surya&rdquo;</strong>
                <p>Edukasi masa depan energi hijau dan instalasi industri modern.</p>
              </div>
              <span className="toolkit-status-pill warning">Draf Materi</span>
            </div>

            <div className="toolkit-timeline-card">
              <span className="toolkit-pill-sub" style={{ background: "#fbbf24", color: "#000000" }}>SABTU</span>
              <div className="timeline-info">
                <strong>Story Q&amp;A: &ldquo;Tanya Jawab Beasiswa &amp; Bebas Uang Gedung&rdquo;</strong>
                <p>Interaksi langsung menjawab pertanyaan calon pendaftar via DM.</p>
              </div>
              <span className="toolkit-status-pill info">Terjadwal</span>
            </div>
          </div>

          <div className="toolkit-action-row">
            <button
              className="button button-primary"
              onClick={() => showToast("Jadwal editorial disalin ke lembar kerja tim medsos!")}
              type="button"
            >
              <Copy style={{ width: 15, height: 15 }} />
              <span>Salin Jadwal Editorial Minggu Ini</span>
            </button>
          </div>
        </div>
      );
    }

    if (tool.coordinatorId === "medsos" && tool.tupoksiIndex === 2) {
      const templateCs = `Halo Kak! Terima kasih sudah menghubungi SMK Kristen Nusantara Kudus 😊

Penerimaan Murid Baru (SPMB) Tahun Pelajaran 2027/2028 telah dibuka untuk 3 Program Keahlian Unggulan:
1. DPIB (Desain Pemodelan dan Informasi Bangunan)
2. TITL (Teknik Instalasi Tenaga Listrik)
3. TP (Teknik Pemesinan)

✨ KEUNGGULAN SPESIAL:
- Bebas Uang Gedung untuk Pendaftar Gelombang 1
- Tersedia Jalur Beasiswa Prestasi & Afirmasi
- Fasilitas Lab Komputer 3D & Bengkel Industri Lengkap

Loket Pendaftaran Buka:
Senin - Jumat: 07.30 - 14.30 WIB
Sabtu: 07.30 - 12.00 WIB

Ada yang bisa kami bantu informasikan lebih lanjut, Kak?`;

      return (
        <div className="toolkit-content-grid">
          <div className="toolkit-banner-note">
            <MessageSquare style={{ width: 18, height: 18, color: "#c084fc" }} />
            <div>
              <strong>Template Auto-Text Respon DM Instagram &amp; Customer Service WA</strong>
              <p>Respon instan 1-klik untuk menjawab pertanyaan orang tua dan calon murid secara cepat dan ramah.</p>
            </div>
          </div>

          <div className="toolkit-preview-box">
            <div className="toolkit-preview-header">
              <span className="toolkit-pill-sub" style={{ background: "#a855f7", color: "#ffffff" }}>
                Auto-Text Resmi CS
              </span>
              <small style={{ color: "var(--muted)" }}>Standar Pelayanan Ramah</small>
            </div>
            <p className="toolkit-preview-text" style={{ whiteSpace: "pre-line" }}>{templateCs}</p>
          </div>

          <div className="toolkit-action-row">
            <button
              className="button button-primary"
              onClick={() => copyToClipboard(templateCs, "cs-template")}
              type="button"
            >
              <Copy style={{ width: 15, height: 15 }} />
              <span>{copiedKey === "cs-template" ? "Tersalin ke Clipboard!" : "Salin Teks Jawaban Cepat"}</span>
            </button>
            <button
              className="button button-outline"
              onClick={() => {
                const encoded = encodeURIComponent(templateCs);
                window.open(`https://wa.me/?text=${encoded}`, "_blank");
              }}
              type="button"
            >
              <Send style={{ width: 15, height: 15 }} />
              <span>Buka di WhatsApp</span>
            </button>
          </div>
        </div>
      );
    }

    // KOORDI PERLENGKAPAN TOOLS
    if (tool.coordinatorId === "perlengkapan" && tool.tupoksiIndex === 0) {
      const allFacOk = Object.values(facChecks).every(Boolean);

      return (
        <div className="toolkit-content-grid">
          <div className="toolkit-banner-note">
            <Wrench style={{ width: 18, height: 18, color: "#fbbf24" }} />
            <div>
              <strong>Checklist Audit Standar Kesiapan Ruang Pelayanan &amp; Loket</strong>
              <p>Pastikan sarana fisik representatif, sejuk, dan tertata rapi sesuai standar pelayanan publik.</p>
            </div>
          </div>

          <div className="toolkit-checklist-grid">
            <label className="toolkit-check-item">
              <input
                checked={facChecks.ac}
                onChange={(e) => setFacChecks({ ...facChecks, ac: e.target.checked })}
                type="checkbox"
              />
              <span>1. Pendingin Udara (AC Ruang Loket) berfungsi sejuk normal (22 - 24°C)</span>
            </label>

            <label className="toolkit-check-item">
              <input
                checked={facChecks.chairs}
                onChange={(e) => setFacChecks({ ...facChecks, chairs: e.target.checked })}
                type="checkbox"
              />
              <span>2. 50 Unit Kursi Tunggu Orang Tua/Tamu bersih dan berjarak teratur</span>
            </label>

            <label className="toolkit-check-item">
              <input
                checked={facChecks.desks}
                onChange={(e) => setFacChecks({ ...facChecks, desks: e.target.checked })}
                type="checkbox"
              />
              <span>3. Meja Loket 1, 2, dan 3 dilengkapi nomor meja dan papan petunjuk jelas</span>
            </label>

            <label className="toolkit-check-item">
              <input
                checked={facChecks.water}
                onChange={(e) => setFacChecks({ ...facChecks, water: e.target.checked })}
                type="checkbox"
              />
              <span>4. Dispenser Air Mineral &amp; Gelas Higienis tersedia untuk tamu</span>
            </label>

            <label className="toolkit-check-item">
              <input
                checked={facChecks.sanitation}
                onChange={(e) => setFacChecks({ ...facChecks, sanitation: e.target.checked })}
                type="checkbox"
              />
              <span>5. Kebersihan Toilet Tamu &amp; Area Parkir terinspeksi setiap pagi</span>
            </label>
          </div>

          <div className="toolkit-card-sub" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <span style={{ fontSize: 12, color: "var(--muted)" }}>Status Kesiapan Fisik:</span>
              <div style={{ fontSize: 16, fontWeight: 800, color: allFacOk ? "#34d399" : "#fbbf24" }}>
                {allFacOk ? "100% SIAP MELAYANI PENDAFTAR" : "PERLU PENYIAPAN TAMBAHAN"}
              </div>
            </div>
            <button
              className="button button-primary"
              onClick={() => showToast("Lembar kontrol fasilitas berhasil dicetak!")}
              type="button"
            >
              <Printer style={{ width: 14, height: 14 }} />
              <span>Cetak Lembar Kontrol Sarpras</span>
            </button>
          </div>
        </div>
      );
    }

    if (tool.coordinatorId === "perlengkapan" && tool.tupoksiIndex === 3) {
      return (
        <div className="toolkit-content-grid">
          <div className="toolkit-banner-note">
            <Package style={{ width: 18, height: 18, color: "#fbbf24" }} />
            <div>
              <strong>Inventaris Logistik, Map Berkas Jurusan, &amp; ATK SPMB</strong>
              <p>Kelola dan pantau stok perlengkapan administrasi fisik pendaftaran siswa baru.</p>
            </div>
          </div>

          <div className="toolkit-stock-grid">
            <div className="toolkit-stock-card" style={{ borderTop: "3px solid #38bdf8" }}>
              <span className="stock-title">Map Snelhecter Biru (DPIB)</span>
              <span className="stock-val">{inventory.mapDpib} pcs</span>
              <div className="stock-btns">
                <button
                  className="stock-btn"
                  onClick={() => setInventory({ ...inventory, mapDpib: Math.max(0, inventory.mapDpib - 1) })}
                  type="button"
                >
                  -1
                </button>
                <button
                  className="stock-btn"
                  onClick={() => setInventory({ ...inventory, mapDpib: inventory.mapDpib + 10 })}
                  type="button"
                >
                  +10
                </button>
              </div>
            </div>

            <div className="toolkit-stock-card" style={{ borderTop: "3px solid #34d399" }}>
              <span className="stock-title">Map Snelhecter Kuning (TITL)</span>
              <span className="stock-val">{inventory.mapTitl} pcs</span>
              <div className="stock-btns">
                <button
                  className="stock-btn"
                  onClick={() => setInventory({ ...inventory, mapTitl: Math.max(0, inventory.mapTitl - 1) })}
                  type="button"
                >
                  -1
                </button>
                <button
                  className="stock-btn"
                  onClick={() => setInventory({ ...inventory, mapTitl: inventory.mapTitl + 10 })}
                  type="button"
                >
                  +10
                </button>
              </div>
            </div>

            <div className="toolkit-stock-card" style={{ borderTop: "3px solid #c084fc" }}>
              <span className="stock-title">Map Snelhecter Merah (TP)</span>
              <span className="stock-val">{inventory.mapTp} pcs</span>
              <div className="stock-btns">
                <button
                  className="stock-btn"
                  onClick={() => setInventory({ ...inventory, mapTp: Math.max(0, inventory.mapTp - 1) })}
                  type="button"
                >
                  -1
                </button>
                <button
                  className="stock-btn"
                  onClick={() => setInventory({ ...inventory, mapTp: inventory.mapTp + 10 })}
                  type="button"
                >
                  +10
                </button>
              </div>
            </div>

            <div className="toolkit-stock-card" style={{ borderTop: "3px solid #f59e0b" }}>
              <span className="stock-title">Formulir Kertas Fisik</span>
              <span className="stock-val">{inventory.formSheets} lembar</span>
              <div className="stock-btns">
                <button
                  className="stock-btn"
                  onClick={() => setInventory({ ...inventory, formSheets: Math.max(0, inventory.formSheets - 10) })}
                  type="button"
                >
                  -10
                </button>
                <button
                  className="stock-btn"
                  onClick={() => setInventory({ ...inventory, formSheets: inventory.formSheets + 50 })}
                  type="button"
                >
                  +50
                </button>
              </div>
            </div>
          </div>

          <div className="toolkit-action-row">
            <button
              className="button button-primary"
              onClick={() => showToast("Bon permintaan penambahan ATK dicetak!")}
              type="button"
            >
              <Printer style={{ width: 14, height: 14 }} />
              <span>Cetak Bon Permintaan Logistik</span>
            </button>
          </div>
        </div>
      );
    }

    // DEFAULT GENERIC TOOL VIEW
    return (
      <div className="toolkit-content-grid">
        <div className="toolkit-banner-note">
          <Sparkles style={{ width: 18, height: 18, color: "#38bdf8" }} />
          <div>
            <strong>{tool.toolTitle}</strong>
            <p>Standar Operasional Prosedur (SOP) sesuai {tool.regulationBasis}.</p>
          </div>
        </div>

        <div className="toolkit-card-focus">
          <h4 style={{ color: "#ffffff", margin: "0 0 8px" }}>Pedoman Pelaksanaan Tugas:</h4>
          <p style={{ fontSize: 13.5, color: "#cbd5e1", lineHeight: 1.6 }}>
            {tool.tupoksiText}
          </p>
        </div>

        <div className="toolkit-action-row">
          <button
            className="button button-primary"
            onClick={() => showToast(`Instrumen ${tool.toolTitle} siap dijalankan!`)}
            type="button"
          >
            <Printer style={{ width: 15, height: 15 }} />
            <span>Cetak Lembar Kerja &amp; Instrumen</span>
          </button>
          <button
            className="button button-outline"
            onClick={() => copyToClipboard(tool.tupoksiText, "generic-tupoksi")}
            type="button"
          >
            <Copy style={{ width: 15, height: 15 }} />
            <span>{copiedKey === "generic-tupoksi" ? "Tersalin!" : "Salin Uraian Tugas"}</span>
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="toolkit-modal-backdrop" role="dialog" aria-modal="true">
      <div className="toolkit-modal-container page-slide-up-fade">
        {/* MODAL HEADER */}
        <div className="toolkit-modal-header">
          <div className="toolkit-modal-header-left">
            <div className="toolkit-modal-icon">
              <Sparkles style={{ width: 20, height: 20, color: "#38bdf8" }} />
            </div>
            <div>
              <div className="toolkit-modal-tags">
                <span className="toolkit-modal-tag-coord">{tool.coordinatorTitle}</span>
                <span className="toolkit-modal-tag-badge">{tool.toolBadge}</span>
              </div>
              <h2 className="toolkit-modal-title">{tool.toolTitle}</h2>
              <span className="toolkit-modal-sub">
                Penanggung Jawab: <strong>{tool.coordinatorName}</strong>
              </span>
            </div>
          </div>
          <button
            aria-label="Tutup menu aktif"
            className="toolkit-close-btn"
            onClick={onClose}
            type="button"
          >
            <X style={{ width: 18, height: 18 }} />
          </button>
        </div>

        {/* MODAL BODY */}
        <div className="toolkit-modal-body">
          {renderToolBody()}
        </div>

        {/* MODAL FOOTER */}
        <div className="toolkit-modal-footer">
          <div className="toolkit-footer-reg-pill">
            <ShieldCheck style={{ width: 14, height: 14, color: "#38bdf8" }} />
            <span>Dasar Aturan: {tool.regulationBasis}</span>
          </div>
          <button className="button button-secondary" onClick={onClose} type="button">
            Tutup Jendela
          </button>
        </div>

        {/* TOAST NOTIFICATION */}
        {toastMessage && (
          <div className="toolkit-toast-popup page-slide-up-fade">
            <CheckCircle2 style={{ width: 16, height: 16, color: "#34d399" }} />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>
    </div>
  );
}
