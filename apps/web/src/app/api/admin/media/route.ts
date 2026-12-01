import { NextResponse } from "next/server";
import { isAuthorizedAdminRequest, isSameOriginRequest } from "@/lib/admin-request";
import { storeUploadedImage } from "@/lib/media-storage";

export const maxDuration = 30;

const maximumImageBytes = 6 * 1024 * 1024;
const mimeExtensions: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

function hasExpectedSignature(bytes: Uint8Array, mimeType: string): boolean {
  if (mimeType === "image/jpeg") return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (mimeType === "image/png") return bytes.slice(0, 8).join(",") === "137,80,78,71,13,10,26,10";
  if (mimeType === "image/webp") {
    return (
      String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" &&
      String.fromCharCode(...bytes.slice(8, 12)) === "WEBP"
    );
  }
  return false;
}

export async function POST(request: Request) {
  if (!(await isSameOriginRequest())) {
    return NextResponse.json({ error: "Permintaan tidak valid." }, { status: 403 });
  }
  if (!(await isAuthorizedAdminRequest())) {
    return NextResponse.json({ error: "Silakan masuk sebagai admin." }, { status: 401 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "File tidak dapat dibaca." }, { status: 400 });
  }

  const candidate = formData.get("file");
  if (!(candidate instanceof File) || candidate.size === 0) {
    return NextResponse.json({ error: "Pilih file gambar terlebih dahulu." }, { status: 400 });
  }
  if (candidate.size > maximumImageBytes || !mimeExtensions[candidate.type]) {
    return NextResponse.json({ error: "Gunakan JPG, PNG, atau WEBP maksimal 6 MB." }, { status: 400 });
  }

  const bytes = new Uint8Array(await candidate.arrayBuffer());
  if (!hasExpectedSignature(bytes, candidate.type)) {
    return NextResponse.json({ error: "Isi file tidak cocok dengan format gambar." }, { status: 400 });
  }

  try {
    const uploaded = await storeUploadedImage(candidate, bytes);
    return NextResponse.json(uploaded);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Upload gambar gagal.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
