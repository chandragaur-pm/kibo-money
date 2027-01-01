import { Breadcrumbs } from "@/components/JsonLd";
import ReadMore from "@/components/ReadMore";
import Art from "@/components/Art";
import Link from "next/link";
import EmailCapture from "@/components/EmailCapture";

export const metadata = {
  title: "What is a good credit score and how to check it free",
  description: "Know what a good credit score is, what increases or reduces it, and how to get your free credit report from CIBIL, Experian, Equifax and CRIF High Mark.",
};

const bands: [string, string, string][] = [
  ["750-900", "Strong", "Most lenders see you as low risk. You're more likely to get approved and to be offered better rates."],
  ["700-749", "Good", "Approval is likely with many lenders, though the best rates may need a higher score."],
  ["650-699", "Fair", "Some lenders will say yes, often with a higher rate or a smaller amount."],
  ["550-649", "Weak", "Many lenders will hesitate. Fixing missed payments and high card use helps most."],
  ["300-549", "Poor", "Approval is hard. Focus on clearing overdue amounts and paying every EMI on time."],
];

const factors: [string, string, string][] = [
  ["ontime", "Paying on time", "The biggest factor. Even one EMI or card payment that's 30+ days late can pull your score down for a long time."],
  ["limit", "How much of your card limit you use", "Using a large share of your credit card limits looks risky. Keeping it well under a third of your limit is a good habit."],
  ["age", "How long you've had credit", "Older accounts help. Closing your oldest card can shorten your history."],
  ["mix", "Mix of credit", "A mix of secured loans (home, gold, vehicle) and unsecured credit (cards, personal loans), handled well, helps a little."],
  ["enquiry", "New applications", "Each full loan or card application can add a hard enquiry. Many in a short time suggest you're short of money."],
];

const myths: [string, string][] = [
  ["Checking my own score lowers it.", "No. Checking your own score is a soft enquiry and doesn't affect it. Only lender checks for a new loan or card count as hard enquiries."],
  ["No credit score means a bad score.", "No. It means there isn't enough history yet. Some lenders work with first-time borrowers by looking at bank statements and income instead."],
  ["Paying off a loan fixes my score overnight.", "It helps, but it takes time to show. Lenders report to the bureaus on a cycle, and your track record builds over months."],
  ["Closing all my cards will raise my score.", "Often the opposite. Closing cards can shorten your history and raise the share of limit you use on the rest."],
];

export default function CreditScore() {
  return (
    <div className="wrap page narrow">
      <Breadcrumbs trail={[["Credit score guide", "/tools/credit-score"]]} />
      <section className="pagehead">
        <p className="eyebrow">Credit score guide</p>
        <h1>What is a credit score <b>and how to check it free</b></h1>
        <p className="lead">
          Lenders check your credit score before approving a loan or credit card. Here you can read what a good score is, what affects it and how to get your free credit report.
        </p>
      </section>

      <section className="artrow"><Art name="score" /><div>
      <h2>Meaning of credit score</h2>
      <p>
        A credit score is a three-digit number, from 300 to 900, that sums up how you&apos;ve handled loans and credit cards.
        It&apos;s worked out by credit bureaus (also called credit information companies) from what lenders report to them
        every month. In India there are four: TransUnion CIBIL, Experian, Equifax and CRIF High Mark. Your score can be
        slightly different at each one.
      </p>
      </div></section>

      <h2>Credit score range</h2>
      <div className="tablewrap">
        <table>
          <thead><tr><th>Score</th><th>Band</th><th>What it usually means</th></tr></thead>
          <tbody>
            {bands.map(([r, b, m]) => (<tr key={r}><td><b>{r}</b></td><td>{b}</td><td>{m}</td></tr>))}
          </tbody>
        </table>
      </div>
      <p className="muted">Every lender sets its own cut-offs, so treat these as a rough guide, not a rule.</p>

      <h2>What affects your credit score</h2>
      <div className="faq">
        {factors.map(([a, t, d]) => (<div key={t} className="card artrow small"><Art name={a} /><div><h3>{t}</h3><p className="muted">{d}</p></div></div>))}
      </div>

      <section className="artrow"><Art name="nohistory" /><div>
      <h2>If you do not have a credit score</h2>
      <p>
        If you&apos;ve never had a loan or credit card, the bureau may show no score at all. This does not mean your score is bad. It means lenders do not have enough information about you. A small loan or a secured card, repaid on time, starts your history. Read{" "}
        <Link href="/blog/your-first-loan-is-a-beginning">why your first loan is a beginning</Link>.
      </p>
      </div></section>

      <h2>How to check your score for free</h2>
      <ol>
        <li>Go to any bureau&apos;s own website: TransUnion CIBIL, Experian, Equifax or CRIF High Mark.</li>
        <li>Ask for your free credit report. RBI requires each bureau to give you one free full report, with your score, every year.</li>
        <li>Verify with your PAN and the OTP sent to your mobile. Never share that OTP with anyone who calls you.</li>
        <li>Check every account and payment listed. If something is wrong, raise a dispute with the bureau; it has to be looked into.</li>
      </ol>
      <p className="muted">
        Kibo Money doesn&apos;t pull your credit report to show you this guide, and we never ask for your PAN to check a score.
      </p>

      <h2>Common myths about credit score</h2>
      <div className="faq">
        {myths.map(([m, a]) => (
          <details key={m} className="card"><summary>{m}</summary><p className="muted">{a}</p></details>
        ))}
      </div>

      <h2>For DSAs and partners</h2>
      <p>
        Pulling a customer&apos;s credit report needs their clear consent for that purpose, every time. Explain why you&apos;re
        checking, use a proper consented route, and never collect PAN or OTPs over a call or WhatsApp. It protects your
        customer and protects you. <Link href="/partners">See how Kibo Partners records consent</Link>.
      </p>

      <ReadMore slugs={["credit-invisible-india", "your-first-loan-is-a-beginning"]} />

      <section className="ctaband card">
        <div><h3>Calculate your loan EMI</h3><p className="muted">Check EMI, total interest and APR before you apply.</p></div>
        <Link className="btn" href="/tools/loan-cost">Open the calculator</Link>
      </section>

      <div className="news-band">
        <EmailCapture mode="newsletter" source="credit-score" title="Get credit tips by email" />
      </div>
    </div>
  );
}
