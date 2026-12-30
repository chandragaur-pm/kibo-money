import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export type Role = "admin" | "partner" | "lender";
export type Session = { uid: number; role: Role; name: string; lenderId?: number; partnerId?: number };

const COOKIE = "lh_session";

function secret() {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 32) throw new Error("SESSION_SECRET must be set to 32+ characters");
  return new TextEncoder().encode(s);
}

export async function createSession(s: Session) {
  const token = await new SignJWT({ ...s })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret());
  const jar = await cookies();
  jar.set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function destroySession() {
  const jar = await cookies();
  jar.delete(COOKIE);
}

export async function getSession(): Promise<Session | null> {
  const jar = await cookies();
  const t = jar.get(COOKIE)?.value;
  if (!t) return null;
  try {
    const { payload } = await jwtVerify(t, secret());
    return payload as unknown as Session;
  } catch {
    return null;
  }
}

/** For server components: redirect to /login unless the role matches. */
export async function requirePage(role: Role): Promise<Session> {
  const s = await getSession();
  if (!s || s.role !== role) redirect("/login");
  return s;
}

/** For route handlers: returns the session or null if the role does not match. */
export async function requireApi(role: Role): Promise<Session | null> {
  const s = await getSession();
  return s && s.role === role ? s : null;
}
