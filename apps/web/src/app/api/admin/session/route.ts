import { NextResponse } from "next/server";
import {
  createAdminSession,
  getAdminCookieName,
  getSessionLifetimeSeconds,
  isAdminConfigured,
  verifyAdminCredentials,
} from "@/lib/admin-auth";
import { isSameOriginRequest } from "@/lib/admin-request";

export async function POST(request: Request) {
  if (!(await isSameOriginRequest())) {
    return NextResponse.json({ error: "Permintaan tidak valid." }, { status: 403 });
  }
  if (!(await isAdminConfigured())) {
    return NextResponse.json(
      { error: "Akun admin belum dikonfigurasi di Cloudflare Worker Secrets." },
      { status: 503 },
    );
  }

  let credentials: { username?: string; password?: string };
  try {
    credentials = (await request.json()) as typeof credentials;
  } catch {
    return NextResponse.json({ error: "Format login tidak valid." }, { status: 400 });
  }

  if (!(await verifyAdminCredentials(credentials.username ?? "", credentials.password ?? ""))) {
    return NextResponse.json({ error: "Nama pengguna atau kata sandi tidak cocok." }, { status: 401 });
  }

  const response = NextResponse.json({ authenticated: true });
  response.cookies.set(getAdminCookieName(), await createAdminSession(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: getSessionLifetimeSeconds(),
  });
  return response;
}

export async function DELETE() {
  if (!(await isSameOriginRequest())) {
    return NextResponse.json({ error: "Permintaan tidak valid." }, { status: 403 });
  }
  const response = NextResponse.json({ authenticated: false });
  response.cookies.set(getAdminCookieName(), "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 0,
  });
  return response;
}
