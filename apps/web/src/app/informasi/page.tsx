import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, CircleHelp, FileText } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Informasi SPMB",
  description: "Status jadwal, persyaratan, dan proses SPMB SMK Kristen Nusantara Kudus.",
};

const information = [
  { title: "Jadwal", text: "Tanggal pendaftaran dan tahapan belum diumumkan.", icon: CalendarDays },
  { title: "Persyaratan", text: "Daftar dokumen resmi akan tersedia setelah disahkan.", icon: FileText },
  { title: "Jalur dan seleksi", text: "Jalur, kuota, dan mekanisme seleksi menunggu keputusan sekolah.", icon: CircleHelp },
];

export default function InformationPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="page-hero">
          <div className="shell page-heading">
            <p className="eyebrow">Informasi resmi</p>
            <h1>Persiapan SPMB 2027/2028</h1>
            <p>
              Informasi operasional belum diterbitkan. Bagian ini akan menjadi
              rujukan jadwal, persyaratan, jalur, dan tahapan setelah mendapat
              persetujuan sekolah.
            </p>
          </div>
        </section>
        <section className="content-section shell">
          <div className="status-panel" role="status">
            <span className="status-label"><CalendarDays aria-hidden="true" />Menunggu pengumuman resmi</span>
            <h2>Periode pendaftaran belum dibuka.</h2>
            <p>
              Saat ini belum ada tanggal, jalur, kuota, persyaratan, atau tautan
              pendaftaran yang disahkan untuk ditampilkan. Kembali ke halaman
              ini setelah pengumuman sekolah.
            </p>
            <div className="page-actions">
              <Link className="button button-primary" href="/program-keahlian">
                Kenali program keahlian <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="content-grid information-grid">
            {information.map(({ title, text, icon: Icon }) => (
              <article className="detail-card" key={title}>
                <span className="program-icon" aria-hidden="true"><Icon /></span>
                <h2>{title}</h2>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}