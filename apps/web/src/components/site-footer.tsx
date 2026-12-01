import Link from "next/link";
import { getSiteContent } from "@/lib/site-content";

export async function SiteFooter() {
  const content = await getSiteContent();
  const logoImageUrl = content.school.logoImageUrl;

  return (
    <footer className="footer">
      <div className="footer-main shell">
        <div className="footer-brand">
          <Link className="brand-lockup" href="/"><span className={`brand-mark${logoImageUrl ? " brand-mark-image" : ""}`} aria-hidden="true" style={logoImageUrl ? { backgroundImage: `url("${logoImageUrl}")` } : undefined}>{logoImageUrl ? null : "N"}</span><span><span className="brand-name">{content.school.name}</span><span className="brand-caption">Informasi SPMB</span></span></Link>
          <p className="footer-description">Informasi penerimaan akan diperbarui setelah diverifikasi dan diumumkan melalui kanal resmi sekolah.</p>
        </div>
        <div>
          <p className="footer-heading">Jelajahi</p>
          <nav className="footer-links" aria-label="Tautan informasi"><Link href="/program-keahlian">Program keahlian</Link><Link href="/informasi">Informasi SPMB</Link><Link href="/sosialisasi">Sosialisasi SMP</Link><Link href="/kepanitiaan">Kepanitiaan SPMB</Link><Link href="/pendaftaran">Status pendaftaran</Link><Link href="/admin">Pengaturan admin</Link></nav>
        </div>
        <div><p className="footer-heading">Kontak resmi</p><p className="footer-description">{content.school.officialPhone || "Kontak resmi akan diumumkan oleh sekolah."}</p></div>
      </div>
      <div className="footer-bottom shell"><span>© 2026 {content.school.name}</span><span>Informasi pendaftaran belum dibuka.</span></div>
    </footer>
  );
}