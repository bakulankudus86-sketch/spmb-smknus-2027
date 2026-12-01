import type { Metadata } from "next";
import AdminEditor from "./admin-editor";

export const metadata: Metadata = {
  title: "Pengaturan Konten",
  description: "Kelola gambar dan narasi website SPMB SMK Kristen Nusantara Kudus.",
};

export default function AdminPage() {
  return <AdminEditor />;
}
