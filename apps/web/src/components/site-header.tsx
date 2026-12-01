import Link from "next/link";
import { ArrowRight, School, User } from "lucide-react";
import { getSiteContent } from "@/lib/site-content";
import { ThemeToggle } from "@/components/theme-toggle";
import { MobileNav } from "@/components/mobile-nav";

const navigation = [
  { href: "/", label: "Beranda" },
  { href: "/program-keahlian", label: "Program Keahlian" },
  { href: "/informasi", label: "Informasi SPMB" },
  { href: "/sosialisasi", label: "Sosialisasi SMP" },
  { href: "/kepanitiaan", label: "Kepanitiaan" },
  { href: "/#bantuan", label: "Bantuan" },
];

export async function SiteHeader() {
  const content = await getSiteContent();
  const logoImageUrl = content.school.logoImageUrl;

  return (
    <header className="site-header">
      <div className="header-inner shell">
        <Link className="brand-lockup" href="/" aria-label={`${content.school.name}, beranda`}>
          <span className={`brand-mark${logoImageUrl ? " brand-mark-image" : ""}`} aria-hidden="true" style={logoImageUrl ? { backgroundImage: `url("${logoImageUrl}")` } : undefined}>{!logoImageUrl && <School />}</span>
          <span><span className="brand-name">{content.school.name}</span><span className="brand-caption">Penerimaan murid baru</span></span>
        </Link>
        <nav className="desktop-nav" aria-label="Navigasi utama">
          {navigation.map((item) => (
            <Link href={item.href} key={item.href} className="desktop-nav-link">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <span className="header-status">
            <span className="status-dot live" />
            <span>SPMB 2027/2028</span>
          </span>
          <ThemeToggle />
          <Link className="header-admin-link" href="/admin" title="Buka Dashboard Admin SPMB">
            <User style={{ width: 13, height: 13 }} />
            <span className="header-admin-label hidden md:inline">Dashboard</span>
          </Link>
          <Link className="button button-primary header-pendaftaran-btn" href="/pendaftaran">
            <span>Pendaftaran</span>
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <MobileNav navigation={navigation} />
      </div>
    </header>
  );
}