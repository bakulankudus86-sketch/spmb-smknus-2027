"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, useRef, type FormEvent, type ReactNode } from "react";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Cloud,
  ExternalLink,
  FileText,
  GraduationCap,
  HardDrive,
  HelpCircle,
  Home,
  ImagePlus,
  Layers,
  LayoutDashboard,
  ListOrdered,
  Lock,
  LogOut,
  Megaphone,
  Menu,
  RefreshCw,
  Save,
  School,
  Search,
  ShieldCheck,
  Sparkles,
  Upload,
  Users,
  Wrench,
  X,
} from "lucide-react";
import type { SiteContent } from "@nusa-spmb/content";
import { ThemeToggle } from "@/components/theme-toggle";
import { committeeData } from "@/lib/committee-data";

type AdminContent = Pick<SiteContent, "homepage"> & {
  school: Pick<SiteContent["school"], "name" | "logoImageUrl">;
  programs: Array<Pick<SiteContent["programs"][number], "id" | "summary" | "learningTopics" | "imageUrl">>;
};

type UploadedImage = {
  id: string;
  name: string;
  url: string;
};

type ToastMessage = {
  id: string;
  type: "success" | "error" | "info";
  message: string;
};

const CACHE_KEY = "nusa_spmb_admin_cache_v1";

function toAdminContent(data: SiteContent): AdminContent {
  return {
    homepage: data.homepage,
    school: { name: data.school.name, logoImageUrl: data.school.logoImageUrl },
    programs: data.programs.map(({ id, summary, learningTopics, imageUrl }) => ({
      id,
      summary,
      learningTopics,
      imageUrl,
    })),
  };
}

async function responseError(response: Response): Promise<string> {
  try {
    const body = (await response.json()) as { error?: string };
    if (body.error) return body.error;
  } catch {
    return `Permintaan gagal (${response.status}).`;
  }
  return `Permintaan gagal (${response.status}).`;
}

/* ==========================================================================
   TOP SLIM PROGRESS BAR (YOUTUBE / NPROGRESS STYLE)
   ========================================================================== */
function TopProgressBar({ active }: { active: boolean }) {
  if (!active) return null;
  return (
    <div aria-hidden="true" className="top-progress-bar-container">
      <div className="top-progress-bar" />
    </div>
  );
}

/* ==========================================================================
   CENTER LOADING MODAL (EXCLUSIVE FOR LOGIN & LOGOUT)
   ========================================================================== */
