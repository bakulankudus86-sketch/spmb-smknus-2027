"use client";

import { useState } from "react";
import {
  Activity,
  CheckCircle2,
  Clock,
  Cpu,
  Database,
  ExternalLink,
  FileCheck,
  MessageSquare,
  QrCode,
  Shield,
  Sparkles,
  Zap,
} from "lucide-react";

type MockTab = "wa" | "qr" | "kuota";

export function HeroShowcase({
  schoolName = "SMK Kristen Nusantara Kudus",
}: {
  schoolName?: string;
}) {
  const [activeTab, setActiveTab] = useState<MockTab>("wa");
  const [selectedJurusan, setSelectedJurusan] = useState<"DPIB" | "TITL" | "TP">("DPIB");

  const jurusanNames = {
    DPIB: "Desain Pemodelan & Informasi Bangunan",
    TITL: "Teknik Instalasi Tenaga Listrik",
    TP: "Teknik Pemesinan",
  };

  return (
    <div className="showcase-window-container">
      {/* Glow aura behind the window frame */}
      <div className="showcase-glow-aura" aria-hidden="true" />

      {/* Main macOS-style Mockup Window */}
      <div className="showcase-window-frame">
        {/* Window Titlebar */}
        <div className="showcase-window-header">
          <div className="showcase-window-dots" aria-hidden="true">
            <span className="window-dot dot-red" />
            <span className="window-dot dot-yellow" />
            <span className="window-dot dot-green" />
          </div>

          {/* Interactive view tabs */}
          <div className="showcase-tabs-nav">
            <button
              className={`showcase-tab-btn ${activeTab === "wa" ? "active" : ""}`}
              onClick={() => setActiveTab("wa")}
              type="button"
            >
              <MessageSquare style={{ width: 12, height: 12 }} />
              <span>Simulasi WhatsApp</span>
            </button>
            <button
              className={`showcase-tab-btn ${activeTab === "qr" ? "active" : ""}`}
              onClick={() => setActiveTab("qr")}
              type="button"
            >
              <QrCode style={{ width: 12, height: 12 }} />
              <span>QR Kiosk</span>
            </button>
            <button
              className={`showcase-tab-btn ${activeTab === "kuota" ? "active" : ""}`}
              onClick={() => setActiveTab("kuota")}
              type="button"
            >
              <Activity style={{ width: 12, height: 12 }} />
              <span>Live Kuota</span>
            </button>
          </div>

          {/* Right Status Badge */}
          <div className="showcase-header-badge">
            <Zap className="badge-zap-icon" style={{ width: 12, height: 12 }} />
            <span>LATENSI &lt; 40ms</span>
          </div>
        </div>

        {/* Window Body Content */}
        <div className="showcase-window-body">
          {/* ==============================================================
              TAB 1: WHATSAPP GATEWAY SIMULATION (EXACTLY MATCHING USER IMAGE)
              ============================================================== */}
          {activeTab === "wa" && (
            <div className="showcase-wa-layout fade-in-scale">
              {/* WhatsApp Gateway Header */}
              <div className="showcase-wa-header">
                <div className="showcase-wa-avatar">
                  <MessageSquare style={{ width: 16, height: 16 }} />
                </div>
                <div className="showcase-wa-info">
                  <div className="showcase-wa-title">
                    <span>Fonnte WA Gateway Official</span>
                    <span className="showcase-wa-verified-badge" title="Terverifikasi Resmi">✓</span>
                  </div>
                  <div className="showcase-wa-subtitle">Terkirim Otomatis • Baru Saja</div>
                </div>
                <div className="showcase-wa-delivery-pill">
                  <span className="delivery-dot" /> Live
                </div>
              </div>

              {/* Jurusan Filter / Selector */}
              <div className="showcase-jurusan-selector">
                <span className="jurusan-selector-label">Pilih Simulasi Jurusan:</span>
                <div className="jurusan-pills">
                  {(["DPIB", "TITL", "TP"] as const).map((jur) => (
                    <button
                      className={`jurusan-pill-btn ${selectedJurusan === jur ? "active" : ""}`}
                      key={jur}
                      onClick={() => setSelectedJurusan(jur)}
                      type="button"
                    >
                      {jur}
                    </button>
                  ))}
                </div>
              </div>

              {/* WhatsApp Message Bubble */}
              <div className="showcase-wa-message-card">
                <p className="wa-salutation">
                  Yth. Bapak/Ibu Wali dari <strong>ABDUL LUQMAN (Calon Siswa 2027/2028)</strong>,
                </p>

                <p className="wa-body-text">
                  Diberitahukan bahwa calon siswa tersebut telah terdaftar dan <strong>TERVERIFIKASI SISTEM</strong> di {schoolName} pada:
                </p>

                <div className="wa-metadata-list">
                  <div className="wa-meta-row">
                    <span className="wa-meta-icon">📅</span>
                    <span className="wa-meta-label">Tanggal:</span>
                    <span className="wa-meta-val">28/10/2026</span>
                  </div>
                  <div className="wa-meta-row">
                    <span className="wa-meta-icon">⏰</span>
                    <span className="wa-meta-label">Waktu:</span>
                    <span className="wa-meta-val font-mono">13:58:36 WIB</span>
                  </div>
                  <div className="wa-meta-row">
                    <span className="wa-meta-icon">🎓</span>
                    <span className="wa-meta-label">Pilihan Jurusan:</span>
                    <span className="wa-meta-val highlight">{selectedJurusan} - {jurusanNames[selectedJurusan]}</span>
                  </div>
                  <div className="wa-meta-row">
                    <span className="wa-meta-icon">📌</span>
                    <span className="wa-meta-label">Status:</span>
                    <span className="wa-meta-val status-badge success">
                      Terverifikasi Valid (&lt; 1 Detik - QR Cloud SPMB)
                    </span>
                  </div>
                </div>

                <div className="wa-message-footer">
                  <span className="wa-footer-note">Pesan resmi otomatis sistem SPMB Nusantara. Simpan nomor ini.</span>
                  <span className="wa-timestamp">13:58 ✓✓</span>
                </div>
              </div>
            </div>
          )}

          {/* ==============================================================
              TAB 2: DIGITAL QR KIOSK SCANNER CARD
              ============================================================== */}
          {activeTab === "qr" && (
            <div className="showcase-qr-layout fade-in-scale">
              <div className="showcase-qr-card">
                <div className="showcase-qr-visual">
                  <div className="qr-box">
                    <QrCode style={{ width: 92, height: 92 }} />
                    <div className="qr-scan-line" />
                  </div>
                  <span className="qr-code-id">SMNUS-2027-0842</span>
                </div>

                <div className="showcase-qr-details">
                  <div className="qr-badge">KARTU PESERTA SPMB DIGITAL 2027</div>
                  <h4 className="qr-student-name">ABDUL LUQMAN</h4>
                  <div className="qr-student-nisn">NISN: 0098421045 • Asal SMP: Kudus</div>
                  <div className="qr-tags">
                    <span className="qr-tag-item">Konsentrasi: {selectedJurusan}</span>
                    <span className="qr-tag-item status">Berkas ACC</span>
                  </div>
                  <p className="qr-instruction">
                    Tunjukkan QR Code ini ke gerbang/kiosk seleksi saat verifikasi fisik. Pemindaian instan &lt; 1 detik otomatis sinkron ke server.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ==============================================================
              TAB 3: LIVE KUOTA 3 JURUSAN
              ============================================================== */}
          {activeTab === "kuota" && (
            <div className="showcase-kuota-layout fade-in-scale">
              <div className="kuota-header-row">
                <span className="kuota-title">Monitoring Daya Tampung &amp; Kuota SPMB</span>
                <span className="kuota-live-badge"><span className="pulse-dot" /> Real-Time Sync</span>
              </div>

              <div className="kuota-cards-list">
                <div className="kuota-row-item">
                  <div className="kuota-info-header">
                    <div>
                      <strong>DPIB</strong> - Desain Pemodelan &amp; Informasi Bangunan
                    </div>
                    <span className="kuota-count">72 / 72 Kuota Tersedia</span>
                  </div>
                  <div className="kuota-progress-bar">
                    <div className="kuota-progress-fill dpib" style={{ width: "35%" }} />
                  </div>
                </div>

                <div className="kuota-row-item">
                  <div className="kuota-info-header">
                    <div>
                      <strong>TITL</strong> - Teknik Instalasi Tenaga Listrik
                    </div>
                    <span className="kuota-count">72 / 72 Kuota Tersedia</span>
                  </div>
                  <div className="kuota-progress-bar">
                    <div className="kuota-progress-fill titl" style={{ width: "42%" }} />
                  </div>
                </div>

                <div className="kuota-row-item">
                  <div className="kuota-info-header">
                    <div>
                      <strong>TP</strong> - Teknik Pemesinan
                    </div>
                    <span className="kuota-count">72 / 72 Kuota Tersedia</span>
                  </div>
                  <div className="kuota-progress-bar">
                    <div className="kuota-progress-fill tp" style={{ width: "28%" }} />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Window Footer Status Strip (Exactly matches the footer in user image) */}
        <div className="showcase-window-footer">
          <div className="showcase-footer-left">
            <Shield className="footer-shield-icon" style={{ width: 14, height: 14 }} />
            <span>Sinkronisasi Otomatis PostgreSQL &amp; Cloud Database 2027</span>
          </div>
          <div className="showcase-footer-right">
            <span className="status-indicator-dot" />
            <span className="status-indicator-text">Aktif</span>
          </div>
        </div>
      </div>
    </div>
  );
}
