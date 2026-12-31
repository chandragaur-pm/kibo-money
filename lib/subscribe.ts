import crypto from "node:crypto";
import { z } from "zod";
import { q } from "./db";

export const emailSchema = z.string().trim().toLowerCase().email("Enter a valid email address").max(120);
export const NEWSLETTER_CONSENT =
  "Send me Kibo Money articles, tools and launch news by email. I can unsubscribe anytime.";

/** Adds or re-activates a newsletter subscriber. Returns true if this is a new subscription. */
export async function subscribe(email: string, source: string | null, ip: string | null): Promise<boolean> {
  const token = crypto.randomBytes(18).toString("base64url");
  const rows = await q<{ inserted: boolean }>(
    `insert into subscribers (email, source, token, consent_text, ip) values ($1,$2,$3,$4,$5)
     on conflict (lower(email)) do update
       set status = 'active', unsubscribed_at = null,
           source = coalesce(subscribers.source, excluded.source)
     returning (xmax = 0) as inserted`,
    [email, source, token, NEWSLETTER_CONSENT, ip]
  );
  return !!rows[0]?.inserted;
}

export async function unsubscribe(token: string): Promise<boolean> {
  const rows = await q("update subscribers set status = 'unsubscribed', unsubscribed_at = now() where token = $1 returning id", [token]);
  return rows.length > 0;
}
