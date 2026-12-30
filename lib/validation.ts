import { z } from "zod";

export const phoneSchema = z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number");

export const leadFields = z.object({
  full_name: z.string().trim().min(2).max(80),
  phone: phoneSchema,
  email: z.string().trim().email().max(120).optional().or(z.literal("")),
  dob: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use date of birth as YYYY-MM-DD"),
  city: z.string().trim().min(2).max(60),
  pincode: z.string().regex(/^\d{6}$/, "Enter a 6-digit pincode"),
  employment_type: z.enum(["salaried", "self_employed"]),
  monthly_income: z.coerce.number().int().min(5000).max(10_000_000),
  loan_amount: z.coerce.number().int().min(10_000).max(5_000_000),
  purpose: z.string().trim().max(120).optional().or(z.literal("")),
});
export type LeadFields = z.infer<typeof leadFields>;

export function ageFromDob(dob: string, now = new Date()): number {
  const d = new Date(dob + "T00:00:00Z");
  let age = now.getUTCFullYear() - d.getUTCFullYear();
  const m = now.getUTCMonth() - d.getUTCMonth();
  if (m < 0 || (m === 0 && now.getUTCDate() < d.getUTCDate())) age--;
  return age;
}

export const maskPhone = (p: string) => p.slice(0, 2) + "XXXXX" + p.slice(-3);
