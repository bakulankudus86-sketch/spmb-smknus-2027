import { headers } from "next/headers";
import { hasAdminSession } from "@/lib/admin-auth";

export async function isSameOriginRequest(): Promise<boolean> {
  const requestHeaders = await headers();
  const origin = requestHeaders.get("origin");
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");
  if (!origin || !host) return false;

  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function isAuthorizedAdminRequest(): Promise<boolean> {
  return hasAdminSession();
}