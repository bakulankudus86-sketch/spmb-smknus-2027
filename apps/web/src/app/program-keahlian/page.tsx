import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpenCheck, Ruler, ShieldCheck, Wrench } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getSiteContent } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Program Keahlian",
  description: "Gambaran umum program keahlian di SMK Kristen Nusantara Kudus.",
};

const icons = [Ruler, ShieldCheck, Wrench];

export default async function ProgramsPage() {
  const content = await getSiteContent();

  return (
    <>
      <SiteHeader />
      <main>
        <section className="page-hero">
          <div className="shell page-heading">
            <p className="eyebrow">Pilihan bidang keahlian</p>
            <h1>Belajar dari minat. Bertumbuh lewat keahlian.</h1>
            <p>
              Berikut gambaran umum tiga program keahlian. Informasi fasilitas
              dan kompetensi spesifik sekolah akan ditambahkan setelah
              diverifikasi.
            </p>
          </div>
        </section>
        <section className="content-section shell" aria-label="Daftar program keahlian">
          <div className="content-grid">
            {content.programs.map((program, index) => {
              const Icon = icons[index] ?? BookOpenCheck;

              return (
                <article className="detail-card" id={program.id} key={program.id}>
                  {program.imageUrl && (
                    <div
                      aria-label={`Gambar program ${program.shortName}`}
                      className="detail-card-image"
                      role="img"
                      style={{ backgroundImage: `url("${program.imageUrl}")` }}
                    />
                  )}
                  <span className="program-icon" aria-hidden="true"><Icon /></span>
                  <p className="section-kicker">Program {program.shortName}</p>
                  <h2>{program.officialName}</h2>
                  <p>{program.summary}</p>
                  <h3>Gambaran topik</h3>
                  <ul>
                    {program.learningTopics.map((topic) => <li key={topic}>{topic}</li>)}
                  </ul>
                  <p>
                    Rincian ini merupakan gambaran umum bidang keahlian, bukan
                    daftar kurikulum final sekolah.
                  </p>
                </article>
              );
            })}
          </div>
          <div className="page-actions">
            <Link className="button button-primary" href="/informasi">
              Lihat informasi SPMB <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}