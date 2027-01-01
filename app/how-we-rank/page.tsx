import Art from "@/components/Art";
import Link from "next/link";

export const metadata = {
  title: "How we list lenders",
  description: "Lenders with the lowest starting interest rate are shown first. Commission does not change the order.",
};

export default function HowWeRank() {
  return (
    <div className="wrap page narrow">
      <section className="pagehead">
        <p className="eyebrow">Lender listing policy</p>
        <h1>How lenders are listed <b>on Kibo Money</b></h1>
        <p className="lead">
          RBI expects a lending service provider that works with several lenders to show you every matching offer,
          fairly and without nudging you towards one. These are the rules our system follows today.
        </p>
      </section>

      <section className="artrow"><Art name="checks" /><div>
      <h2>1. Eligibility check</h2>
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
      <h2>2. Order of lenders</h2>
      <p>Lenders are listed by <b>lowest starting interest rate first</b>. No other factor changes the order.</p>
      </div></section>

      <section className="artrow"><Art name="fair" /><div>
      <h2>3. What does not affect the order</h2>
      <ul>
        <li>How much a lender pays Kibo Money, or a partner, for a loan.</li>
        <li>Any sponsorship, promotion or marketing spend.</li>
        <li>Which DSA or partner brought you to us.</li>
      </ul>
      </div></section>

      <section className="artrow"><Art name="kfs" /><div>
      <h2>4. Details shown for each lender</h2>
      <p>
        For each lender you see its name, an indicative amount, its interest rate range and its tenure range. Before you
        sign, the lender must give you a key fact statement with the APR (the real yearly cost, fees included).{" "}
        <Link href="/tools/loan-cost">Check any offer&apos;s real cost</Link>.
      </p>
      </div></section>

      <section className="artrow"><Art name="consent" /><div>
      <h2>5. You select the lender</h2>
      <p>
        We do not select any lender for you. You select the lenders you want to apply to, and only they get your details. The lender alone decides whether to approve your loan.
      </p>
      </div></section>

      <p className="muted" style={{ marginTop: 24 }}>
        If we change these rules, we&apos;ll update this page first. Last updated 31 December 2026. Questions? Write to our{" "}
        <Link href="/grievance">grievance desk</Link>.
      </p>
    </div>
  );
}
