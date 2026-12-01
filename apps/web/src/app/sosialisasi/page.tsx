import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SosialisasiClient } from "./sosialisasi-client";

export const metadata: Metadata = {
  title: "Pusat Jadwal & Tim Sosialisasi SMP/MTs | SPMB SMK Kristen Nusantara Kudus",
  description:
    "Data resmi jadwal publikasi 26 SMP/MTs sasaran, pembagian 5 tim pra-sosialisasi wilayah, dan penugasan 13 guru narasumber SPMB 2027/2028 SMK Kristen Nusantara Kudus.",
  openGraph: {
    title: "Jadwal & Tim Sosialisasi SMP 2027/2028 - SMK Kristen Nusantara Kudus",
    description:
      "Portal interaktif pemetaan roadshow kejuruan di 26 SMP/MTs se-Kabupaten Kudus, kontak narahubung BK, dan penugasan tim sosialisasi.",
    type: "website",
  },
};

export default function SosialisasiPage() {
  return (
    <>
      <SiteHeader />
      <main className="sosialisasi-page-main">
        <SosialisasiClient />
      </main>
      <SiteFooter />
    </>
  );
}
