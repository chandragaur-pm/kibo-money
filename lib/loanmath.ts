// Loan cost maths used by the /tools/loan-cost calculator. Pure functions only,
// so the same numbers can be tested from scripts/loanmath-test.mjs.

export const GST = 0.18; // GST on processing fees and on card EMI interest

/** Standard reducing-balance EMI. rate is annual % (e.g. 10 for 10%). */
export function emi(principal: number, rate: number, months: number): number {
  if (months <= 0) return 0;
  const r = rate / 1200;
  if (r === 0) return principal / months;
  const f = Math.pow(1 + r, months);
  return (principal * r * f) / (f - 1);
}

/** Flat rate: interest on the full original amount for the whole tenure. */
export function flatEmi(principal: number, rate: number, months: number): number {
  return (principal + (principal * rate * months) / 1200) / months;
}

/** Monthly rate r such that pv = sum(payments[t] / (1+r)^(t+1)). Bisection. */
export function irrMonthly(pv: number, payments: number[]): number {
  const npv = (r: number) => payments.reduce((s, p, t) => s + p / Math.pow(1 + r, t + 1), 0) - pv;
  let lo = 0, hi = 1;
  if (npv(0) <= 0) return 0;
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2;
    if (npv(mid) > 0) lo = mid; else hi = mid;
  }
  return (lo + hi) / 2;
}

/** Annual percentage rate (monthly IRR x 12), the way a key fact statement shows it. */
export function apr(netReceived: number, payments: number[]): number {
  return irrMonthly(netReceived, payments) * 1200;
}

export type Method = "reducing" | "flat";

export interface CostInput {
  amount: number;
  rate: number;
  months: number;
  method: Method;
  feePct: number; // processing fee, % of amount (GST added on top)
  otherCharges: number; // insurance, documentation etc. deducted upfront, ₹
}

export interface CostResult {
  emi: number;
  totalInterest: number;
  fee: number; // fee incl. GST
  totalPaid: number; // EMIs + fee + other charges
  netReceived: number;
  apr: number;
  reducingEquivalent: number; // reducing-balance rate that gives the same EMI
}

export function loanCost(i: CostInput): CostResult {
  const e = i.method === "flat" ? flatEmi(i.amount, i.rate, i.months) : emi(i.amount, i.rate, i.months);
  const fee = (i.amount * i.feePct) / 100 * (1 + GST);
  const totalEmi = e * i.months;
  const netReceived = i.amount - fee - i.otherCharges;
  const payments = Array(i.months).fill(e);
  return {
    emi: e,
    totalInterest: totalEmi - i.amount,
    fee,
    totalPaid: totalEmi + fee + i.otherCharges,
    netReceived,
    apr: apr(netReceived, payments),
    reducingEquivalent: apr(i.amount, payments),
  };
}

export type Scenario = "fixed" | "floating" | "hybrid";
export type OnChange = "emi" | "tenure"; // what the lender adjusts when the rate moves

export interface RateInput {
  amount: number;
  months: number;
  scenario: Scenario;
  startRate: number; // fixed rate, floating start rate, or hybrid fixed-period rate
  changeAfter: number; // months until the rate changes (floating) / fixed period (hybrid)
  newRate: number; // rate after the change
  onChange: OnChange;
}

export interface RateResult {
  firstEmi: number;
  laterEmi: number;
  monthsPaid: number;
  totalInterest: number;
  schedule: { month: number; emi: number; balance: number }[];
}

