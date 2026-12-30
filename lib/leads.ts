import crypto from "node:crypto";
import { q } from "./db";
import type { LeadFields } from "./validation";

export const newToken = () => crypto.randomBytes(16).toString("hex");

export async function createLead(
  f: LeadFields,
  source: "direct" | "partner",
  partnerId: number | null
): Promise<{ id: number; token: string }> {
  const token = newToken();
  const rows = await q<{ id: number }>(
    `insert into leads (token, source, partner_id, full_name, phone, email, dob, city, pincode,
                        employment_type, monthly_income, loan_amount, purpose)
     values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13) returning id`,
    [
      token, source, partnerId, f.full_name, f.phone, f.email || null, f.dob, f.city, f.pincode,
      f.employment_type, f.monthly_income, f.loan_amount, f.purpose || null,
    ]
  );
  return { id: rows[0].id, token };
}

export async function leadByToken(token: string) {
  if (!/^[a-f0-9]{32}$/.test(token)) return null;
  const rows = await q("select * from leads where token = $1", [token]);
  return rows[0] || null;
}
