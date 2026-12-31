import { z } from "zod";
import { q } from "@/lib/db";
import { fail, ok, rateLimit, readJson, clientIp } from "@/lib/http";
import { phoneSchema } from "@/lib/validation";
import { emailSchema, subscribe } from "@/lib/subscribe";

// Borrowers and DSA partners join with just an email. Lenders still leave organisation details.
const simple = z.object({
  kind: z.enum(["borrower", "partner"]),
  email: emailSchema,
  newsletter: z.boolean().optional(),
  source: z.string().trim().max(60).optional(),
  website: z.string().max(200).optional(), // honeypot
});
const lender = z.object({
  kind: z.literal("lender"),
  name: z.string().trim().min(2).max(80),
  email: emailSchema,
  phone: phoneSchema.optional().or(z.literal("")),
  organisation: z.string().trim().min(2).max(120),
  org_type: z.enum(["bank", "nbfc", "sfb", "aggregator", "other"]),
  note: z.string().trim().max(500).optional(),
  source: z.string().trim().max(60).optional(),
  website: z.string().max(200).optional(), // honeypot
  details: z.object({
    designation: z.string().trim().max(80),
    site: z.string().trim().max(160),
    rbi_reg: z.string().trim().max(60),
    states: z.string().trim().max(200),
    integration: z.string().trim().max(40),
    products: z.array(z.string().trim().max(60)).max(10),
  }).optional(),
});
const schema = z.discriminatedUnion("kind", [simple, lender]);

export async function POST(req: Request) {
  const ip = clientIp(req);
  if (!rateLimit(`wl:${ip}`, 10, 60 * 60 * 1000)) return fail("Too many attempts", 429);
  const p = schema.safeParse(await readJson(req));
  if (!p.success) return fail(p.error.issues[0].message);
  const d = p.data;
  if ("website" in d && d.website) return ok({ joined: true }, 201); // bot filled the hidden field
  if (d.kind === "lender") {
    await q(
      `insert into waitlist (kind, name, email, phone, organisation, org_type, note, source, details)
       values ('lender',$1,$2,$3,$4,$5,$6,$7,$8)
       on conflict (email) where kind = 'lender' do nothing`,
      [d.name, d.email, d.phone || null, d.organisation, d.org_type, d.note || null, d.source || null, d.details ? JSON.stringify(d.details) : null]
    );
  } else {
    await q(
      `insert into waitlist (kind, email, source) values ($1,$2,$3)
       on conflict (kind, lower(email)) where email is not null and kind in ('borrower','partner') do nothing`,
      [d.kind, d.email, d.source || null]
    );
    if (d.newsletter) await subscribe(d.email, d.source ? `waitlist:${d.source}` : "waitlist", ip);
  }
  // Same answer whether new or already on the list, so the form can't be used to test who signed up.
  return ok({ joined: true }, 201);
}