export function rateScenario(i: RateInput): RateResult {
  let bal = i.amount;
  let rate = i.startRate;
  let e = emi(bal, rate, i.months);
  const firstEmi = e;
  let laterEmi = e;
  let paid = 0;
  let m = 0;
  const schedule: RateResult["schedule"] = [];
  const changes = i.scenario !== "fixed" && i.changeAfter > 0 && i.changeAfter < i.months;
  while (bal > 0.5 && m < 600) {
    if (changes && m === i.changeAfter) {
      rate = i.newRate;
      const left = i.months - m;
      if (i.onChange === "emi") {
        e = emi(bal, rate, left);
      } else if (bal * (rate / 1200) >= e) {
        // EMI no longer covers interest: lenders then raise the EMI instead.
        e = emi(bal, rate, left);
      }
      laterEmi = e;
    }
    const interest = bal * (rate / 1200);
    const pay = Math.min(e, bal + interest);
    bal = bal + interest - pay;
    paid += pay;
    m++;
    schedule.push({ month: m, emi: pay, balance: Math.max(bal, 0) });
  }
  return { firstEmi, laterEmi, monthsPaid: m, totalInterest: paid - i.amount, schedule };
}

export type EmiOffer = "instant" | "cashback" | "normal";

export interface EmiOfferInput {
  price: number;
  months: number;
  offer: EmiOffer; // instant discount = interest knocked off price; cashback = refunded later
  bankRate: number; // card EMI interest rate, % a year
  feeRs: number; // bank processing fee, ₹ (GST added)
  discountRs: number; // any separate discount or cashback you'd get anyway
  payFullDiscountRs: number; // discount you'd get only by paying in full
}

export interface EmiOfferResult {
  emi: number;
  interest: number;
  gstOnInterest: number;
  fee: number; // incl. GST
  merchantCover: number; // interest the brand or shop absorbs
  totalPaid: number;
  payFullCost: number;
  extraCost: number; // totalPaid - payFullCost
}

export function emiOffer(i: EmiOfferInput): EmiOfferResult {
  // In a "no-cost" offer the shop knocks the bank's interest off the price, so
  // the card is charged the lower price and you repay it with interest.
  const total0 = (p: number) => emi(p, i.bankRate, i.months) * i.months - p;
  let financed = i.price;
  let merchantCover = 0;
  if (i.offer !== "normal") {
    // Find the price p where p + interest(p) = price.
    let lo = 0, hi = i.price;
    for (let k = 0; k < 100; k++) {
      const mid = (lo + hi) / 2;
      if (mid + total0(mid) > i.price) hi = mid; else lo = mid;
    }
    if (i.offer === "instant") financed = lo;
    merchantCover = i.price - lo;
  }
  const interest = total0(financed);
  const gstOnInterest = interest * GST;
  const fee = i.feeRs * (1 + GST);
  const cashbackBack = i.offer === "cashback" ? merchantCover : 0;
  const totalPaid = financed + interest + gstOnInterest + fee - cashbackBack - i.discountRs;
  const payFullCost = i.price - i.payFullDiscountRs - i.discountRs;
  return {
    emi: (financed + interest) / i.months,
    interest,
    gstOnInterest,
    fee,
    merchantCover,
    totalPaid,
    payFullCost,
    extraCost: totalPaid - payFullCost,
  };
}

export type ScheduleRow = { year: number; opening: number; principal: number; interest: number; closing: number };

/** Year-by-year repayment schedule for a reducing-balance or flat-rate loan. */
export function yearlySchedule(principal: number, rate: number, months: number, method: Method): ScheduleRow[] {
  const rows: ScheduleRow[] = [];
  if (!(principal > 0) || !(months > 0)) return rows;
  const r = rate / 1200;
  const e = method === "flat" ? flatEmi(principal, rate, months) : emi(principal, rate, months);
  let bal = principal;
  for (let m = 1; m <= months; m++) {
    const yi = Math.ceil(m / 12) - 1;
    if (!rows[yi]) rows[yi] = { year: yi + 1, opening: bal, principal: 0, interest: 0, closing: bal };
    const interest = method === "flat" ? (principal * r) : bal * r;
    const princ = method === "flat" ? principal / months : Math.min(bal, e - interest);
    bal = Math.max(0, bal - princ);
    rows[yi].principal += princ;
    rows[yi].interest += interest;
    rows[yi].closing = bal;
  }
  return rows;
}
