import crypto from "node:crypto";
import { q } from "./db";

const hash = (lead: number, code: string) =>
  crypto.createHmac("sha256", process.env.SESSION_SECRET || "dev").update(`${lead}:${code}`).digest("hex");

/**
 * SMS delivery stub. In production, wire this to a DLT-registered Indian SMS provider
 * (MSG91, Gupshup, Twilio...). Never log OTPs in production.
 */
export async function sendSms(phone: string, message: string) {
  if (process.env.NODE_ENV !== "production") console.log(`[sms stub] to ${phone}: ${message}`);
  // TODO: call provider API here
}

export async function issueOtp(leadId: number, phone: string): Promise<string | undefined> {
  const code = String(crypto.randomInt(100000, 1000000));
  await q("update otps set consumed = true where lead_id = $1 and consumed = false", [leadId]);
  await q(
    "insert into otps (lead_id, code_hash, expires_at) values ($1,$2, now() + interval '5 minutes')",
    [leadId, hash(leadId, code)]
  );
  await sendSms(phone, `${code} is your Kibo Money verification code. Valid for 5 minutes. Do not share it.`);
  // Demo site (DEMO_MODE=1): no SMS provider yet, so the code is shown on screen.
  const echo = process.env.OTP_DEV_ECHO === "1" && (process.env.NODE_ENV !== "production" || process.env.DEMO_MODE === "1");
  return echo ? code : undefined;
}

export async function checkOtp(leadId: number, code: string): Promise<"ok" | "invalid" | "expired" | "locked"> {
  const rows = await q<{ id: number; code_hash: string; expires_at: string; attempts: number }>(
    "select id, code_hash, expires_at, attempts from otps where lead_id = $1 and consumed = false order by id desc limit 1",
    [leadId]
  );
  const o = rows[0];
  if (!o) return "expired";
  if (o.attempts >= 5) return "locked";
  if (new Date(o.expires_at).getTime() < Date.now()) return "expired";
  const good = crypto.timingSafeEqual(Buffer.from(o.code_hash), Buffer.from(hash(leadId, code)));
  if (!good) {
    await q("update otps set attempts = attempts + 1 where id = $1", [o.id]);
    return "invalid";
  }
  await q("update otps set consumed = true where id = $1", [o.id]);
  return "ok";
}
