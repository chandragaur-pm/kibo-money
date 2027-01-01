import Art from "@/components/Art";
import Link from "next/link";

export const metadata = {
  title: "How we rank lenders",
  description: "Lowest starting rate first, never by what a lender pays us.",
};

export default function HowWeRank() {
  return (
    <div className="wrap page narrow">
      <section className="pagehead">
        <p className="eyebrow">Our ranking, in the open</p>
        <h1>How we decide <b>which lenders you see.</b></h1>
        <p className="lead">
          RBI expects a lending service provider that works with several lenders to show you every matching offer,
          fairly and without nudging you towards one. These are the exact rules our system follows today.
        </p>
      </section>

      <section className="artrow"><Art name="checks" /><div>
      <h2>1. Which lenders you see</h2>
      <p>For every active lender on Kibo Money, we check four things from what you told us:</p>
      <ul>
        <li><b>Work type:</b> the lender serves your type of work (for example salaried or self-employed).</li>
        <li><b>Age:</b> your age is within the lender&apos;s age range.</li>
        <li><b>Income:</b> your monthly income meets the lender&apos;s minimum.</li>
        <li>
          <b>Loan size:</b> the amount the lender could offer you, based on your income and capped at its maximum, is at
          least its smallest loan.
        </li>
      </ul>
      <p>
        Every lender that passes all four is shown to you. These are indicative checks only; the lender makes its own
        full assessment after you choose to apply.
      </p>
      </div></section>

      <section className="artrow"><Art name="rank" /><div>
      <h2>2. The order you see them in</h2>
      <p>Lenders are listed by <b>lowest starting interest rate first</b>. Nothing else changes the order.</p>
      </div></section>

      <section className="artrow"><Art name="fair" /><div>
      <h2>3. What never affects what you see</h2>
      <ul>
        <li>How much a lender pays Kibo Money, or a partner, for a loan.</li>
        <li>Any sponsorship, promotion or marketing spend.</li>
        <li>Which DSA or partner brought you to us.</li>
      </ul>
      </div></section>

      <section className="artrow"><Art name="kfs" /><div>
      <h2>4. What each offer shows</h2>
      <p>
        For each lender you see its name, an indicative amount, its interest rate range and its tenure range. Before you
        sign, the lender must give you a key fact statement with the APR (the real yearly cost, fees included).{" "}
        <Link href="/tools/loan-cost">Check any offer&apos;s real cost</Link>.
      </p>
      </div></section>

      <section className="artrow"><Art name="consent" /><div>
      <h2>5. You choose</h2>
      <p>
        We never pre-select a lender for you. You switch on each lender you want to apply to, and only those lenders see
        your details. The lender alone decides whether to approve your loan.
      </p>
      </div></section>

      <p className="muted" style={{ marginTop: 24 }}>
        If we change these rules, we&apos;ll update this page first. Last updated 31 December 2026. Questions? Write to our{" "}
        <Link href="/grievance">grievance desk</Link>.
      </p>
    </div>
  );
}
