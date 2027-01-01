import { Breadcrumbs } from "@/components/JsonLd";
import ReadMore from "@/components/ReadMore";
import EmailCapture from "@/components/EmailCapture";
import Link from "next/link";
import LoanCost from "@/components/LoanCost";
import Cta from "@/components/Cta";

export const metadata = {
  title: "Loan EMI calculator with APR and total cost",
  description: "Calculate your loan EMI, total interest, processing fee with GST and APR. Compare flat and reducing rates and check no-cost EMI. Free, no sign-up.",
};

const types = [
  { t: "Fixed rate", d: "The rate stays the same for the agreed period, whatever the market does. Your EMI is predictable; the rate is often set a little higher to pay for that certainty." },
  { t: "Floating rate", d: "The rate is linked to a benchmark such as the RBI repo rate, plus the lender's spread. When the benchmark moves, your EMI or your tenure moves with it. Most lenders change the tenure first." },
  { t: "Hybrid rate", d: "Fixed for the first few years, floating after that. The early EMI is often lower, but plan for the switch: the later EMI depends on rates at that time." },
  { t: "Reducing balance", d: "Interest is charged only on what you still owe, which falls with every EMI. This is how most personal, home and business loans from banks and NBFCs work." },
  { t: "Flat rate", d: "Interest is charged on the full original amount for the whole tenure, even as you repay. A flat rate looks lower than a reducing rate but costs far more. Always ask which one you are being quoted." },
];

const faqs = [
  { q: "What is APR and why is it higher than my interest rate?", a: "APR (annual percentage rate) is the yearly cost of the loan once fees and other charges are included, worked out on the money you actually receive. RBI requires lenders to show it on the key fact statement (KFS) before you sign. Compare loans on APR, not on the headline rate." },
  { q: "Is GST charged on loan interest?", a: "Not on the interest of a normal personal or home loan. GST at 18% applies to the processing fee and most other charges. On credit card EMIs, including no-cost EMIs, the bank charges 18% GST on the interest as well." },
  { q: "Why does a no-cost EMI still cost me something?", a: "The shop or brand pays the bank's interest for you, through an upfront discount or a later cashback. The bank still charges GST on that interest and often a processing fee, and some shops drop a discount you would get by paying in full." },
  { q: "My floating rate went up. Will my EMI change?", a: "Usually the lender first extends your tenure and keeps the EMI the same, which can add a lot of interest over time. You can ask your lender to raise the EMI instead, or to switch you to a fixed rate where its policy allows." },
  { q: "Are these numbers my actual offer?", a: "No. This is an estimate for planning. Your lender sets the rate, fees and terms, and its key fact statement is the final word." },
];

export default function LoanCostPage() {
  return (
    <div className="wrap page">
      <Breadcrumbs trail={[["Loan EMI calculator", "/tools/loan-cost"]]} />
      <section className="pagehead">
        <p className="eyebrow">Free tool</p>
        <h1>Loan EMI calculator <b>with total cost</b></h1>
        <p className="lead">
          Calculate your EMI, total interest, processing fee with GST and APR. You can use it without signing up, and we do not store the details you enter.
        </p>
      </section>

      <LoanCost />

      <h2 style={{ marginTop: 44 }}>Types of interest rates</h2>
      <div className="promises lc-types">
        {types.map((x) => (
          <div key={x.t} className="card"><h3>{x.t}</h3><p className="muted">{x.d}</p></div>
        ))}
      </div>

      <div className="card lc-takeaway">
        <h3>Ask the lender these 3 questions</h3>
        <ol>
          <li>Is this rate on a reducing balance or a flat rate?</li>
          <li>Is it fixed, floating or hybrid, and what happens to my EMI if it changes?</li>
          <li>What is the APR on the key fact statement, after all fees?</li>
        </ol>
      </div>

      <h2 style={{ marginTop: 40 }}>Frequently asked questions</h2>
      <div className="faq">
        {faqs.map((f) => (
          <details key={f.q} className="card"><summary>{f.q}</summary><p>{f.a}</p></details>
        ))}
      </div>

      <ReadMore slugs={["flat-rate-vs-reducing-rate", "is-no-cost-emi-really-free"]} />

      <p className="fine" style={{ marginTop: 24 }}>
        For information only, not financial advice. Results are estimates; actual EMIs, fees, GST and APR are set by
        your lender and shown on its key fact statement. Kibo Money is not linked to any shop, brand or card issuer.
      </p>

      <div className="card ctaband">
        <div>
          <h3>Looking for a loan?</h3>
          <p className="muted">Join the waitlist and we will inform you when applications open.</p>
        </div>
        <p><Cta /> <Link className="btn ghost" href="/how-it-works">How it works</Link></p>
      </div>
      <div className="news-band">
        <EmailCapture mode="newsletter" source="loan-cost" title="Get loan guides by email" />
      </div>
    </div>
  );
}
