import bcrypt from "bcryptjs";
import { tx } from "@/lib/db";
import { fail, ok, rateLimit, readJson, clientIp } from "@/lib/http";
import { partnerSignup, newRefCode } from "@/lib/partner";
import { SITE } from "@/lib/site";

export async function POST(req: Request) {
  const p = partnerSignup.safeParse(await readJson(req));
  if (!p.success) return fail(p.error.issues[0].message);
  // Count only well-formed applications, so fixing a typo in the form doesn't lock anyone out.
  if (!rateLimit(`preg:${clientIp(req)}`, 5, 60 * 60 * 1000)) return fail("Too many attempts", 429);
  const d = p.data;

  try {
    const code = await tx(async (c) => {
      let referredBy: number | null = null;
      if (d.ref) {
        const r = await c.query("select id from partners where ref_code = $1 and status = 'approved'", [d.ref.toUpperCase()]);
        referredBy = r.rows[0]?.id ?? null; // an unknown code is ignored, not an error
      }
      const u = await c.query(
        "insert into users (email, password_hash, role, name) values ($1,$2,'partner',$3) returning id",
        [d.email, await bcrypt.hash(d.password, 12), d.name]
      );
      for (let i = 0; ; i++) {
        const ref = newRefCode();
        try {
          await c.query("savepoint ref");
          await c.query(
            `insert into partners (user_id, business_name, partner_type, city, phone, ref_code, referred_by, constitution,
               pan, gstin, address, pincode, cities_served, products, monthly_volume, years_experience,
               bank_account_name, bank_account_no, bank_ifsc, agreement_version, agreement_accepted_at)
             values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20, now())`,
            [u.rows[0].id, d.business_name, d.partner_type, d.city, d.phone, ref, referredBy, d.constitution,
             d.pan, d.gstin || null, d.address, d.pincode, d.cities_served, d.products, d.monthly_volume,
             d.years_experience, d.bank_account_name, d.bank_account_no, d.bank_ifsc, SITE.partnerAgreementVersion]
          );
          return ref;
        } catch (e) {
          await c.query("rollback to savepoint ref");
          const err = e as { code?: string; constraint?: string };
          if (err.code === "23505" && err.constraint?.includes("ref_code") && i < 5) continue;
          throw e;
        }
      }
    });
    return ok({ registered: true, ref_code: code }, 201);
  } catch (e) {
    if ((e as { code?: string }).code === "23505") return fail("This email is already registered", 409);
    throw e;
  }
}
