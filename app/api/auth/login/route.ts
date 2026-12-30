import bcrypt from "bcryptjs";
import { q } from "@/lib/db";
import { fail, ok, rateLimit, readJson, clientIp } from "@/lib/http";
import { createSession } from "@/lib/auth";

// Real bcrypt hash, compared when the user does not exist so response timing is similar.
const DUMMY = bcrypt.hashSync("not-a-real-password", 12);

export async function POST(req: Request) {
  const body = await readJson<{ email?: string; password?: string }>(req);
  const email = body?.email?.trim().toLowerCase();
  const password = body?.password;
  if (!email || !password) return fail("Enter email and password");
  if (!rateLimit(`login:${clientIp(req)}:${email}`, 10, 15 * 60 * 1000))
    return fail("Too many attempts. Try again in a few minutes.", 429);

  const rows = await q<{
    id: number; password_hash: string; role: "admin" | "partner" | "lender"; name: string;
    lender_id: number | null; active: boolean;
  }>("select id, password_hash, role, name, lender_id, active from users where email = $1", [email]);
  const u = rows[0];
  const good = await bcrypt.compare(password, u?.password_hash || DUMMY).catch(() => false);
  if (!u || !u.active || !good) return fail("Incorrect email or password", 401);

  let partnerId: number | undefined;
  if (u.role === "partner") {
    const p = await q<{ id: number }>("select id from partners where user_id = $1", [u.id]);
    partnerId = p[0]?.id;
  }
  await createSession({
    uid: u.id, role: u.role, name: u.name,
    lenderId: u.lender_id ?? undefined, partnerId,
  });
  return ok({ redirect: `/${u.role}` });
}
