import Art from "@/components/Art";
import Cta from "@/components/Cta";
import { acceptingApplications } from "@/lib/site";

export const metadata = { title: "How Kibo Money works for borrowers", description: "See how you will compare lenders on Kibo Money, choose who can see your details and track your loan application, step by step." };

const steps = [
  { a: "emi", t: "Check your EMI", d: "Select the loan amount and tenure to see your approximate EMI. No personal details needed." },
  { a: "details", t: "Fill basic details", d: "Name, mobile number, date of birth, city, work type and income. We do not ask for PAN or Aadhaar at this step." },
  { a: "verify", t: "Verify mobile number", d: "Enter the OTP sent to your mobile. Do not share this OTP with anyone." },
  { a: "rank", t: "Compare lenders", d: "See lenders you may be eligible for, with their loan amount, interest rate and tenure." },
  { a: "consent", t: "Select lenders", d: "Choose where you want to apply. Your details go only to the lenders you select." },
  { a: "kfs", t: "Approval and disbursal", d: "The lender verifies your documents. If approved, you get the key fact statement and loan agreement before disbursal." },
];

export default function HowItWorks() {
  return (
    <div className="wrap page">
      <section className="pagehead">
        <p className="eyebrow">How it works</p>
        <h1>How to apply for a loan <b>on Kibo Money</b></h1>
        <p className="lead">Fill one form, compare lenders and apply only to the ones you choose. The lender checks your application and decides the loan amount, interest rate and approval.</p>
        {!acceptingApplications && <p><b>Opening soon.</b> Loan applications aren&apos;t open yet. These are the steps once our first lending partner joins.</p>}
      </section>

      <ol className="steps steps-art">
        {steps.map((s, i) => (
          <li key={s.t} className="card">
            <Art name={s.a} />
            <span className="num">{i + 1}</span>
            <div><h3>{s.t}</h3><p className="muted">{s.d}</p></div>
          </li>
        ))}
      </ol>

      <h2>Documents required</h2>
      <div className="promises swipe">
        <div className="card">
          <Art name="details" />
          <h3>To compare lenders</h3>
          <p className="muted">Only basic details: name, mobile number, date of birth, city, PIN code, work type, monthly income and loan amount.</p>
        </div>
        <div className="card">
          <Art name="salaried" />
          <h3>For salaried</h3>
          <p className="muted">PAN, Aadhaar, latest salary slips and bank statements for the last few months.</p>
        </div>
        <div className="card">
          <Art name="shop" />
          <h3>For self-employed</h3>
          <p className="muted">PAN, Aadhaar, bank statements for about 6 months and GST registration, if you have it. Many lenders need at least 1 year in business.</p>
        </div>
      </div>
      <p className="muted">The final document list depends on the lender. Enter your OTP only on this website. We never ask for OTP or passwords on call or message.</p>

      <h2>How lenders are listed</h2>
      <p>Lenders with the lowest starting interest rate are shown first. Our commission does not change the order. <a href="/how-we-rank">Know more</a></p>

      <h2>How to withdraw consent</h2>
      <p>
        Open your link and go to <b>Your Kibo log</b>. You can see which lenders have your details and stop sharing with one or all of them. A lender that already has your details will handle them as per its own privacy policy and the law.
      </p>

      <h2>Fees and charges</h2>
      <p>
        Kibo Money does not charge borrowers. Lenders pay us after the loan is disbursed. The lender may charge a processing fee and other charges, which are shown in the key fact statement before you sign.
      </p>

      <section className="ctaband card">
        {acceptingApplications ? (
          <div><h3>Ready to see your options?</h3><p className="muted">Checking does not affect your credit score.</p></div>
        ) : (
          <div><h3>Want to apply for a loan?</h3><p className="muted">Join the waitlist and we will inform you when applications open.</p></div>
        )}
        <Cta />
      </section>
    </div>
  );
}
