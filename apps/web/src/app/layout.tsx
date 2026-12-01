import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "SPMB SMK Kristen Nusantara Kudus",
    template: "%s | SPMB Nusantara",
  },
  description:
    "Informasi resmi SPMB SMK Kristen Nusantara Kudus. Jadwal dan pendaftaran akan diumumkan melalui kanal resmi sekolah.",
  applicationName: "NUSA SPMB",
  openGraph: {
    title: "SPMB SMK Kristen Nusantara Kudus",
    description:
      "Kenali program keahlian dan ikuti informasi penerimaan murid baru dari kanal resmi sekolah.",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("nusa_theme")||"dark";document.documentElement.setAttribute("data-theme",t);if(t==="light"){document.documentElement.classList.remove("dark");}else{document.documentElement.classList.add("dark");}}catch(e){}})()`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
