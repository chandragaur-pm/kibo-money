import { ageFromDob } from "./validation";

export type LenderRow = {
  id: number;
  name: string;
  min_amount: number;
  max_amount: number;
  min_income: number;
  min_age: number;
  max_age: number;
  employment_types: string[];
  income_multiplier: string | number;
  rate_min: string | number;
  rate_max: string | number;
  tenure_min: number;
  tenure_max: number;
  payout_bps: number;
};

export type LeadForMatch = {
  dob: string | Date;
  employment_type: string;
  monthly_income: number;
  loan_amount: number;
};

export type Eligible = {
  lender_id: number;
  lender_name: string;
  indicative_amount: number;
  rate_min: number;
  rate_max: number;
  tenure_min: number;
  tenure_max: number;
};
export type Ineligible = { lender_id: number; lender_name: string; reason: string };

/**
 * Rule-based pre-qualification. It is indicative only: the lender makes the real decision.
 * Offers are ordered by lowest starting rate. Payout is deliberately NOT an input, so the
 * borrower is never steered to a lender because it pays us more (RBI requires a fair,
 * comparable view of all matching offers when an LSP works with multiple lenders).
 */
export function matchLenders(lead: LeadForMatch, lenders: LenderRow[]) {
  const dobStr = typeof lead.dob === "string" ? lead.dob.slice(0, 10) : lead.dob.toISOString().slice(0, 10);
  const age = ageFromDob(dobStr);
  const eligible: Eligible[] = [];
  const ineligible: Ineligible[] = [];

  for (const l of lenders) {
    let reason = "";
    if (!l.employment_types.includes(lead.employment_type)) reason = "Employment type not served";
    else if (age < l.min_age || age > l.max_age) reason = "Age criteria not met";
    else if (lead.monthly_income < l.min_income) reason = "Income below minimum";
    else {
      const cap = Math.min(l.max_amount, Math.floor(lead.monthly_income * Number(l.income_multiplier)));
      if (cap < l.min_amount) reason = "Eligible amount below minimum loan size";
      else {
        eligible.push({
          lender_id: Number(l.id),
          lender_name: l.name,
          indicative_amount: Math.min(lead.loan_amount, cap),
          rate_min: Number(l.rate_min),
          rate_max: Number(l.rate_max),
          tenure_min: l.tenure_min,
          tenure_max: l.tenure_max,
        });
        continue;
      }
    }
    ineligible.push({ lender_id: Number(l.id), lender_name: l.name, reason });
  }
  eligible.sort((a, b) => a.rate_min - b.rate_min);
  return { eligible, ineligible };
}
