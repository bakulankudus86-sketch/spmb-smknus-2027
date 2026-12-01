import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { getRuntimeEnvValue } from "./cloudflare-env";

const cookieName = "nusa_admin_session";
const sessionLifetimeSeconds = 60 * 60 * 8;

function safeEqual(left: string, right: string): boolean {
  const leftHash = Buffer.from(left);
  const rightHash = Buffer.from(right);
  return leftHash.length === rightHash.length && timingSafeEqual(leftHash, rightHash);
}

async function resolveSessionSecret(): Promise<string> {
  const configured = await getRuntimeEnvValue("ADMIN_SESSION_SECRET");
  if (configured && configured.length >= 32) {
    return configured;
  }
  if (process.env.NODE_ENV !== "production") {
    return "dev-only-insecure-session-secret-change-me-32bytes";
  }
  throw new Error("ADMIN_SESSION_SECRET belum dikonfigurasi di Cloudflare Worker Secrets.");
}

export async function isAdminConfigured(): Promise<boolean> {
  const username = await getRuntimeEnvValue("ADMIN_USERNAME");
  const passwordHash = await getRuntimeEnvValue("ADMIN_PASSWORD_HASH");
  const secret = await getRuntimeEnvValue("ADMIN_SESSION_SECRET");
  if (username && passwordHash && secret && secret.length >= 32) {
    return true;
  }
  return process.env.NODE_ENV !== "production";
}

export async function verifyAdminCredentials(username: string, password: string): Promise<boolean> {
  const expectedUsername = await getRuntimeEnvValue("ADMIN_USERNAME");
  const encodedHash = await getRuntimeEnvValue("ADMIN_PASSWORD_HASH");

  if (!expectedUsername || !encodedHash) {
    return false;
  }

  const [algorithm, salt, expectedHash] = encodedHash.split("$");
  if (algorithm !== "scrypt" || !salt || !expectedHash) return false;

  const actualHash = scryptSync(password, salt, 64).toString("hex");
  return safeEqual(username, expectedUsername) && safeEqual(actualHash, expectedHash);
}

export async function createAdminSession(): Promise<string> {
  const secret = await resolveSessionSecret();
  const payload = Buffer.from(
    JSON.stringify({
      issuedAt: Date.now(),
      expiresAt: Date.now() + sessionLifetimeSeconds * 1000,
      nonce: randomBytes(16).toString("hex"),
    }),
  ).toString("base64url");
  const signature = createHmac("sha256", secret).update(payload).digest("base64url");
  return `${payload}.${signature}`;
}

export async function verifyAdminSession(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return false;

  try {
    const secret = await resolveSessionSecret();
    const expectedSignature = createHmac("sha256", secret).update(payload).digest("base64url");
    if (!safeEqual(signature, expectedSignature)) return false;
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as { expiresAt?: number };
    return typeof session.expiresAt === "number" && session.expiresAt > Date.now();
  } catch {
    return false;
  }
}

export async function hasAdminSession(): Promise<boolean> {
  const cookieStore = await cookies();
  return verifyAdminSession(cookieStore.get(cookieName)?.value);
}

export function getAdminCookieName(): string {
  return cookieName;
}

export function getSessionLifetimeSeconds(): number {
  return sessionLifetimeSeconds;
}
