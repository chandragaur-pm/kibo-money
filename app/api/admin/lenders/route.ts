import bcrypt from "bcryptjs";
import { z } from "zod";
import { tx, audit } from "@/lib/db";
import { fail, ok, readJson } from "@/lib/http";
import { requireApi } from "@/lib/auth";

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  min_amount: z.coerce.number().int().min(1000),
  max_amount: z.coerce.number().int().min(1000),
  min_income: z.coerce.number().int().min(0),
  min_age: z.coerce.number().int().min(18).default(21),
  max_age: z.coerce.number().int().max(80).default(60),
  employment_types: z.array(z.enum(["salaried", "self_employed"])).min(1),
  income_multiplier: z.coerce.number().min(1).max(40),
  rate_min: z.coerce.number().min(1).max(60),
  rate_max: z.coerce.number().min(1).max(60),
  payout_bps: z.coerce.number().int().min(0).max(1000),
  user_email: z.string().trim().toLowerCase().email(),
  user_password: z.string().min(10).max(100),
});

export async function POST(req: Request) {
  const s = await requireApi("admin");
  if (!s) return fail("Not signed in", 401);
  const p = schema.safeParse(await readJson(req));
  if (!p.success) return fail(p.error.issues[0].message);
  const d = p.data;
  if (d.max_amount < d.min_amount) return fail("Max amount must be at least the min amount");
  if (d.rate_max < d.rate_min) return fail("Max rate must be at least the min rate");

  try {
    const lenderId = await tx(async (c) => {
      const l = await c.query(
        `insert into lenders (name, min_amount, max_amount, min_income, min_age, max_age, employment_types,
                              income_multiplier, rate_min, rate_max, payout_bps)
         values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) returning id`,
        [d.name, d.min_amount, d.max_amount, d.min_income, d.min_age, d.max_age, d.employment_types,
         d.income_multiplier, d.rate_min, d.rate_max, d.payout_bps]
      );
      await c.query(
        "insert into users (email, password_hash, role, name, lender_id) values ($1,$2,'lender',$3,$4)",
        [d.user_email, await bcrypt.hash(d.user_password, 12), d.name, l.rows[0].id]
      );
      return l.rows[0].id as number;
    });
    await audit(s.uid, "lender.created", "lender", lenderId);
    return ok({ id: lenderId }, 201);
  } catch (e) {
    if ((e as { code?: string }).code === "23505") return fail("A lender or user with this name/email already exists", 409);
    throw e;
  }
}
