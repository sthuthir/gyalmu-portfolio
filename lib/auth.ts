import "server-only";
import { createHash, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

const COOKIE = "gs_admin";

/** The admin password. Locally it falls back to "figs"; in production it must be set. */
export function adminPassword(): string | null {
  const pw = process.env.ADMIN_PASSWORD;
  if (pw) return pw;
  return process.env.NODE_ENV === "production" ? null : "figs";
}

function tokenFor(pw: string) {
  return createHash("sha256").update(`gyalmu-admin:${pw}`).digest("hex");
}

function safeEqual(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export async function isAuthed(): Promise<boolean> {
  const pw = adminPassword();
  if (!pw) return false;
  const value = (await cookies()).get(COOKIE)?.value;
  return !!value && safeEqual(value, tokenFor(pw));
}

export async function requireAdmin() {
  if (!(await isAuthed())) throw new Error("Not signed in");
}

/** Returns true and sets the session cookie when the password matches. */
export async function signIn(attempt: string): Promise<boolean> {
  const pw = adminPassword();
  if (!pw || !safeEqual(tokenFor(attempt), tokenFor(pw))) return false;
  (await cookies()).set(COOKIE, tokenFor(pw), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return true;
}

export async function signOut() {
  (await cookies()).delete(COOKIE);
}
