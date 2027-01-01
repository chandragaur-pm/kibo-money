import Art from "@/components/Art";
import Cta from "@/components/Cta";
import { acceptingApplications } from "@/lib/site";

export const metadata = { title: "How it works", description: "Six steps, and you choose which lenders see your details." };

const steps = [
  { a: "emi", t: "See your EMI first", d: "Slide to the amount you need and pick a tenure. You see an indicative EMI before you share anything." },
  { a: "details", t: "Tell us a little about you", d: "Name, mobile, date of birth, city, work and income. No PAN, Aadhaar, bank passwords, contacts or location." },
  { a: "verify", t: "Verify your mobile", d: "We send a one-time code by SMS. Only you can open your offers." },
  { a: "rank", t: "See lenders you may qualify for", d: "Listed by lowest starting rate and nothing else. Each shows its amount range, rate range and tenure." },
  { a: "consent", t: "Switch on the lenders you choose", d: "You read exactly what will be shared, with whom and why, and confirm. Lenders you leave off never see you." },
  { a: "kfs", t: "The lender takes it from there", d: "The lender checks your application, makes its decision and, if it approves, sends you its own key fact statement and agreement." },
];

export default function HowItWorks() {
  return (
    <div className="wrap page">
      <section className="pagehead">
        <p className="eyebrow">How it works</p>
        <h1>Six steps. <b>You hold the switch.</b></h1>
        <p className="lead">No branch visits, no calls from lenders you never chose, and no filling the same form ten times. Kibo Money helps you find lenders; the lender you choose decides on your loan and sets its terms.</p>
        {!acceptingApplications && <p><b>Opening soon.</b> Loan applications aren&apos;t open yet. This is how it will work when our first lending partner is live.</p>}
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

      <h2>What you&apos;ll need</h2>
      <div className="promises swipe">
        <div className="card">
          <Art name="details" />
          <h3>To see your options</h3>
          <p className="muted">Your name, mobile number, date of birth, city and PIN code, work type, monthly income and the amount you need. Nothing else.</p>
        </div>
        <div className="card">
          <Art name="salaried" />
          <h3>If you&apos;re salaried</h3>
          <p className="muted">The lender you choose will usually ask for PAN, Aadhaar, recent salary slips and a few months of bank statements.</p>
        </div>
        <div className="card">
          <Art name="shop" />
          <h3>If you run a business</h3>
          <p className="muted">Lenders usually ask for PAN, Aadhaar, about 6 months of business bank statements, and GST registration if you have it. Many want at least a year in business.</p>
        </div>
      </div>
      <p className="muted">Each lender sets its own list, and you share documents with the lender you choose. You enter your one-time code only on this website. We never ask for it, or any password, by call or message.</p>

      <h2>How we choose what you see</h2>
      <p>Lenders are shown by lowest starting rate, never by what they pay us. <a href="/how-we-rank">Read our ranking rules</a>.</p>

      <h2>Change your mind anytime</h2>
      <p>
        Your link includes <b>Your Kibo log</b>, which shows every lender that can see your details right now. Switch any
        lender off, or withdraw everything, in one tap. Withdrawing stops further sharing; a lender that has already
        received your details must handle them under its own privacy policy and the law.
      </p>

      <h2>What it costs</h2>
      <p>
        Nothing, for you. Kibo Money is paid by lenders, and only when a loan is disbursed. Any fees on the loan itself,
        such as processing fees, are charged by the lender and shown in its key fact statement before you sign.
      </p>

      <section className="ctaband card">
        {acceptingApplications ? (
          <div><h3>Ready to see your options?</h3><p className="muted">Checking does not affect your credit score.</p></div>
        ) : (
          <div><h3>Want to know when we open?</h3><p className="muted">Leave your email and we&apos;ll write the day applications start.</p></div>
        )}
        <Cta />
      </section>
    </div>
  );
}
