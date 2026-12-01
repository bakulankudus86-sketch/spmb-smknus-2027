import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  BookOpenCheck,
  CalendarDays,
  CheckCircle2,
  CircleHelp,
  ClipboardCheck,
  Compass,
  Cpu,
  FileText,
  Layers,
  Lock,
  MessageSquare,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  User,
  Zap,
} from "lucide-react";
import { getSiteContent } from "@/lib/site-content";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { HeroShowcase } from "@/components/hero-showcase";
import { InteractiveFlowSection } from "@/components/interactive-flow-section";

const programNumbers = ["01", "02", "03"];
const programIcons = [BookOpenCheck, Zap, Cpu];
const programTags = ["Teknologi BIM & Arsitektur", "Otomasi & Kelistrikan Cerdas", "Manufaktur & Presisi CNC"];

export default async function Home() {
  const content = await getSiteContent();
  const homepage = content.homepage;

  return (
    <>
      <SiteHeader />
      <main>
        {/* Notice Bar */}
        <div className="notice-bar" role="status">
          <div className="notice-inner">
            <span className="pulse-dot green" />
            <CalendarDays aria-hidden="true" style={{ width: 14, height: 14 }} />
            <span>{homepage.notice}</span>
          </div>
        </div>

        {/* ====================================================================
            HERO SECTION (ULTRA-MODERN TECH SAAS & EDTECH SHOWCASE)
            ==================================================================== */}
        <section className="hero-tech-section" aria-labelledby="hero-title">
          {/* Ambient Glowing Gradient Auras */}
          <div className="hero-mesh-aura-top" aria-hidden="true" />
          <div className="hero-mesh-aura-bottom" aria-hidden="true" />

          <div className="shell hero-tech-grid">
            {/* Left Column: Bold Copy & High-Converting CTA */}
            <div className="hero-tech-copy">
              {/* Top Pill Badge (Matches user's reference) */}
              <div className="hero-top-pill">
                <span className="pulse-dot green" />
                <span>SIM SPMB DIGITAL 2027/2028 • {content.school.name.toUpperCase()}</span>
              </div>

              {/* Headline with Multi-Tone Radiant Gradients */}
              <h1 className="hero-tech-title" id="hero-title">
                <span className="title-block-white">Penerimaan Murid Baru</span>
                <span className="title-block-cyan">Otomatis Terhubung</span>
                <span className="title-block-pink">WA &amp; Cloud Database</span>
              </h1>

              {/* Subtitle with High Readability */}
              <p className="hero-tech-desc">
                Solusi penerimaan murid baru cerdas terintegrasi untuk <strong>{content.school.name}</strong>.
                Daftar secara online (<strong className="text-highlight">&lt; 1 menit</strong>), sistem otomatis
                mengirimkan konfirmasi berkas dan status seleksi via WhatsApp langsung ke handphone calon siswa &amp; orang tua secara real-time.
              </p>

              {/* Action Buttons matching user reference */}
              <div className="hero-tech-actions">
                <Link className="btn-glow-gradient" href="/pendaftaran">
                  <Sparkles style={{ width: 16, height: 16 }} />
                  <span>Daftar SPMB 2027/2028</span>
                </Link>

                <Link className="btn-dark-glass" href="/admin">
                  <User style={{ width: 16, height: 16 }} />
                  <span>Masuk Ke Portal Admin</span>
                </Link>

                <Link className="btn-dark-glass hidden-xs" href="/program-keahlian">
                  <Layers style={{ width: 16, height: 16 }} />
                  <span>3 Jurusan Unggulan</span>
                </Link>
              </div>

              {/* Verified School Security Footnote */}
              <div className="hero-tech-footnote">
                <ShieldCheck style={{ width: 15, height: 15, color: "#34d399", flexShrink: 0 }} />
                <span>Sistem Resmi Terverifikasi • 3 Konsentrasi Keahlian Terakreditasi Nasional</span>
              </div>
            </div>

            {/* Right Column: Interactive macOS Window Mockup */}
            <div className="hero-tech-showcase">
              <HeroShowcase schoolName={content.school.name} />
            </div>
          </div>
        </section>

        {/* ====================================================================
            QUICK STATS / KPI BAR (GLOWING GLASS METRIC CARDS)
            ==================================================================== */}
        <section className="tech-metrics-bar shell" aria-label="Ringkasan keunggulan sistem">
          <div className="tech-metric-card">
            <span className="metric-glow-num">3</span>
            <div className="metric-info">
              <strong>Konsentrasi Unggulan</strong>
              <span>DPIB, TITL, &amp; Teknik Pemesinan</span>
            </div>
          </div>

          <div className="tech-metric-card">
            <span className="metric-glow-num">&lt; 40ms</span>
            <div className="metric-info">
              <strong>Latensi Sinkronisasi</strong>
              <span>Cloud PostgreSQL Database</span>
            </div>
          </div>

          <div className="tech-metric-card">
            <span className="metric-glow-num">100%</span>
            <div className="metric-info">
              <strong>Kemitraan Industri</strong>
              <span>Kurikulum Vokasi Siap Kerja</span>
            </div>
          </div>

          <div className="tech-metric-card">
            <span className="metric-glow-num">Real-Time</span>
            <div className="metric-info">
              <strong>WhatsApp Gateway</strong>
              <span>Notifikasi Otomatis Wali Murid</span>
            </div>
          </div>
        </section>

        {/* ====================================================================
            3 PROGRAM KEAHLIAN (FUTURISTIC BENTO GRID)
            ==================================================================== */}
        <section className="section shell" id="program" aria-labelledby="program-title">
          <div className="section-heading">
            <div>
              <p className="section-kicker">{homepage.programSection.eyebrow}</p>
              <h2 id="program-title">{homepage.programSection.title}</h2>
            </div>
            <p className="section-description">{homepage.programSection.description}</p>
          </div>

          <div className="program-grid">
            {content.programs.map((program, index) => {
              const Icon = programIcons[index] ?? BookOpenCheck;
              const tag = programTags[index] ?? "Standar Industri";

              return (
                <article className="program-card tech-card" key={program.id}>
                  <div className="program-index">
                    <span className="program-index-badge">{programNumbers[index]}</span>
                    <span className="program-tag-badge">{tag}</span>
                  </div>

                  <div className="program-icon-tech" aria-hidden="true">
                    <Icon style={{ width: 22, height: 22 }} />
                  </div>

                  <h3>{program.displayName}</h3>
                  <p>{program.summary}</p>

                  <div className="program-topics-preview">
                    {program.learningTopics.slice(0, 2).map((topic) => (
                      <span className="topic-chip" key={topic}>
                        <CheckCircle2 style={{ width: 11, height: 11, color: "#34d399" }} />
                        {topic}
                      </span>
                    ))}
                  </div>

                  <Link className="text-link" href={`/program-keahlian#${program.id}`}>
                    <span>Jelajahi kurikulum &amp; prospek</span>
                    <ArrowRight aria-hidden="true" style={{ width: 14, height: 14 }} />
                  </Link>
                </article>
              );
            })}
          </div>

          <div className="page-actions" style={{ justifyContent: "center", marginTop: 36 }}>
            <Link className="btn-glow-gradient" href="/program-keahlian">
              <span>{homepage.programSection.action}</span>
              <ArrowRight aria-hidden="true" style={{ width: 16, height: 16 }} />
            </Link>
          </div>
        </section>

        {/* ====================================================================
            ALUR PENDAFTARAN (INTERACTIVE 4-STEP PATHWAY WITH EXAMPLES)
            ==================================================================== */}
        <InteractiveFlowSection
          eyebrow={homepage.flowSection.eyebrow}
          title={homepage.flowSection.title}
          description={homepage.flowSection.description}
          steps={homepage.flowSection.steps}
          schoolName={content.school.name}
        />

        {/* ====================================================================
            FAQ SECTION (INTERACTIVE GLASS ACCORDIONS)
            ==================================================================== */}
        <section className="faq-section shell" id="bantuan" aria-labelledby="faq-title">
          <div className="faq-layout">
            <div>
              <p className="section-kicker">{homepage.faqSection.eyebrow}</p>
              <h2 id="faq-title">{homepage.faqSection.title}</h2>
              <p style={{ marginTop: 14, color: "var(--muted)", fontSize: 13, lineHeight: 1.7 }}>
                Punya pertanyaan seputar seleksi, jalur pendaftaran, atau berkas yang diperlukan? Temukan jawaban langsung di sini.
              </p>
            </div>

            <div className="faq-list">
              {homepage.faqSection.items.map((item) => (
                <details key={item.question}>
                  <summary>{item.question}</summary>
                  <p className="faq-answer">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            FINAL CTA (FUTURISTIC RADIAL MESH BANNER)
            ==================================================================== */}
        <section className="final-cta">
          <div className="final-cta-inner shell">
            <div>
              <h2>{homepage.finalCta.title}</h2>
              <p>{homepage.finalCta.description}</p>
            </div>
            <div className="final-cta-buttons">
              <Link className="btn-glow-gradient" href="/pendaftaran">
                <span>{homepage.finalCta.action}</span>
                <ArrowRight aria-hidden="true" style={{ width: 16, height: 16 }} />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
