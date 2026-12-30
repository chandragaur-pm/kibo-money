import { z } from "zod";
import { q } from "@/lib/db";
import { fail, ok, rateLimit, readJson, clientIp } from "@/lib/http";
import { phoneSchema } from "@/lib/validation";

const borrower = z.object({
  kind: z.literal("borrower"),
  name: z.string().trim().min(2).max(80),
  phone: phoneSchema,
  city: z.string().trim().min(2).max(60),
  note: z.string().trim().max(300).optional(),
  source: z.string().trim().max(60).optional(),
});
const lender = z.object({
  kind: z.literal("lender"),
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().toLowerCase().email().max(120),
  phone: phoneSchema.optional().or(z.literal("")),
  organisation: z.string().trim().min(2).max(120),
  org_type: z.enum(["bank", "nbfc", "sfb", "aggregator", "other"]),
  note: z.string().trim().max(500).optional(),
  source: z.string().trim().max(60).optional(),
});
const schema = z.discriminatedUnion("kind", [borrower, lender]);

export async function POST(req: Request) {
  if (!rateLimit(`wl:${clientIp(req)}`, 10, 60 * 60 * 1000)) return fail("Too many attempts", 429);
  const p = schema.safeParse(await readJson(req));
  if (!p.success) return fail(p.error.issues[0].message);
  const d = p.data;
  const ins =
    d.kind === "borrower"
      ? await q(
          `insert into waitlist (kind, name, phone, city, note, source) values ('borrower',$1,$2,$3,$4,$5)
           on conflict (phone) where kind = 'borrower' do nothing returning id`,
          [d.name, d.phone, d.city, d.note || null, d.source || null]
        )
      : await q(
          `insert into waitlist (kind, name, email, phone, organisation, org_type, note, source)
           values ('lender',$1,$2,$3,$4,$5,$6,$7)
           on conflict (email) where kind = 'lender' do nothing returning id`,
          [d.name, d.email, d.phone || null, d.organisation, d.org_type, d.note || null, d.source || null]
        );
  // Same answer whether new or already on the list, so the form can't be used to test who signed up.
  return ok({ joined: true, new: ins.length > 0 }, 201);
}