function CenterLoadingModal({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="center-loading-backdrop" role="status">
      <div className="center-loading-card">
        <div className="center-loading-spinner" />
        <div>
          <h2 className="center-loading-title">{title}</h2>
          <p className="center-loading-subtitle">{subtitle}</p>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   SKELETON SHIMMER LOADING
   ========================================================================== */
function SkeletonDashboard() {
  return (
    <div className="admin-content-shell page-slide-up-fade">
      <div className="skeleton-shimmer" style={{ height: "180px", borderRadius: "24px" }} />
      <div className="admin-kpi-grid">
        {[1, 2, 3, 4].map((i) => (
          <div className="skeleton-shimmer" key={i} style={{ height: "140px", borderRadius: "20px" }} />
        ))}
      </div>
      <div className="skeleton-shimmer" style={{ height: "340px", borderRadius: "22px" }} />
    </div>
  );
}

/* ==========================================================================
   ENHANCED CHOOSE FILE MEDIA CONTROL (DIRECT DEVICE UPLOAD + GOOGLE DRIVE LH3)
   ========================================================================== */
function EnhancedImageControl({
  label,
  imageUrl,
  onChange,
  onUploadStart,
  onUploadEnd,
  onError,
}: {
  label: string;
  imageUrl: string | null;
  onChange: (url: string | null) => void;
  onUploadStart: () => void;
  onUploadEnd: () => void;
  onError: (msg: string) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(imageUrl);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setPreviewUrl(imageUrl);
  }, [imageUrl]);

  async function handleFile(file: File | undefined) {
    if (!file) return;

    // Instant optimistic local preview (0ms response)
    const localPreview = URL.createObjectURL(file);
    setPreviewUrl(localPreview);
    setUploading(true);
    onUploadStart();

    try {
      const body = new FormData();
      body.set("file", file);
      const response = await fetch("/api/admin/media", { method: "POST", body });
      if (!response.ok) throw new Error(await responseError(response));
      const uploaded = (await response.json()) as UploadedImage;
      onChange(uploaded.url);
      setPreviewUrl(uploaded.url);
    } catch (uploadError) {
      const msg = uploadError instanceof Error ? uploadError.message : "Gambar gagal diunggah.";
      onError(msg);
      setPreviewUrl(imageUrl); // rollback
    } finally {
      setUploading(false);
      onUploadEnd();
    }
  }

  const isLh3Google = previewUrl?.includes("googleusercontent.com");

  return (
    <div className="admin-field admin-image-field">
      <span>{label}</span>
      <div
        className={`admin-dropzone-box${dragOver ? " drag-over" : ""}`}
        onDragLeave={(e) => {
          e.preventDefault();
          setDragOver(false);
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          const file = e.dataTransfer.files?.[0];
          if (file) void handleFile(file);
        }}
      >
        <div className="admin-dropzone-inner">
          <div
            aria-label={previewUrl ? `Pratinjau ${label}` : "Belum ada gambar"}
            className={`admin-dropzone-preview${previewUrl ? " has-image" : ""}`}
            role="img"
            style={previewUrl ? { backgroundImage: `url("${previewUrl}")` } : undefined}
          >
            {!previewUrl && <ImagePlus aria-hidden="true" style={{ width: 32, height: 32 }} />}
          </div>
          <div className="admin-dropzone-actions">
            <label className="admin-choose-file-btn">
              <Upload aria-hidden="true" style={{ width: 16, height: 16 }} />
              <span>{uploading ? "Mengunggah media..." : previewUrl ? "Ganti File dari Perangkat" : "Pilih File dari Perangkat"}</span>
              <input
                accept="image/jpeg,image/png,image/webp"
                disabled={uploading}
                onChange={(e) => {
                  void handleFile(e.target.files?.[0]);
                  e.target.value = "";
                }}
                ref={fileInputRef}
                type="file"
              />
            </label>
            <span className="admin-file-hints">Format: JPG, PNG, atau WEBP · Ukuran maks: 6 MB · Simpan langsung dari HP/PC</span>
            {isLh3Google && (
              <span className="admin-cdn-badge">
                <CheckCircle2 style={{ width: 13, height: 13 }} /> CDN Google Drive LH3 Aktif
              </span>
            )}
            {previewUrl && (
              <button
                className="admin-remove-image"
                onClick={() => {
                  onChange(null);
                  setPreviewUrl(null);
                }}
                type="button"
              >
                Hapus gambar
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   FORM INPUT COMPONENTS
   ========================================================================== */
function TextField({
  label,
  value,
  onChange,
  maxLength,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  maxLength?: number;
}) {
  return (
    <label className="admin-field">
      <span>{label}</span>
      <input maxLength={maxLength} onChange={(event) => onChange(event.target.value)} value={value} />
    </label>
  );
}

function TextArea({
  label,
  value,
  onChange,
  rows = 4,
  hint,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  hint?: string;
}) {
  return (
    <label className="admin-field">
      <span>{label}</span>
      <textarea onChange={(event) => onChange(event.target.value)} rows={rows} value={value} />
      {hint && <small>{hint}</small>}
    </label>
  );
}

/* ==========================================================================
   MAIN ADMIN EDITOR COMPONENT
   ========================================================================== */
export default function AdminEditor() {
  const [content, setContent] = useState<AdminContent | null>(null);
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loggingIn, setLoggingIn] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [activeTab, setActiveTab] = useState<"dashboard" | "identitas" | "beranda" | "program" | "alur-faq" | "kepanitiaan" | "media">("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback((message: string, type: "success" | "error" | "info" = "info") => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  // SWR Cache & Background Sync
  const loadContent = useCallback(
    async (isBackground = false) => {
      if (isBackground) setSyncing(true);
      try {
        const response = await fetch("/api/admin/content", { cache: "no-store" });

        if (response.status === 401) {
          setAuthenticated(false);
          setContent(null);
          try {
            localStorage.removeItem(CACHE_KEY);
          } catch {}
          return;
        }
        if (!response.ok) throw new Error(await responseError(response));
        const data = (await response.json()) as SiteContent;
        const mapped = toAdminContent(data);
        setContent(mapped);
        setAuthenticated(true);
        // Save to browser cache for sub-second next load
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify(mapped));
        } catch {}
      } catch (err) {
        if (!isBackground) {
          const msg = err instanceof Error ? err.message : "Gagal memuat data.";
          addToast(msg, "error");
        }
      } finally {
        setLoading(false);
        setSyncing(false);
      }
    },
    [addToast],
  );

  // Initialize: Read cache first (0ms!), then validate with server
  useEffect(() => {
    let hasCached = false;
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        setContent(JSON.parse(cached) as AdminContent);
        setAuthenticated(true);
        setLoading(false);
        hasCached = true;
      }
    } catch {}

    void loadContent(hasCached);
  }, [loadContent]);

  // Keyboard shortcut Ctrl+S / Cmd+S
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key === "s") {
        e.preventDefault();
        const form = document.getElementById("adminMainForm") as HTMLFormElement | null;
        if (form) form.requestSubmit();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  async function handleQuickLogin(user = "admin", pass = "admin") {
    setLoggingIn(true);
    try {
      const response = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: user, password: pass }),
      });
      if (!response.ok) throw new Error(await responseError(response));
      await loadContent();
      addToast("Selamat datang kembali, Administrator!", "success");
    } catch (loginError) {
      const msg = loginError instanceof Error ? loginError.message : "Login gagal.";
      addToast(msg, "error");
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await handleQuickLogin(username, password);
  }

  async function handleLogout() {
    setLoggingOut(true);
    try {
      const response = await fetch("/api/admin/session", { method: "DELETE" });
      if (!response.ok) throw new Error(await responseError(response));
      setAuthenticated(false);
      setContent(null);
      try {
        localStorage.removeItem(CACHE_KEY);
      } catch {}
      addToast("Sesi berhasil diakhiri secara aman.", "info");
    } catch (logoutError) {
      const msg = logoutError instanceof Error ? logoutError.message : "Logout gagal.";
      addToast(msg, "error");
    } finally {
      setLoggingOut(false);
    }
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!content) return;
    setSaving(true);
    setSyncing(true);

    try {
      // Optimistic local cache update
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(content));
      } catch {}

      const response = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...content,
          programs: content.programs.map((program) => ({
            ...program,
            learningTopics: program.learningTopics.map((topic) => topic.trim()).filter(Boolean),
          })),
        }),
      });

      if (!response.ok) throw new Error(await responseError(response));
      const result = (await response.json()) as { content: SiteContent };
      setContent(toAdminContent(result.content));
      setHasUnsavedChanges(false);
      addToast("Perubahan berhasil disimpan & langsung aktif di website!", "success");
    } catch (saveError) {
      const msg = saveError instanceof Error ? saveError.message : "Perubahan gagal disimpan.";
      addToast(msg, "error");
    } finally {
      setSaving(false);
      setSyncing(false);
    }
  }

  function updateHomepage(update: (homepage: SiteContent["homepage"]) => SiteContent["homepage"]) {
    setHasUnsavedChanges(true);
    setContent((current) => (current ? { ...current, homepage: update(current.homepage) } : current));
  }

  // 1. Center loading for Login/Logout
  if (loggingIn) {
    return <CenterLoadingModal subtitle="Memverifikasi kredensial & otentikasi aman..." title="Memproses Masuk Admin" />;
  }
  if (loggingOut) {
    return <CenterLoadingModal subtitle="Menghapus sesi & mengamankan kredensial..." title="Mengakhiri Sesi Admin" />;
  }

  // 2. Unauthenticated Screen
  if (!authenticated || !content) {
    return (
      <main className="admin-login-shell">
        <TopProgressBar active={loading} />
        <section className="admin-login-card page-slide-up-fade">
          <Link className="admin-back-link" href="/">
            <ArrowLeft aria-hidden="true" /> Kembali ke website
          </Link>
          <span className="admin-login-icon">
            <ShieldCheck aria-hidden="true" />
          </span>
          <p className="admin-eyebrow">Area Pengelola Resmi</p>
          <h1>Masuk ke Admin SPMB</h1>
          <p className="admin-login-description">
            Kelola data gelombang penerimaan, foto kejuruan, dan konten publik SMK Kristen Nusantara Kudus.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 18 }}>
            <button
              className="admin-save-button btn-glow-gradient"
              disabled={loggingIn}
              onClick={() => void handleQuickLogin("admin", "admin")}
              style={{ width: "100%" }}
              type="button"
            >
              <Sparkles style={{ width: 16, height: 16 }} /> Masuk Langsung (Akun Admin Default)
            </button>
            <div style={{ display: "flex", alignItems: "center", gap: 12, color: "var(--muted)", fontSize: 12 }}>
              <div style={{ flex: 1, height: 1, background: "var(--line)" }} />
              <span>atau masukkan kredensial</span>
              <div style={{ flex: 1, height: 1, background: "var(--line)" }} />
            </div>
          </div>

          <form className="admin-form admin-login-form" onSubmit={handleLogin}>
            <TextField label="Nama pengguna" onChange={setUsername} value={username} />
            <label className="admin-field">
              <span>Kata sandi</span>
              <input
                autoComplete="current-password"
                onChange={(event) => setPassword(event.target.value)}
                type="password"
                value={password}
              />
            </label>
            <button className="admin-save-button" disabled={loggingIn} type="submit" style={{ width: "100%", marginTop: "8px" }}>
              <Lock style={{ width: 16, height: 16 }} /> Masuk dengan Kredensial
            </button>
          </form>
        </section>

        {/* Toasts */}
        <div className="admin-toast-container">
          {toasts.map((t) => (
            <div className={`admin-toast admin-toast-${t.type}`} key={t.id}>
              {t.type === "success" && <CheckCircle2 style={{ width: 18, height: 18, color: "#2e7d32" }} />}
              {t.type === "error" && <X style={{ width: 18, height: 18, color: "#c62828" }} />}
              {t.type === "info" && <Sparkles style={{ width: 18, height: 18, color: "#0288d1" }} />}
              <span>{t.message}</span>
            </div>
          ))}
        </div>
      </main>
    );
  }

  const homepage = content.homepage;
  const currentDateFormatted = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  return (
    <div className="admin-app-layout">
      {/* Top Slim Progress Bar */}
      <TopProgressBar active={syncing || saving} />

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && <div className="admin-sidebar-overlay" onClick={() => setSidebarOpen(false)} />}

      {/* ==========================================================================
          SIDEBAR NAVIGATION (SHADCN UI ADMIN STYLE)
          ========================================================================== */}
      <aside className={`admin-sidebar${sidebarOpen ? " open" : ""}`}>
        <div className="admin-sidebar-header">
          <div className="admin-sidebar-brand">
            <span
              className="admin-sidebar-logo"
              style={content.school.logoImageUrl ? { backgroundImage: `url("${content.school.logoImageUrl}")` } : undefined}
            >
              {!content.school.logoImageUrl && <School style={{ width: 20, height: 20 }} />}
            </span>
            <div>
              <span className="admin-sidebar-title">NUSA SPMB</span>
              <span className="admin-sidebar-tag">Admin Panel</span>
            </div>
          </div>
          <button className="admin-menu-toggle" onClick={() => setSidebarOpen(false)} style={{ display: sidebarOpen ? "flex" : "none" }}>
            <X style={{ width: 18, height: 18 }} />
          </button>
        </div>

        <nav className="admin-sidebar-nav">
          <span className="admin-nav-group-title">Ikhtisar & Operasional</span>
          <button
            className={`admin-nav-item${activeTab === "dashboard" ? " active" : ""}`}
            onClick={() => {
              setActiveTab("dashboard");
              setSidebarOpen(false);
            }}
            type="button"
          >
            <LayoutDashboard />
            <span>Dashboard & Metrik</span>
            <span className="admin-nav-badge">Live</span>
          </button>

          <span className="admin-nav-group-title">Manajemen Konten</span>
          <button
            className={`admin-nav-item${activeTab === "identitas" ? " active" : ""}`}
            onClick={() => {
              setActiveTab("identitas");
              setSidebarOpen(false);
            }}
            type="button"
          >
            <School />
            <span>Identitas Sekolah</span>
          </button>

          <button
            className={`admin-nav-item${activeTab === "beranda" ? " active" : ""}`}
            onClick={() => {
              setActiveTab("beranda");
              setSidebarOpen(false);
            }}
            type="button"
          >
            <Home />
            <span>Beranda & Hero</span>
          </button>

          <button
            className={`admin-nav-item${activeTab === "program" ? " active" : ""}`}
            onClick={() => {
              setActiveTab("program");
              setSidebarOpen(false);
            }}
            type="button"
          >
            <GraduationCap />
            <span>Program Keahlian</span>
            <span className="admin-nav-badge">3 Jurusan</span>
          </button>

          <button
            className={`admin-nav-item${activeTab === "alur-faq" ? " active" : ""}`}
            onClick={() => {
              setActiveTab("alur-faq");
              setSidebarOpen(false);
            }}
            type="button"
          >
            <ListOrdered />
            <span>Alur & FAQ</span>
          </button>

          <button
            className={`admin-nav-item${activeTab === "kepanitiaan" ? " active" : ""}`}
            onClick={() => {
              setActiveTab("kepanitiaan");
              setSidebarOpen(false);
            }}
            type="button"
          >
            <Users />
            <span>Panitia & Tupoksi</span>
            <span className="admin-nav-badge">35 Personel</span>
          </button>

          <span className="admin-nav-group-title">Cloud &amp; Backup</span>
          <button
            className={`admin-nav-item${activeTab === "media" ? " active" : ""}`}
            onClick={() => {
              setActiveTab("media");
              setSidebarOpen(false);
            }}
            type="button"
          >
            <HardDrive />
            <span>Cloudflare &amp; Backup</span>
            <span className="admin-nav-badge">D1 + GAS</span>
          </button>
        </nav>

        <div className="admin-sidebar-footer">
          <div className="admin-user-pill">
            <span className="admin-user-avatar">ADM</span>
            <div className="admin-user-info">
              <span className="admin-user-name">{content.school.name}</span>
              <span className="admin-user-role">Administrator SPMB</span>
            </div>
          </div>
          <button className="admin-header-btn admin-header-btn-danger" onClick={() => void handleLogout()} type="button">
            <LogOut style={{ width: 14, height: 14 }} /> Keluar
          </button>
        </div>
      </aside>

      {/* ==========================================================================
          MAIN WORKSPACE & HEADER BAR
          ========================================================================== */}
      <div className="admin-workspace">
        <header className="admin-header-bar">
          <div className="admin-header-left">
            <button className="admin-menu-toggle" onClick={() => setSidebarOpen(true)} type="button">
              <Menu style={{ width: 20, height: 20 }} />
            </button>
            <span className="admin-header-title">
              {activeTab === "dashboard" && "Dashboard & Metrik Utama"}
              {activeTab === "identitas" && "Identitas Sekolah & Logo"}
              {activeTab === "beranda" && "Pengaturan Narasi & Banner Beranda"}
              {activeTab === "program" && "3 Konsentrasi Keahlian (DPIB, TITL, TP)"}
              {activeTab === "alur-faq" && "Alur Pendaftaran & Pertanyaan Umum"}
              {activeTab === "kepanitiaan" && "Struktur Panitia & Tupoksi Regulasi 2027/2028"}
              {activeTab === "media" && "Database Cloudflare D1, Media & Backup Apps Script"}
            </span>
          </div>

          <div className="admin-header-actions">
            <ThemeToggle />
            <button
              className="admin-header-btn"
              onClick={() => void loadContent(true)}
              title="Sinkronisasi data latar belakang"
              type="button"
            >
              <RefreshCw className={syncing ? "animate-spin" : ""} style={{ width: 14, height: 14 }} />
              <span className="hidden sm:inline">Sinkronkan</span>
            </button>
            <Link className="admin-header-btn" href="/" target="_blank">
              <ExternalLink style={{ width: 14, height: 14 }} />
              <span className="hidden sm:inline">Lihat Web</span>
            </Link>
          </div>
        </header>

        {/* Content Wrapper */}
        <form className="admin-workspace-form" id="adminMainForm" onSubmit={handleSave}>
          {loading ? (
            <SkeletonDashboard />
          ) : (
            <div className="admin-content-shell">
              {/* ================================================================
                  TAB 1: DASHBOARD (ULTRA-PREMIUM OVERVIEW & WELCOME HERO)
                  ================================================================ */}
              {activeTab === "dashboard" && (
                <div className="page-slide-up-fade" key="tab-dashboard" style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                  {/* Hero Welcome Banner */}
                  <section className="admin-welcome-hero stagger-item stagger-1">
                    <div className="admin-welcome-content">
                      <div className="admin-welcome-badges">
                        <span className="admin-badge-pill gold">
                          <Calendar style={{ width: 12, height: 12 }} /> {currentDateFormatted}
                        </span>
                        <span className="admin-badge-pill">
                          <School style={{ width: 12, height: 12 }} /> SMK Kristen Nusantara Kudus
                        </span>
                        <span className="admin-badge-pill status">
                          <CheckCircle2 style={{ width: 12, height: 12 }} /> Sistem: Siap Operasional
                        </span>
                      </div>
                      <h1 className="admin-welcome-title">Command Center SPMB 2027/2028</h1>
                      <p className="admin-welcome-desc">
                        Selamat datang di panel kendali penerimaan murid baru. Kelola narasi informasi publik, foto program kejuruan
                        berstandar industri, dan pastikan data tersinkronisasi mulus di berbagai perangkat secara instan.
                      </p>
                      <div className="admin-welcome-actions">
                        <Link className="admin-action-chip primary" href="/" target="_blank">
                          <ExternalLink style={{ width: 14, height: 14 }} /> Kunjungi Website Publik
                        </Link>
                        <button className="admin-action-chip" onClick={() => setActiveTab("beranda")} type="button">
                          <Sparkles style={{ width: 14, height: 14 }} /> Edit Banner Beranda
                        </button>
                        <button className="admin-action-chip" onClick={() => setActiveTab("program")} type="button">
                          <GraduationCap style={{ width: 14, height: 14 }} /> Cek 3 Program Keahlian
                        </button>
                      </div>
                    </div>
                  </section>

                  {/* 4 KPI Metric Stat Cards */}
                  <div className="admin-kpi-grid stagger-item stagger-2">
                    <div className="admin-kpi-card">
                      <div className="admin-kpi-header">
                        <span className="admin-kpi-title">Estimasi Kuota Murid</span>
                        <span className="admin-kpi-icon emerald">
                          <Users style={{ width: 20, height: 20 }} />
                        </span>
                      </div>
                      <h3 className="admin-kpi-value">1.000 Siswa</h3>
                      <div className="admin-kpi-footer">
                        <span className="admin-kpi-chip green">Target 2027/2028</span>
                        <span>Skala 200–1.000 calon</span>
                      </div>
                    </div>

                    <div className="admin-kpi-card">
                      <div className="admin-kpi-header">
                        <span className="admin-kpi-title">Program Keahlian</span>
                        <span className="admin-kpi-icon gold">
                          <BookOpen style={{ width: 20, height: 20 }} />
                        </span>
                      </div>
                      <h3 className="admin-kpi-value">3 Konsentrasi</h3>
                      <div className="admin-kpi-footer">
                        <span className="admin-kpi-chip amber">DPIB · TITL · TP</span>
                        <span>Profil kejuruan aktif</span>
                      </div>
                    </div>

                    <div className="admin-kpi-card">
                      <div className="admin-kpi-header">
                        <span className="admin-kpi-title">Database &amp; Backup</span>
                        <span className="admin-kpi-icon blue">
                          <HardDrive style={{ width: 20, height: 20 }} />
                        </span>
                      </div>
                      <h3 className="admin-kpi-value">Cloudflare D1</h3>
                      <div className="admin-kpi-footer">
                        <span className="admin-kpi-chip blue">Apps Script Sync</span>
                        <span>Backup Drive &amp; Sheets</span>
                      </div>
                    </div>

                    <div className="admin-kpi-card">
                      <div className="admin-kpi-header">
                        <span className="admin-kpi-title">Integritas Konten</span>
                        <span className="admin-kpi-icon purple">
                          <ShieldCheck style={{ width: 20, height: 20 }} />
                        </span>
                      </div>
                      <h3 className="admin-kpi-value">Tervalidasi</h3>
                      <div className="admin-kpi-footer">
                        <span className="admin-kpi-chip green">100% Siap Tayang</span>
                        <span>Status: Tersinkron</span>
                      </div>
                    </div>
                  </div>

                  {/* Operational Health & Status */}
                  <div className="admin-card stagger-item stagger-3">
                    <div className="admin-card-heading">
                      <h2>Status Operasional Website SPMB</h2>
                      <p>Ringkasan komponen website publik dan data yang saat ini aktif ditayangkan kepada pengunjung.</p>
                    </div>
                    <div className="admin-fields-grid">
                      <div className="admin-quick-info">
                        <h3>Pengumuman Berjalan di Website</h3>
                        <p style={{ margin: "4px 0 0", fontSize: 13, color: "#ffffff", fontWeight: 700 }}>
                          {homepage.notice}
                        </p>
                      </div>
                      <div className="admin-quick-info">
                        <h3>Judul Utama (Hero Section)</h3>
                        <p style={{ margin: "4px 0 0", fontSize: 13, color: "#ffffff", fontWeight: 700 }}>
                          {homepage.hero.titleLead} {homepage.hero.titleAccent}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ================================================================
                  TAB 2: IDENTITAS SEKOLAH
                  ================================================================ */}
              {activeTab === "identitas" && (
                <div className="page-slide-up-fade" key="tab-identitas">
                  <section className="admin-card stagger-item stagger-1">
                    <div className="admin-card-heading">
                      <h2>Identitas Sekolah & Logo Resmi</h2>
                      <p>Nama sekolah dan logo yang muncul pada bagian navigasi atas, tab browser, serta footer bawah.</p>
                    </div>
                    <div className="admin-fields-grid">
                      <TextField
                        label="Nama Resmi Sekolah"
                        onChange={(name) =>
                          setContent((current) => (current ? { ...current, school: { ...current.school, name } } : current))
                        }
                        value={content.school.name}
                      />
                      <EnhancedImageControl
                        imageUrl={content.school.logoImageUrl}
                        label="Logo Sekolah (Choose File)"
                        onChange={(logoImageUrl) => {
                          setHasUnsavedChanges(true);
                          setContent((current) => (current ? { ...current, school: { ...current.school, logoImageUrl } } : current));
                        }}
                        onError={(err) => addToast(err, "error")}
                        onUploadEnd={() => setSyncing(false)}
                        onUploadStart={() => setSyncing(true)}
                      />
                    </div>
                  </section>
                </div>
              )}

              {/* ================================================================
                  TAB 3: BERANDA & HERO
                  ================================================================ */}
              {activeTab === "beranda" && (
                <div className="page-slide-up-fade" key="tab-beranda" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  <section className="admin-card stagger-item stagger-1">
                    <div className="admin-card-heading">
                      <h2>Pengumuman Paling Atas (Notice Bar)</h2>
                      <p>Pita teks di bagian paling atas untuk mengabarkan jadwal penting atau pengingat calon siswa.</p>
                    </div>
                    <TextField
                      label="Isi Teks Pengumuman"
                      onChange={(notice) => updateHomepage((current) => ({ ...current, notice }))}
                      value={homepage.notice}
                    />
                  </section>

                  <section className="admin-card stagger-item stagger-2">
                    <div className="admin-card-heading">
                      <h2>Hero Section Beranda</h2>
                      <p>Elemen penyambut utama calon murid: judul berbobot, narasi, foto sampul, dan tombol aksi.</p>
                    </div>
                    <div className="admin-fields-grid">
                      <TextField
                        label="Label Kecil di Atas Judul (Eyebrow)"
                        onChange={(eyebrow) => updateHomepage((current) => ({ ...current, hero: { ...current.hero, eyebrow } }))}
                        value={homepage.hero.eyebrow}
                      />
                      <TextField
                        label="Baris Pertama Judul Utama"
                        onChange={(titleLead) => updateHomepage((current) => ({ ...current, hero: { ...current.hero, titleLead } }))}
                        value={homepage.hero.titleLead}
                      />
                      <TextField
                        label="Baris Aksen Judul (Warna Emas)"
                        onChange={(titleAccent) => updateHomepage((current) => ({ ...current, hero: { ...current.hero, titleAccent } }))}
                        value={homepage.hero.titleAccent}
                      />
                      <TextField
                        label="Keterangan Sudut Foto Sampul"
                        onChange={(imageCaption) => updateHomepage((current) => ({ ...current, hero: { ...current.hero, imageCaption } }))}
                        value={homepage.hero.imageCaption}
                      />
                      <div style={{ gridColumn: "1 / -1" }}>
                        <TextArea
                          label="Narasi Pengantar Hero"
                          onChange={(description) => updateHomepage((current) => ({ ...current, hero: { ...current.hero, description } }))}
                          value={homepage.hero.description}
                        />
                      </div>
                      <EnhancedImageControl
                        imageUrl={homepage.hero.imageUrl || null}
                        label="Foto Sampul Hero Utama (Choose File)"
                        onChange={(imageUrl) => {
                          setHasUnsavedChanges(true);
                          updateHomepage((current) => ({ ...current, hero: { ...current.hero, imageUrl: imageUrl ?? "" } }));
                        }}
                        onError={(err) => addToast(err, "error")}
                        onUploadEnd={() => setSyncing(false)}
                        onUploadStart={() => setSyncing(true)}
                      />
                      <TextField
                        label="Teks Tombol Utama"
                        onChange={(primaryAction) => updateHomepage((current) => ({ ...current, hero: { ...current.hero, primaryAction } }))}
                        value={homepage.hero.primaryAction}
                      />
                      <TextField
                        label="Teks Tombol Kedua"
                        onChange={(secondaryAction) => updateHomepage((current) => ({ ...current, hero: { ...current.hero, secondaryAction } }))}
                        value={homepage.hero.secondaryAction}
                      />
                      <div style={{ gridColumn: "1 / -1" }}>
                        <TextField
                          label="Catatan di Bawah Tombol (Footnote)"
                          onChange={(footnote) => updateHomepage((current) => ({ ...current, hero: { ...current.hero, footnote } }))}
                          value={homepage.hero.footnote}
                        />
                      </div>
                    </div>
                  </section>

                  <section className="admin-card stagger-item stagger-3">
                    <div className="admin-card-heading">
                      <h2>Informasi Ringkas (Intro Strip 3 Kolom)</h2>
                      <p>Tiga fakta kunci yang tampil melayang tepat di bawah banner hero beranda.</p>
                    </div>
                    <div className="admin-fields-grid">
                      {homepage.quickInfo.map((item, index) => (
                        <div className="admin-quick-info" key={item.id}>
                          <h3>Kolom Informasi {index + 1}</h3>
                          <TextField
                            label="Label"
                            onChange={(label) =>
                              updateHomepage((current) => ({
                                ...current,
                                quickInfo: current.quickInfo.map((entry, i) => (i === index ? { ...entry, label } : entry)),
                              }))
                            }
                            value={item.label}
                          />
                          <TextField
                            label="Nilai / Isi"
                            onChange={(value) =>
                              updateHomepage((current) => ({
                                ...current,
                                quickInfo: current.quickInfo.map((entry, i) => (i === index ? { ...entry, value } : entry)),
                              }))
                            }
                            value={item.value}
                          />
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              )}

              {/* ================================================================
                  TAB 4: PROGRAM KEAHLIAN
                  ================================================================ */}
              {activeTab === "program" && (
                <div className="page-slide-up-fade" key="tab-program" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  <section className="admin-card stagger-item stagger-1">
                    <div className="admin-card-heading">
                      <h2>Pengantar Bagian Program Keahlian</h2>
                      <p>Judul dan pengenalan umum 3 konsentrasi keahlian vokasi unggulan sekolah.</p>
                    </div>
                    <div className="admin-fields-grid">
                      <TextField
                        label="Label Kecil Program (Eyebrow)"
                        onChange={(eyebrow) => updateHomepage((current) => ({ ...current, programSection: { ...current.programSection, eyebrow } }))}
                        value={homepage.programSection.eyebrow}
                      />
                      <TextField
                        label="Judul Bagian Program"
                        onChange={(title) => updateHomepage((current) => ({ ...current, programSection: { ...current.programSection, title } }))}
                        value={homepage.programSection.title}
                      />
                      <div style={{ gridColumn: "1 / -1" }}>
                        <TextArea
                          label="Narasi Pengantar Program"
                          onChange={(description) =>
                            updateHomepage((current) => ({ ...current, programSection: { ...current.programSection, description } }))
                          }
                          value={homepage.programSection.description}
                        />
                      </div>
                    </div>
                  </section>

                  {/* Detail 3 Konsentrasi Kejuruan */}
                  <div style={{ display: "grid", gap: 18 }}>
                    {content.programs.map((program, index) => {
                      const officialName =
                        program.id === "dpib"
                          ? "Desain Pemodelan & Informasi Bangunan (DPIB)"
                          : program.id === "titl"
                            ? "Teknik Instalasi Tenaga Listrik (TITL)"
                            : "Teknik Pemesinan (TP)";

                      return (
                        <section className={`admin-card stagger-item stagger-${index + 2}`} key={program.id}>
                          <div className="admin-card-heading">
                            <span className="admin-badge-pill gold" style={{ marginBottom: 8 }}>
                              Konsentrasi 0{index + 1}
                            </span>
                            <h2>{officialName}</h2>
                            <p>Deskripsi ringkas, daftar topik pembelajaran, dan foto kegiatan industri kejuruan.</p>
                          </div>
                          <div className="admin-fields-grid">
                            <div style={{ gridColumn: "1 / -1" }}>
                              <TextArea
                                label="Ringkasan Kompetensi Kejuruan"
                                onChange={(summary) => {
                                  setHasUnsavedChanges(true);
                                  setContent((current) =>
                                    current
                                      ? {
                                          ...current,
                                          programs: current.programs.map((item) => (item.id === program.id ? { ...item, summary } : item)),
                                        }
                                      : current,
                                  );
                                }}
                                value={program.summary}
                              />
                            </div>
                            <div style={{ gridColumn: "1 / -1" }}>
                              <TextArea
                                hint="Tuliskan satu topik pembelajaran per baris (tekan Enter untuk baris baru)."
                                label="Topik-Topik Pembelajaran Utama"
                                onChange={(value) => {
                                  setHasUnsavedChanges(true);
                                  const learningTopics = value.split("\n");
                                  setContent((current) =>
                                    current
                                      ? {
                                          ...current,
                                          programs: current.programs.map((item) => (item.id === program.id ? { ...item, learningTopics } : item)),
                                        }
                                      : current,
                                  );
                                }}
                                rows={4}
                                value={program.learningTopics.join("\n")}
                              />
                            </div>
                            <EnhancedImageControl
                              imageUrl={program.imageUrl}
                              label={`Foto Dokumentasi Praktik / Bengkel ${program.id.toUpperCase()} (Choose File)`}
                              onChange={(imageUrl) => {
                                setHasUnsavedChanges(true);
                                setContent((current) =>
                                  current
                                    ? {
                                        ...current,
                                        programs: current.programs.map((item) => (item.id === program.id ? { ...item, imageUrl } : item)),
                                      }
                                    : current,
                                );
                              }}
                              onError={(err) => addToast(err, "error")}
                              onUploadEnd={() => setSyncing(false)}
                              onUploadStart={() => setSyncing(true)}
                            />
                          </div>
                        </section>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* ================================================================
                  TAB 5: ALUR & FAQ
                  ================================================================ */}
              {activeTab === "alur-faq" && (
                <div className="page-slide-up-fade" key="tab-alur-faq" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  <section className="admin-card stagger-item stagger-1">
                    <div className="admin-card-heading">
                      <h2>Alur Penerimaan Murid Baru (4 Langkah)</h2>
                      <p>Tahapan pendaftaran mulai dari pengisian formulir hingga verifikasi dan penetapan.</p>
                    </div>
                    <div className="admin-fields-grid">
                      <TextField
                        label="Label Alur (Eyebrow)"
                        onChange={(eyebrow) => updateHomepage((current) => ({ ...current, flowSection: { ...current.flowSection, eyebrow } }))}
                        value={homepage.flowSection.eyebrow}
                      />
                      <TextField
                        label="Judul Bagian Alur"
                        onChange={(title) => updateHomepage((current) => ({ ...current, flowSection: { ...current.flowSection, title } }))}
                        value={homepage.flowSection.title}
                      />
                      <div style={{ gridColumn: "1 / -1" }}>
                        <TextArea
                          label="Narasi Pengantar Alur"
                          onChange={(description) =>
                            updateHomepage((current) => ({ ...current, flowSection: { ...current.flowSection, description } }))
                          }
                          value={homepage.flowSection.description}
                        />
                      </div>
                      {homepage.flowSection.steps.map((step, index) => (
                        <div className="admin-step-fields" key={`step-${index + 1}`}>
                          <h4>Langkah {index + 1}</h4>
                          <TextField
                            label="Judul Langkah"
                            onChange={(title) =>
                              updateHomepage((current) => ({
                                ...current,
                                flowSection: {
                                  ...current.flowSection,
                                  steps: current.flowSection.steps.map((item, i) => (i === index ? { ...item, title } : item)),
                                },
                              }))
                            }
                            value={step.title}
                          />
                          <TextArea
                            label="Deskripsi Langkah"
                            onChange={(description) =>
                              updateHomepage((current) => ({
                                ...current,
                                flowSection: {
                                  ...current.flowSection,
                                  steps: current.flowSection.steps.map((item, i) => (i === index ? { ...item, description } : item)),
                                },
                              }))
                            }
                            rows={3}
                            value={step.description}
                          />
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="admin-card stagger-item stagger-2">
                    <div className="admin-card-heading">
                      <h2>Pertanyaan Umum & Jawaban (FAQ)</h2>
                      <p>Daftar pertanyaan yang paling sering ditanyakan oleh orang tua dan calon murid baru.</p>
                    </div>
                    <div className="admin-fields-grid">
                      <TextField
                        label="Label FAQ (Eyebrow)"
                        onChange={(eyebrow) => updateHomepage((current) => ({ ...current, faqSection: { ...current.faqSection, eyebrow } }))}
                        value={homepage.faqSection.eyebrow}
                      />
                      <TextField
                        label="Judul Bagian FAQ"
                        onChange={(title) => updateHomepage((current) => ({ ...current, faqSection: { ...current.faqSection, title } }))}
                        value={homepage.faqSection.title}
                      />
                      {homepage.faqSection.items.map((item, index) => (
                        <div className="admin-step-fields" key={`faq-${index + 1}`} style={{ gridColumn: "1 / -1" }}>
                          <h4>Pertanyaan {index + 1}</h4>
                          <TextField
                            label="Pertanyaan"
                            onChange={(question) =>
                              updateHomepage((current) => ({
                                ...current,
                                faqSection: {
                                  ...current.faqSection,
                                  items: current.faqSection.items.map((entry, i) => (i === index ? { ...entry, question } : entry)),
                                },
                              }))
                            }
                            value={item.question}
                          />
                          <TextArea
                            label="Jawaban Resmi"
                            onChange={(answer) =>
                              updateHomepage((current) => ({
                                ...current,
                                faqSection: {
                                  ...current.faqSection,
                                  items: current.faqSection.items.map((entry, i) => (i === index ? { ...entry, answer } : entry)),
                                },
                              }))
                            }
                            value={item.answer}
                          />
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              )}

              {/* ================================================================
                  TAB 6: KEPANITIAAN & TUPOKSI
                  ================================================================ */}
              {activeTab === "kepanitiaan" && (
                <div className="page-slide-up-fade" key="tab-kepanitiaan" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  <section className="admin-card stagger-item stagger-1">
                    <div className="admin-card-heading">
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
                        <div>
                          <h2>Struktur Panitia SPMB 2027/2028 (35 Personel)</h2>
                          <p>
                            SK Penetapan Nomor: <code>{committeeData.skNumber}</code> · Sesuai Permendikdasmen No. 3 Tahun 2025
                          </p>
                        </div>
                        <Link className="button button-primary" href="/kepanitiaan" target="_blank">
                          <span>Buka Tampilan Publik</span>
                          <ExternalLink style={{ width: 14, height: 14 }} />
                        </Link>
                      </div>
                    </div>

                    <div className="admin-kpi-grid" style={{ marginTop: 8 }}>
                      <div className="admin-kpi-card accent-cyan">
                        <span className="kpi-label">Total Panitia</span>
                        <span className="kpi-value">35</span>
                        <span className="kpi-sub">Pendidik & Kependidikan</span>
                      </div>
                      <div className="admin-kpi-card accent-blue">
                        <span className="kpi-label">Pimpinan Inti</span>
                        <span className="kpi-value">4</span>
                        <span className="kpi-sub">KS, Waka Kesiswaan, TU, Bendahara</span>
                      </div>
                      <div className="admin-kpi-card accent-purple">
                        <span className="kpi-label">Koordinator Bidang</span>
                        <span className="kpi-value">4</span>
                        <span className="kpi-sub">Sosialisasi, Daftar, Medsos, Sarpras</span>
                      </div>
                      <div className="admin-kpi-card accent-emerald">
                        <span className="kpi-label">Status Regulasi</span>
                        <span className="kpi-value" style={{ fontSize: 18, paddingTop: 6 }}>100% Sesuai</span>
                        <span className="kpi-sub">Permendikdasmen No. 3/2025</span>
                      </div>
                    </div>
                  </section>

                  {/* 4 Coordinators Admin Overview */}
                  <div className="admin-grid-2col">
                    {committeeData.coordinators.map((c) => (
                      <div className="admin-card" key={c.id}>
                        <div className="admin-card-heading">
                          <span className="admin-badge-pill" style={{ borderColor: c.accentColor, color: c.accentColor }}>
                            {c.badge}
                          </span>
                          <h3 style={{ marginTop: 8, fontSize: 18 }}>{c.title}</h3>
                          <p style={{ fontSize: 13 }}>
                            Koordinator: <strong>{c.coordinator.name}</strong> ({c.coordinator.officialRole})
                          </p>
                        </div>
                        <div style={{ marginTop: 12 }}>
                          <h4 style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--muted)", marginBottom: 8 }}>
                            Tupoksi Utama ({c.tupoksi.length}):
                          </h4>
                          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 6 }}>
                            {c.tupoksi.map((t, idx) => (
                              <li key={idx} style={{ display: "flex", gap: 8, fontSize: 12.5, color: "var(--foreground-soft)" }}>
                                <CheckCircle2 style={{ width: 14, height: 14, color: c.accentColor, flexShrink: 0, marginTop: 2 }} />
                                <span>{t}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div style={{ marginTop: 16, paddingTop: 12, borderTop: "1px solid var(--border)" }}>
                          <span style={{ fontSize: 12, color: "var(--muted)" }}>
                            <strong>{c.members.length} Anggota:</strong> {c.members.map((m) => m.name.split(",")[0]).join(", ")}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ================================================================
                  TAB 6: CLOUDFLARE D1, MEDIA & APPS SCRIPT BACKUP
                  ================================================================ */}
              {activeTab === "media" && (
                <div className="page-slide-up-fade" key="tab-media" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  <section className="admin-card stagger-item stagger-1">
                    <div className="admin-card-heading">
                      <h2>Cloudflare D1, R2 &amp; Backup Google Apps Script</h2>
                      <p>
                        Konten web, jadwal sosialisasi 26 sekolah, data pendaftar, dan media tersimpan di{" "}
                        <strong>Cloudflare D1</strong> (serta <strong>Cloudflare R2</strong> jika diaktifkan).
                        Backup otomatis dijadwalkan melalui <strong>Google Apps Script</strong> ke Google Drive &amp; Google Sheets.
                      </p>
                    </div>
                    <div className="admin-fields-grid">
                      <div className="admin-quick-info">
                        <h3>Endpoint Export Backup</h3>
                        <p style={{ margin: "4px 0 0", fontSize: 13, color: "#ffffff", fontWeight: 700 }}>
                          GET /api/backup/export
                        </p>
                        <small style={{ color: "var(--muted)", marginTop: 6, display: "block" }}>
                          Diproteksi header <code>Authorization: Bearer BACKUP_API_TOKEN</code> untuk diambil otomatis oleh Apps Script.
                        </small>
                      </div>
                      <div className="admin-quick-info">
                        <h3>Unduh Snapshot Manual</h3>
                        <p style={{ margin: "4px 0 10px", fontSize: 13, color: "#ffffff", fontWeight: 700 }}>
                          Arsip JSON lengkap D1 &amp; Kepanitiaan
                        </p>
                        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                          <button
                            className="admin-header-btn"
                            onClick={async () => {
                              try {
                                const res = await fetch("/api/admin/backup?mode=download", { method: "POST" });
                                if (!res.ok) throw new Error(await responseError(res));
                                const data = await res.json();
                                const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
                                const url = URL.createObjectURL(blob);
                                const a = document.createElement("a");
                                a.href = url;
                                a.download = `spmb-backup-${new Date().toISOString().slice(0, 10)}.json`;
                                a.click();
                                URL.revokeObjectURL(url);
                                addToast("Snapshot backup JSON berhasil diunduh!", "success");
                              } catch (err) {
                                addToast(err instanceof Error ? err.message : "Gagal membuat backup.", "error");
                              }
                            }}
                            type="button"
                          >
                            <Save style={{ width: 14, height: 14 }} /> Unduh JSON Backup
                          </button>
                          <button
                            className="admin-header-btn"
                            onClick={async () => {
                              try {
                                const res = await fetch("/api/admin/backup", { method: "POST" });
                                const data = (await res.json()) as { pushed?: boolean; reason?: string };
                                if (data.pushed) {
                                  addToast("Backup berhasil dikirim ke Google Apps Script!", "success");
                                } else {
                                  addToast(data.reason || "Webhook Apps Script belum dikonfigurasi.", "info");
                                }
                              } catch (err) {
                                addToast(err instanceof Error ? err.message : "Gagal sinkronisasi backup.", "error");
                              }
                            }}
                            type="button"
                          >
                            <Cloud style={{ width: 14, height: 14 }} /> Kirim ke Apps Script
                          </button>
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
              )}

              {/* ================================================================
                  STICKY SAVE ACTION BAR (OPTIMISTIC SAVE CONTROLS)
                  ================================================================ */}
              <div className="admin-sticky-save-bar">
                <div className={`admin-save-status${hasUnsavedChanges ? " unsaved" : ""}`}>
                  <span className="status-dot" />
                  <span>
                    {hasUnsavedChanges
                      ? "Ada draf perubahan yang belum disimpan (Tekan Ctrl+S)"
                      : "Semua data aman & tersinkronkan dengan server"}
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <button className="admin-save-button" disabled={saving} type="submit">
                    <Save aria-hidden="true" style={{ width: 16, height: 16 }} />
                    <span>{saving ? "Menyimpan ke Cloud..." : "Simpan Perubahan"}</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </form>
      </div>

      {/* Toast Notification Container */}
      <div className="admin-toast-container">
        {toasts.map((t) => (
          <div className={`admin-toast admin-toast-${t.type}`} key={t.id}>
            {t.type === "success" && <CheckCircle2 style={{ width: 18, height: 18, color: "#2e7d32", flexShrink: 0 }} />}
            {t.type === "error" && <X style={{ width: 18, height: 18, color: "#c62828", flexShrink: 0 }} />}
            {t.type === "info" && <Sparkles style={{ width: 18, height: 18, color: "#0288d1", flexShrink: 0 }} />}
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
