import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { KepanitiaanClient } from "./kepanitiaan-client";

export const metadata: Metadata = {
  title: "Struktur Kepanitiaan & Tupoksi SPMB 2027/2028 | SMK Kristen Nusantara Kudus",
  description:
    "Susunan resmi Panitia Sistem Penerimaan Murid Baru (SPMB) SMK Kristen Nusantara Kudus Tahun Pelajaran 2027/2028 per koordinator beserta Tugas Pokok dan Fungsi (TUPOKSI) sesuai regulasi terbaru Permendikdasmen RI No. 3 Tahun 2025.",
  openGraph: {
    title: "Struktur Panitia & Tupoksi SPMB 2027/2028 - SMK Kristen Nusantara Kudus",
    description:
      "Susunan panitia per koordinator, pimpinan inti, menu aktif operasional, dan rincian TUPOKSI resmi SPMB 2027/2028 SMK Kristen Nusantara Kudus sesuai Permendikdasmen No. 3 Tahun 2025.",
    type: "website",
  },
};

export default function KepanitiaanPage() {
  return (
    <>
      <SiteHeader />
      <main className="committee-page-main">
        <KepanitiaanClient />
      </main>
      <SiteFooter />
    </>
  );
}
