import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BellRing, ShieldAlert } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Pendaftaran Belum Dibuka",
  description: "Pendaftaran online belum dibuka. Pantau pengumuman resmi sekolah.",
};

export default function RegistrationPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="page-hero">
          <div className="shell page-heading">
            <p className="eyebrow">Pendaftaran online</p>
            <h1>Belum dibuka.</h1>
            <p>Formulir akan tersedia setelah jadwal dan persyaratan resmi disahkan sekolah.</p>
          </div>
        </section>
        <section className="content-section shell">
          <div className="status-panel" role="status">
            <span className="status-label"><BellRing aria-hidden="true" />Menunggu jadwal resmi</span>
            <h2>Belum ada formulir yang menerima data.</h2>
            <p>
              Kami belum mengaktifkan pengumpulan data calon murid. Jangan
              mengirim dokumen pribadi melalui tautan lain yang belum diumumkan
              secara resmi.
            </p>
            <p className="security-note"><ShieldAlert aria-hidden="true" />Formulir ini tidak menyimpan data.</p>
            <div className="page-actions">
              <Link className="button button-primary" href="/informasi">
                <ArrowLeft aria-hidden="true" /> Kembali ke informasi SPMB
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}