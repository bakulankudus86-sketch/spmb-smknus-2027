"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpDown,
  Building,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  Edit3,
  ExternalLink,
  Eye,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  Filter,
  GraduationCap,
  LayoutGrid,
  MapPin,
  Megaphone,
  MessageCircle,
  Phone,
  Presentation,
  Printer,
  RefreshCw,
  Search,
  Share2,
  ShieldCheck,
  Sparkles,
  TableProperties,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import {
  DAFTAR_13_PETUGAS,
  DATA_AWAL_26_SEKOLAH,
  exportToCsv,
  META_SOSIALISASI,
  SekolahPublikasiItem,
  TIM_PRA_SOSIALISASI,
} from "@/lib/sosialisasi-data";
import { SpmbPresentationViewer } from "./spmb-presentation-viewer";
import { CustomSelect } from "@/components/custom-select";

type TabMode = "publikasi" | "presentasi" | "tim-pra" | "petugas" | "sk-resmi";
type ViewMode = "cards" | "table";

export function SosialisasiClient() {
  const [activeTab, setActiveTab] = useState<TabMode>("publikasi");
  const [viewMode, setViewMode] = useState<ViewMode>("cards");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterTim, setFilterTim] = useState<number | "all">("all");
  const [filterKecamatan, setFilterKecamatan] = useState<string | "all">("all");
  const [filterStatus, setFilterStatus] = useState<string | "all">("all");

  // Local storage state for editable school schedules
  const [sekolahList, setSekolahList] = useState<SekolahPublikasiItem[]>(DATA_AWAL_26_SEKOLAH);
  const [editingItem, setEditingItem] = useState<SekolahPublikasiItem | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Load saved modifications from Cloudflare D1 (with localStorage fallback)
  useEffect(() => {
    let cancelled = false;
    async function loadFromDb() {
      try {
        const res = await fetch("/api/sosialisasi", { cache: "no-store" });
        if (res.ok) {
          const data = (await res.json()) as { schools?: SekolahPublikasiItem[] };
          if (!cancelled && Array.isArray(data.schools) && data.schools.length > 0) {
            setSekolahList(data.schools);
            return;
          }
        }
      } catch {
        // Fallback to localStorage below
      }
      try {
        const saved = localStorage.getItem("nusa_spmb_sosialisasi_2027");
        if (!cancelled && saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setSekolahList(parsed);
          }
        }
      } catch {
        // Ignore parse error
      }
    }
    void loadFromDb();
    return () => {
      cancelled = true;
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    const currentItem = editingItem;
    const updated = sekolahList.map((item) =>
      item.no === currentItem.no ? currentItem : item
    );
    setSekolahList(updated);
    try {
      localStorage.setItem("nusa_spmb_sosialisasi_2027", JSON.stringify(updated));
    } catch {
      // Ignore
    }
    setEditingItem(null);

    try {
      const res = await fetch("/api/sosialisasi", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(currentItem),
      });
      if (res.ok) {
        showToast(`Data jadwal ${currentItem.namaSekolah} tersimpan di Cloudflare D1!`);
        return;
      }
    } catch {
      // Ignore network error, local state already updated
    }
    showToast(`Data jadwal ${currentItem.namaSekolah} diperbarui di perangkat (login admin untuk simpan ke D1).`);
  };

  const handleResetData = () => {
    if (confirm("Kembalikan data ke jadwal default awal?")) {
      setSekolahList(DATA_AWAL_26_SEKOLAH);
      try {
        localStorage.removeItem("nusa_spmb_sosialisasi_2027");
      } catch {
        // Ignore
      }
      showToast("Data jadwal dikembalikan ke pengaturan awal.");
    }
  };

  const handleExportCsv = () => {
    const csvContent = exportToCsv(sekolahList);
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `JADWAL_PUBLIKASI_SOSIALISASI_SPMB_SMK_NUSANTARA_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("File CSV berhasil diunduh!");
  };

  const handlePrint = () => {
    window.print();
  };

  // Distinct subdistricts for filter
  const allKecamatan = useMemo(() => {
    const setKec = new Set<string>();
    for (const item of DATA_AWAL_26_SEKOLAH) {
      setKec.add(item.kecamatan);
    }
    return Array.from(setKec).sort();
  }, []);

  // Filtered list
  const filteredSekolah = useMemo(() => {
    return sekolahList.filter((item) => {
      const matchSearch =
        searchQuery.trim() === "" ||
        item.namaSekolah.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.kecamatan.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.contactPerson.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tempat.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.petugasPendamping &&
          item.petugasPendamping.some((p) => p.toLowerCase().includes(searchQuery.toLowerCase())));

      const matchTim = filterTim === "all" || item.timPraId === filterTim;
      const matchKec = filterKecamatan === "all" || item.kecamatan === filterKecamatan;
      const matchStat = filterStatus === "all" || item.status === filterStatus;

      return matchSearch && matchTim && matchKec && matchStat;
    });
  }, [sekolahList, searchQuery, filterTim, filterKecamatan, filterStatus]);

  // Statistics calculation
  const stats = useMemo(() => {
    const total = sekolahList.length;
    const terkonfirmasi = sekolahList.filter((s) => s.status === "Terkonfirmasi").length;
    const siap = sekolahList.filter((s) => s.status === "Siap Berangkat").length;
    const terjadwal = sekolahList.filter((s) => s.status === "Terjadwal").length;
    return { total, terkonfirmasi, siap, terjadwal };
  }, [sekolahList]);

  return (
    <div className="sosialisasi-hub shell">
      {/* TOAST NOTIFICATION */}
      {toastMsg && (
        <div className="hub-toast" role="status" aria-live="polite">
          <CheckCircle2 className="toast-icon" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* HEADER SECTION */}
      <section className="hub-hero">
        <div className="hub-hero-badge">
          <Sparkles className="badge-sparkle-icon" />
          <span>SPMB TAHUN PELAJARAN 2027/2028</span>
        </div>
        <h1 className="hub-hero-title">
          Pusat Sosialisasi & Publikasi SMP
        </h1>
        <p className="hub-hero-description">
          Portal terintegrasi pembagian <strong>5 Tim Pra-Sosialisasi</strong>, rencana jadwal publikasi{" "}
          <strong>26 SMP/MTs mitra</strong> se-Kabupaten Kudus & Demak, serta penugasan resmi{" "}
          <strong>13 Petugas Sosialisasi</strong> SMK Kristen Nusantara Kudus.
        </p>

        {/* QUICK STATS CARDS */}
        <div className="hub-stats-grid">
          <div className="hub-stat-card">
            <div className="stat-icon-wrapper cyan">
              <Building className="stat-icon" />
            </div>
            <div className="stat-content">
              <span className="stat-number">{stats.total}</span>
              <span className="stat-label">SMP/MTs Sasaran Mitra</span>
            </div>
          </div>

          <div className="hub-stat-card">
            <div className="stat-icon-wrapper purple">
              <Users className="stat-icon" />
            </div>
            <div className="stat-content">
              <span className="stat-number">{META_SOSIALISASI.totalTimPra} Tim</span>
              <span className="stat-label">Tim Pra-Sosialisasi Zonasi</span>
            </div>
          </div>

          <div className="hub-stat-card">
            <div className="stat-icon-wrapper amber">
              <GraduationCap className="stat-icon" />
            </div>
            <div className="stat-content">
              <span className="stat-number">{META_SOSIALISASI.totalPetugasSosialisasi} Guru</span>
              <span className="stat-label">Narasumber & Fasilitator</span>
            </div>
          </div>

          <div className="hub-stat-card">
            <div className="stat-icon-wrapper emerald">
              <CheckCircle2 className="stat-icon" />
            </div>
            <div className="stat-content">
              <span className="stat-number">{stats.terkonfirmasi + stats.siap}</span>
              <span className="stat-label">Sekolah Siap / Terkonfirmasi</span>
            </div>
          </div>
        </div>
      </section>

      {/* NAVIGATION TABS ("KEKINIAN" PILL TABS) */}
      <div className="hub-tabs-container">
        <nav className="hub-tabs" aria-label="Tab Menu Sosialisasi">
          <button
            type="button"
            className={`hub-tab-btn ${activeTab === "publikasi" ? "active" : ""}`}
            onClick={() => setActiveTab("publikasi")}
          >
            <Calendar className="tab-btn-icon" />
            <span>Rencana Jadwal Publikasi (26 SMP)</span>
            <span className="tab-counter">{sekolahList.length}</span>
          </button>

          <button
            type="button"
            className={`hub-tab-btn ${activeTab === "presentasi" ? "active" : ""}`}
            onClick={() => setActiveTab("presentasi")}
          >
            <Presentation className="tab-btn-icon" />
            <span>Slide PPT SPMB 2027/2028</span>
            <span className="tab-counter highlight">13 Slide Interaktif</span>
          </button>

          <button
            type="button"
            className={`hub-tab-btn ${activeTab === "tim-pra" ? "active" : ""}`}
            onClick={() => setActiveTab("tim-pra")}
          >
            <MapPin className="tab-btn-icon" />
            <span>5 Tim Pra-Sosialisasi</span>
            <span className="tab-counter">5 Tim</span>
          </button>

          <button
            type="button"
            className={`hub-tab-btn ${activeTab === "petugas" ? "active" : ""}`}
            onClick={() => setActiveTab("petugas")}
          >
            <Users className="tab-btn-icon" />
            <span>13 Petugas Sosialisasi</span>
            <span className="tab-counter">13 Guru</span>
          </button>

          <button
            type="button"
            className={`hub-tab-btn ${activeTab === "sk-resmi" ? "active" : ""}`}
            onClick={() => setActiveTab("sk-resmi")}
          >
            <FileCheck2 className="tab-btn-icon" />
            <span>Lembar Pengesahan & SK</span>
          </button>
        </nav>
      </div>

      {/* =========================================================================
          TAB 1: RENCANA JADWAL PUBLIKASI (26 SEKOLAH SMP/MTS)
          ========================================================================= */}
      {activeTab === "publikasi" && (
        <section className="hub-content-section" aria-labelledby="heading-jadwal-publikasi">
          {/* TOOLBAR CONTROLS: SEARCH, FILTERS, EXPORT, PRINT */}
          <div className="hub-toolbar">
            <div className="toolbar-search-box">
              <Search className="search-box-icon" />
              <input
                type="text"
                placeholder="Cari nama SMP, kecamatan, guru narahubung..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="toolbar-search-input"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="search-clear-btn"
                  aria-label="Bersihkan pencarian"
                >
                  <X style={{ width: 15, height: 15 }} />
                </button>
              )}
            </div>

            <div className="toolbar-filters">
              {/* Filter Tim (Custom Dropdown) */}
              <CustomSelect
                value={String(filterTim)}
                onChange={(val) => setFilterTim(val === "all" ? "all" : Number(val))}
                ariaLabel="Filter berdasarkan Tim"
                options={[
                  { value: "all", label: "Semua Tim Pra (1 - 5)" },
                  { value: "1", label: "Tim 1 (Bae, Jekulo, Mejobo)" },
                  { value: "2", label: "Tim 2 (Mejobo, Kota, Gebog)" },
                  { value: "3", label: "Tim 3 (Bae, Dawe)" },
                  { value: "4", label: "Tim 4 (Jati, Karanganyar)" },
                  { value: "5", label: "Tim 5 (Kota, Undaan)" },
                ]}
              />

              {/* Filter Kecamatan (Custom Dropdown) */}
              <CustomSelect
                value={filterKecamatan}
                onChange={(val) => setFilterKecamatan(val)}
                ariaLabel="Filter berdasarkan Kecamatan"
                options={[
                  { value: "all", label: "Semua Kecamatan" },
                  ...allKecamatan.map((kec) => ({
                    value: kec,
                    label: `Kecamatan ${kec}`,
                  })),
                ]}
              />

              {/* Filter Status (Custom Dropdown) */}
              <CustomSelect
                value={filterStatus}
                onChange={(val) => setFilterStatus(val)}
                ariaLabel="Filter berdasarkan Status"
                options={[
                  { value: "all", label: "Semua Status" },
                  { value: "Terkonfirmasi", label: "Terkonfirmasi", badge: "Prioritas" },
                  { value: "Siap Berangkat", label: "Siap Berangkat", badge: "Siap" },
                  { value: "Terjadwal", label: "Terjadwal" },
                  { value: "Menunggu Konfirmasi", label: "Menunggu Konfirmasi" },
                ]}
              />

              {/* View Switcher */}
              <div className="toolbar-view-toggle">
                <button
                  type="button"
                  className={`view-toggle-btn ${viewMode === "cards" ? "active" : ""}`}
                  onClick={() => setViewMode("cards")}
                  title="Tampilan Kartu Modern"
                >
                  <LayoutGrid style={{ width: 16, height: 16 }} />
                </button>
                <button
                  type="button"
                  className={`view-toggle-btn ${viewMode === "table" ? "active" : ""}`}
                  onClick={() => setViewMode("table")}
                  title="Tampilan Tabel Lengkap"
                >
                  <TableProperties style={{ width: 16, height: 16 }} />
                </button>
              </div>

              {/* Action Buttons: Export & Print */}
              <button
                type="button"
                onClick={handleExportCsv}
                className="toolbar-action-btn"
                title="Unduh format spreadsheet CSV"
              >
                <Download style={{ width: 15, height: 15 }} />
                <span className="hidden sm:inline">Ekspor CSV</span>
              </button>

              <button
                type="button"
                onClick={handlePrint}
                className="toolbar-action-btn primary"
                title="Cetak Jadwal Resmi (Print / PDF)"
              >
                <Printer style={{ width: 15, height: 15 }} />
                <span className="hidden sm:inline">Cetak Jadwal</span>
              </button>
            </div>
          </div>

          {/* ACTIVE FILTER SUMMARY */}
          <div className="filter-summary-row">
            <span>
              Menampilkan <strong>{filteredSekolah.length}</strong> dari {sekolahList.length} sekolah mitra sasaran
            </span>
            {(searchQuery || filterTim !== "all" || filterKecamatan !== "all" || filterStatus !== "all") && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setFilterTim("all");
                  setFilterKecamatan("all");
                  setFilterStatus("all");
                }}
                className="reset-filter-link"
              >
                Reset Semua Filter
              </button>
            )}
          </div>

          {/* VIEW MODE 1: MODERN CARDS GRID */}
          {viewMode === "cards" ? (
            <div className="hub-cards-grid">
              {filteredSekolah.map((item) => (
                <article key={item.no} className="school-card">
                  <div className="school-card-header">
                    <div className="school-number-badge">#{item.no}</div>
                    <div className="school-header-info">
                      <h3 className="school-card-title">{item.namaSekolah}</h3>
                      <div className="school-tag-row">
                        <span className="zone-pill">Kec. {item.kecamatan}</span>
                        <span className="tim-pra-pill">Tim {item.timPraId}</span>
                        <span className={`status-pill status-${item.status.toLowerCase().replace(/\s+/g, "-")}`}>
                          {item.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="school-card-body">
                    <div className="schedule-meta-item">
                      <Calendar className="meta-icon" />
                      <div>
                        <span className="meta-label">Hari & Tanggal</span>
                        <span className="meta-value">{item.hariTanggal}</span>
                      </div>
                    </div>

                    <div className="schedule-meta-item">
                      <Clock className="meta-icon" />
                      <div>
                        <span className="meta-label">Waktu</span>
                        <span className="meta-value">{item.jam}</span>
                      </div>
                    </div>

                    <div className="schedule-meta-item">
                      <Building className="meta-icon" />
                      <div>
                        <span className="meta-label">Tempat & Audiens</span>
                        <span className="meta-value">
                          {item.tempat} • <strong>{item.jumlahKelas}</strong>
                        </span>
                      </div>
                    </div>

                    <div className="schedule-contact-box">
                      <div className="contact-box-header">
                        <span className="contact-box-label">Narahubung Sekolah (CP):</span>
                        {item.contactPerson.jabatan && (
                          <span className="contact-role-badge">{item.contactPerson.jabatan}</span>
                        )}
                      </div>
                      <div className="contact-person-name">{item.contactPerson.nama}</div>
                      <div className="contact-phone-row">
                        <span className="contact-phone-number">
                          <Phone style={{ width: 13, height: 13 }} />
                          {item.contactPerson.noHp}
                        </span>
                        <a
                          href={`https://wa.me/62${item.contactPerson.noHp.replace(/^0/, "")}?text=${encodeURIComponent(
                            `Halo Bapak/Ibu ${item.contactPerson.nama}, salam dari Panitia SPMB SMK Kristen Nusantara Kudus terkait rencana sosialisasi di ${item.namaSekolah}.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="quick-wa-btn"
                          title="Hubungi langsung via WhatsApp"
                        >
                          <MessageCircle style={{ width: 13, height: 13 }} />
                          <span>Chat WA</span>
                        </a>
                      </div>
                    </div>

                    {item.petugasPendamping && item.petugasPendamping.length > 0 && (
                      <div className="assigned-officers-row">
                        <span className="assigned-label">Petugas Lapangan:</span>
                        <div className="officers-pill-list">
                          {item.petugasPendamping.map((p, idx) => (
                            <span key={idx} className="officer-name-pill">
                              {p}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {item.catatan && (
                      <div className="school-note-box">
                        <strong>Catatan:</strong> {item.catatan}
                      </div>
                    )}
                  </div>

                  <div className="school-card-footer">
                    <button
                      type="button"
                      onClick={() => setEditingItem({ ...item })}
                      className="edit-schedule-btn"
                    >
                      <Edit3 style={{ width: 14, height: 14 }} />
                      <span>Edit / Perbarui Data</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            /* VIEW MODE 2: TABLE VIEW */
            <div className="hub-table-wrapper">
              <table className="hub-data-table">
                <thead>
                  <tr>
                    <th style={{ width: 48, textAlign: "center" }}>No</th>
                    <th>Nama Sekolah</th>
                    <th>Kecamatan</th>
                    <th>Tim Pra</th>
                    <th>Hari / Tanggal</th>
                    <th>Jam</th>
                    <th>Jml Kelas</th>
                    <th>Tempat (Aula/Kelas)</th>
                    <th>Narahubung (CP)</th>
                    <th>Status</th>
                    <th style={{ width: 80, textAlign: "center" }}>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSekolah.map((item) => (
                    <tr key={item.no}>
                      <td style={{ textAlign: "center", fontWeight: 700 }}>{item.no}</td>
                      <td>
                        <div className="table-school-cell">
                          <span className="table-school-name">{item.namaSekolah}</span>
                          {item.petugasPendamping && (
                            <span className="table-officer-hint">
                              Petugas: {item.petugasPendamping.join(", ")}
                            </span>
                          )}
                        </div>
                      </td>
                      <td>
                        <span className="zone-pill-sm">{item.kecamatan}</span>
                      </td>
                      <td>
                        <span className="tim-pill-sm">Tim {item.timPraId}</span>
                      </td>
                      <td>{item.hariTanggal}</td>
                      <td>{item.jam}</td>
                      <td>{item.jumlahKelas}</td>
                      <td>{item.tempat}</td>
                      <td>
                        <div className="table-cp-cell">
                          <span className="table-cp-name">{item.contactPerson.nama}</span>
                          <a
                            href={`https://wa.me/62${item.contactPerson.noHp.replace(/^0/, "")}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="table-wa-link"
                          >
                            <MessageCircle style={{ width: 12, height: 12 }} />
                            <span>{item.contactPerson.noHp}</span>
                          </a>
                        </div>
                      </td>
                      <td>
                        <span className={`status-pill status-${item.status.toLowerCase().replace(/\s+/g, "-")}`}>
                          {item.status}
                        </span>
                      </td>
                      <td style={{ textAlign: "center" }}>
                        <button
                          type="button"
                          onClick={() => setEditingItem({ ...item })}
                          className="table-edit-btn"
                          title="Edit jadwal"
                        >
                          <Edit3 style={{ width: 14, height: 14 }} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* BOTTOM QUICK ACTIONS & RESET */}
          <div className="hub-bottom-bar">
            <div className="bottom-bar-left">
              <span className="data-meta-note">
                * Data jadwal ini tersimpan secara live di browser Anda. Anda dapat mengubah tanggal, jam, dan narahubung kapan saja.
              </span>
            </div>
            <div className="bottom-bar-right">
              <button type="button" onClick={handleResetData} className="reset-data-btn">
                <RefreshCw style={{ width: 13, height: 13 }} />
                <span>Reset ke Jadwal Awal</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          TAB 2: SLIDE PRESENTASI INTERAKTIF SPMB 2027/2028 (ROADSHOW SMP/MTS)
          ========================================================================= */}
      {activeTab === "presentasi" && (
        <section className="hub-content-section" aria-labelledby="heading-slide-presentasi">
          <div className="section-intro-card">
            <div className="intro-badge">
              <Sparkles className="intro-badge-icon" />
              <span>MEDIA ROADSHOW &amp; EDUKASI SISWA SMP/MTS</span>
            </div>
            <h2 id="heading-slide-presentasi" className="section-intro-title">
              Slide Presentasi SPMB SMK Kristen Nusantara Kudus TP 2027/2028
            </h2>
            <p className="section-intro-text">
              Media presentasi interaktif berformat 16:9 yang dirancang khusus untuk memikat hati siswa SMP/MTs sasaran. Dilengkapi panduan bicara narasumber/guru (speaker notes), visual kejuruan modern (DPIB, TITL, TP), bukti toleransi beragama yang harmonis, beasiswa resmi, dan tombol putar layar penuh (Full Screen).
            </p>
          </div>

          <SpmbPresentationViewer />
        </section>
      )}

      {/* =========================================================================
          TAB 3: PEMBAGIAN 5 TIM PRA SOSIALISASI (ZONASI WILAYAH KUDUS)
          ========================================================================= */}
      {activeTab === "tim-pra" && (
        <section className="hub-content-section" aria-labelledby="heading-tim-pra">
          <div className="section-intro-card">
            <div className="intro-badge">
              <ShieldCheck className="intro-badge-icon" />
              <span>SK KEPALA SEKOLAH TANGGAL 03 NOVEMBER 2026</span>
            </div>
            <h2 id="heading-tim-pra" className="section-intro-title">
              Daftar Petugas Pra-Sosialisasi di SMP Negeri/Swasta Kab. Kudus
            </h2>
            <p className="section-intro-text">
              Pembagian 5 Gugus Tugas Wilayah SMK Kristen Nusantara Kudus Tahun Pelajaran 2027/2028 untuk menjalin komunikasi awal, penyerahan surat izin roadshow, dan pemetaan potensi calon murid baru.
            </p>
          </div>

          <div className="teams-pra-container">
            {TIM_PRA_SOSIALISASI.map((tim) => (
              <div key={tim.timId} className="team-pra-card">
                <div className="team-pra-header">
                  <div className="team-badge-circle">{tim.timId}</div>
                  <div className="team-title-wrap">
                    <h3 className="team-pra-title">{tim.timName}</h3>
                    <span className="team-zone-subtitle">
                      <MapPin style={{ width: 14, height: 14, display: "inline", marginRight: 4 }} />
                      {tim.zone}
                    </span>
                  </div>
                </div>

                <div className="team-pra-body">
                  {/* Petugas Tim */}
                  <div className="team-officers-block">
                    <h4 className="block-subheading">
                      <Users style={{ width: 15, height: 15 }} />
                      <span>Petugas Penanggung Jawab Tim:</span>
                    </h4>
                    <div className="officers-list">
                      {tim.petugas.map((pet) => (
                        <div key={pet.no} className="officer-item-row">
                          <div className="officer-number">{pet.no}</div>
                          <div className="officer-detail">
                            <span className="officer-name">{pet.name}</span>
                            <span className="officer-role">{pet.role}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Target Sekolah Tim */}
                  <div className="team-schools-block">
                    <h4 className="block-subheading">
                      <Building style={{ width: 15, height: 15 }} />
                      <span>Daftar Sekolah Sasaran ({tim.targetSekolah.length} Sekolah):</span>
                    </h4>
                    <div className="team-schools-list">
                      {tim.targetSekolah.map((sch) => (
                        <div key={sch.noUrut} className="target-school-item">
                          <span className="target-school-number">#{sch.noUrut}</span>
                          <div className="target-school-info">
                            <span className="target-school-name">{sch.nama}</span>
                            <span className="target-school-addr">
                              {sch.alamatSingkat || `Kecamatan ${sch.kecamatan}, Kudus`}
                            </span>
                          </div>
                          <span className="target-school-badge">Kec. {sch.kecamatan}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* =========================================================================
          TAB 3: 13 PETUGAS RESMI SOSIALISASI & BIDANG KEAHLIAN
          ========================================================================= */}
      {activeTab === "petugas" && (
        <section className="hub-content-section" aria-labelledby="heading-13-petugas">
          <div className="section-intro-card">
            <div className="intro-badge">
              <GraduationCap className="intro-badge-icon" />
              <span>TIM FASILITATOR & PEMATERI VOKASI</span>
            </div>
            <h2 id="heading-13-petugas" className="section-intro-title">
              Jadwal & Petugas Pelaksanaan Sosialisasi Siswa SMP
            </h2>
            <p className="section-intro-text">
              Daftar 13 guru dan instruktur kompetensi keahlian yang bertugas memberikan presentasi kurikulum industri, pengenalan bengkel kerja modern, simulasi beasiswa, dan bimbingan minat bakat kejuruan.
            </p>
          </div>

          <div className="officers-grid">
            {DAFTAR_13_PETUGAS.map((petugas) => (
              <div key={petugas.no} className="official-card">
                <div className="official-card-top">
                  <div className="official-avatar-circle">
                    {petugas.no}
                  </div>
                  <div className="official-card-meta">
                    <span className="official-badge">{petugas.jabatanPanitia}</span>
                    <h3 className="official-card-name">{petugas.name}</h3>
                    <span className="official-school-role">{petugas.jabatanSekolah}</span>
                  </div>
                </div>
                <div className="official-card-divider" />
                <div className="official-expertise">
                  <span className="expertise-label">Fokus Pemaparan / Keahlian:</span>
                  <p className="expertise-text">{petugas.bidangKeahlian}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* =========================================================================
          TAB 4: LEMBAR PENGESAHAN & SK RESMI (PRINT READY)
          ========================================================================= */}
      {activeTab === "sk-resmi" && (
        <section className="hub-content-section print-document-wrapper" aria-labelledby="heading-pengesahan">
          <div className="official-document-sheet">
            {/* KOP SURAT SEKOLAH */}
            <div className="official-doc-kop">
              <div className="kop-school-badge">SMK KRISTEN NUSANTARA KUDUS</div>
              <h2 className="kop-title">PANITIA SISTEM PENERIMAAN MURID BARU (SPMB)</h2>
              <h3 className="kop-subtitle">TAHUN PELAJARAN 2027/2028</h3>
              <p className="kop-address">
                Jl. Mejobo No. 99, Kudus, Jawa Tengah • Telepon: (0291) 438xxx • Email: spmb@smknusantara-kudus.sch.id
              </p>
              <div className="kop-double-line" />
            </div>

            {/* DOKUMEN ISI */}
            <div className="doc-content-body">
              <div className="doc-heading-center">
                <h3>SURAT TUGAS & JADWAL SOSIALISASI SMP NEGERI/SWASTA SE-KABUPATEN KUDUS</h3>
                <p>Nomor: 421.5/028/SMK.KN/SPMB/2027</p>
              </div>

              <p className="doc-paragraph">
                Berdasarkan program kerja Panitia SPMB SMK Kristen Nusantara Kudus Tahun Pelajaran 2027/2028 serta koordinasi kemitraan satuan pendidikan vokasi di Kabupaten Kudus, Kepala SMK Kristen Nusantara Kudus bersama Koordinator Sosialisasi menetapkan:
              </p>

              <ol className="doc-numbered-list">
                <li>
                  Menugaskan <strong>5 Tim Pra-Sosialisasi</strong> untuk melakukan pendekatan, verifikasi kebutuhan, dan penyerahan surat izin ke <strong>26 SMP/MTs mitra</strong> di Kabupaten Kudus dan sekitarnya.
                </li>
                <li>
                  Menugaskan <strong>13 Petugas Pelaksanaan Sosialisasi</strong> (Narasumber & Guru Produktif) untuk memaparkan keunggulan 3 Program Keahlian: <em>Desain Pemodelan & Informasi Bangunan (DPIB)</em>, <em>Teknik Instalasi Tenaga Listrik (TITL)</em>, dan <em>Teknik Pemesinan (TP)</em>.
                </li>
                <li>
                  Seluruh petugas wajib mematuhi standar pelayanan prima, mengedepankan transparansi, kejujuran, serta komitmen bebas pungutan liar sesuai ketentuan Permendikdasmen No. 3 Tahun 2025.
                </li>
              </ol>

              {/* REKAPITULASI RINGKAS DOKUMEN */}
              <div className="doc-summary-table-box">
                <table className="doc-mini-table">
                  <thead>
                    <tr>
                      <th>Tim</th>
                      <th>Koordinator & Anggota</th>
                      <th>Wilayah Zonasi</th>
                      <th>Jumlah Sekolah</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TIM_PRA_SOSIALISASI.map((t) => (
                      <tr key={t.timId}>
                        <td style={{ fontWeight: 700 }}>Tim {t.timId}</td>
                        <td>{t.petugas.map((p) => p.name).join(" & ")}</td>
                        <td>{t.zone}</td>
                        <td style={{ textAlign: "center", fontWeight: 700 }}>{t.targetSekolah.length} Sekolah</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* TANDA TANGAN RESMI */}
              <div className="doc-signature-grid">
                <div className="signature-col left">
                  <p className="sig-place-date">Kudus, 03 November 2026</p>
                  <p className="sig-role">Koordinator Sosialisasi SPMB</p>
                  <div className="sig-space" />
                  <p className="sig-name">{META_SOSIALISASI.koordinator}</p>
                  <p className="sig-nip">Waka Kurikulum</p>
                </div>

                <div className="signature-col right">
                  <p className="sig-place-date">Mengetahui,</p>
                  <p className="sig-role">Kepala SMK Kristen Nusantara Kudus</p>
                  <div className="sig-space" />
                  <p className="sig-name">{META_SOSIALISASI.kepalaSekolah}</p>
                  <p className="sig-nip">Penanggung Jawab SPMB 2027/2028</p>
                </div>
              </div>
            </div>

            {/* PRINT TRIGGER BUTTON */}
            <div className="doc-print-actions">
              <button type="button" onClick={handlePrint} className="button button-primary">
                <Printer style={{ width: 16, height: 16 }} />
                <span>Cetak Lembar Pengesahan Resmi</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          MODAL EDIT DATA JADWAL SEKOLAH
          ========================================================================= */}
      {editingItem && (
        <div className="hub-modal-overlay" role="dialog" aria-modal="true">
          <div className="hub-modal-card">
            <div className="hub-modal-header">
              <div>
                <span className="modal-eyebrow">Perbarui Jadwal #{editingItem.no}</span>
                <h3 className="modal-title">{editingItem.namaSekolah}</h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="modal-close-btn"
                aria-label="Tutup form"
              >
                <X style={{ width: 18, height: 18 }} />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="hub-modal-form">
              <div className="form-group-grid">
                <div className="form-group">
                  <label htmlFor="edit-tanggal">Hari & Tanggal Pelaksanaan</label>
                  <input
                    id="edit-tanggal"
                    type="text"
                    value={editingItem.hariTanggal}
                    onChange={(e) => setEditingItem({ ...editingItem, hariTanggal: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="edit-jam">Jam / Waktu</label>
                  <input
                    id="edit-jam"
                    type="text"
                    value={editingItem.jam}
                    onChange={(e) => setEditingItem({ ...editingItem, jam: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-group-grid">
                <div className="form-group">
                  <label htmlFor="edit-tempat">Tempat (Aula / Ruang)</label>
                  <input
                    id="edit-tempat"
                    type="text"
                    value={editingItem.tempat}
                    onChange={(e) => setEditingItem({ ...editingItem, tempat: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="edit-kelas">Jumlah Kelas / Target</label>
                  <input
                    id="edit-kelas"
                    type="text"
                    value={editingItem.jumlahKelas}
                    onChange={(e) => setEditingItem({ ...editingItem, jumlahKelas: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-group-grid">
                <div className="form-group">
                  <label htmlFor="edit-cp-nama">Nama Narahubung (Guru BK/Humas)</label>
                  <input
                    id="edit-cp-nama"
                    type="text"
                    value={editingItem.contactPerson.nama}
                    onChange={(e) =>
                      setEditingItem({
                        ...editingItem,
                        contactPerson: { ...editingItem.contactPerson, nama: e.target.value },
                      })
                    }
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="edit-cp-hp">Nomor HP / WhatsApp</label>
                  <input
                    id="edit-cp-hp"
                    type="text"
                    value={editingItem.contactPerson.noHp}
                    onChange={(e) =>
                      setEditingItem({
                        ...editingItem,
                        contactPerson: { ...editingItem.contactPerson, noHp: e.target.value },
                      })
                    }
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="edit-status">Status Konfirmasi</label>
                <CustomSelect
                  id="edit-status"
                  value={editingItem.status}
                  onChange={(val) =>
                    setEditingItem({
                      ...editingItem,
                      status: val as SekolahPublikasiItem["status"],
                    })
                  }
                  ariaLabel="Status Konfirmasi"
                  options={[
                    { value: "Terkonfirmasi", label: "Terkonfirmasi" },
                    { value: "Siap Berangkat", label: "Siap Berangkat" },
                    { value: "Terjadwal", label: "Terjadwal" },
                    { value: "Menunggu Konfirmasi", label: "Menunggu Konfirmasi" },
                    { value: "Selesai", label: "Selesai" },
                  ]}
                />
              </div>

              <div className="form-group">
                <label htmlFor="edit-catatan">Catatan / Kebutuhan Khusus</label>
                <textarea
                  id="edit-catatan"
                  rows={3}
                  value={editingItem.catatan || ""}
                  onChange={(e) => setEditingItem({ ...editingItem, catatan: e.target.value })}
                  placeholder="Misal: Perlu sound system tambahan, audiens 200 siswa, dll."
                />
              </div>

              <div className="hub-modal-actions">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="button button-outline"
                >
                  Batal
                </button>
                <button type="submit" className="button button-primary">
                  <CheckCircle2 style={{ width: 16, height: 16 }} />
                  <span>Simpan Perubahan</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
