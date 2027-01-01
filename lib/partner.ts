import { z } from "zod";
import { randomBytes } from "node:crypto";
import { phoneSchema } from "@/lib/validation";

export const PRODUCTS = [
  ["personal_loan", "Personal loan"],
  ["business_loan", "Business loan"],
  ["home_loan", "Home loan"],
  ["lap", "Loan against property"],
  ["gold_loan", "Gold loan"],
  ["vehicle_loan", "Vehicle loan"],
  ["credit_card", "Credit card"],
] as const;
const productKeys = PRODUCTS.map((p) => p[0]) as [string, ...string[]];

export const VOLUMES = ["Just starting", "Under ₹25 lakh", "₹25 lakh - ₹1 crore", "₹1 - ₹5 crore", "Over ₹5 crore"] as const;

const upper = (s: unknown) => (typeof s === "string" ? s.trim().toUpperCase() : s);

export const partnerSignup = z
  .object({
    ref: z.string().trim().max(12).optional().or(z.literal("")),
    // you
    name: z.string().trim().min(2).max(80),
    phone: phoneSchema,
    email: z.string().trim().toLowerCase().email().max(120),
    password: z.string().min(10, "Password must be at least 10 characters").max(100),
    // business
    business_name: z.string().trim().min(2).max(120),
    partner_type: z.enum(["dsa", "channel", "connector"]),
    constitution: z.enum(["individual", "proprietorship", "partnership", "llp", "company"]),
    pan: z.preprocess(upper, z.string().regex(/^[A-Z]{5}[0-9]{4}[A-Z]$/, "Enter a valid PAN, like ABCDE1234F")),
    gstin: z.preprocess(
      upper,
      z.string().regex(/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/, "Enter a valid 15-character GSTIN").optional().or(z.literal(""))
    ),
    address: z.string().trim().min(8).max(250),
    city: z.string().trim().min(2).max(60),
    pincode: z.string().regex(/^\d{6}$/, "Enter a 6-digit pincode"),
    // work
    cities_served: z.string().trim().min(2).max(250),
    products: z.array(z.enum(productKeys)).min(1, "Pick at least one product you source"),
    monthly_volume: z.enum(VOLUMES),
    years_experience: z.coerce.number().int().min(0).max(60),
    // payout bank
    bank_account_name: z.string().trim().min(2).max(120),
    bank_account_no: z.string().regex(/^\d{9,18}$/, "Account number must be 9 to 18 digits"),
    bank_account_no_confirm: z.string(),
    bank_ifsc: z.preprocess(upper, z.string().regex(/^[A-Z]{4}0[A-Z0-9]{6}$/, "Enter a valid IFSC, like HDFC0001234")),
    agree: z.literal(true, { errorMap: () => ({ message: "Please accept the partner agreement" }) }),
  })
  .refine((d) => d.bank_account_no === d.bank_account_no_confirm, {
    message: "Account numbers don't match",
    path: ["bank_account_no_confirm"],
  })
  .refine((d) => d.constitution === "individual" || d.constitution === "proprietorship" || d.pan[3] !== "P", {
    message: "For a firm or company, enter the business PAN, not a personal one",
    path: ["pan"],
  });

// Short, unambiguous invite codes (no 0/O/1/I).
export function newRefCode(): string {
  const a = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const b = randomBytes(7);
  return "KB" + Array.from(b, (x) => a[x % a.length]).join("").slice(0, 6);
}

export const maskAccount = (n: string | null) => (n ? "XXXX" + n.slice(-4) : "-");
