import Cta from "@/components/Cta";

export const metadata = { title: "How it works" };

const steps = [
  { t: "See your EMI first", d: "Slide to the amount you need and pick a tenure. You see an indicative EMI before you share anything." },
  { t: "Tell us a little about you", d: "Name, mobile, date of birth, city, work and income. No PAN, Aadhaar, bank passwords, contacts or location." },
  { t: "Verify your mobile", d: "We send a one-time code by SMS. Only you can open your offers." },
  { t: "See lenders you may qualify for", d: "Listed by lowest starting rate and nothing else. Each shows its amount range, rate range and tenure." },
  { t: "Switch on the lenders you choose", d: "You read exactly what will be shared, with whom and why, and confirm. Lenders you leave off never see you." },
  { t: "The lender takes it from there", d: "The lender checks your application, makes its decision and, if it approves, sends you its own key fact statement and agreement." },
];

export default function HowItWorks() {
  return (
    <div className="wrap page">
      <section className="pagehead">
        <p className="eyebrow">How it works</p>
        <h1>Six steps. <b>You hold the switch.</b></h1>
        <p className="lead">No branch visits, no calls from lenders you never chose, and no filling the same form ten times. Kibo Money helps you find lenders; the lender you choose decides on your loan and sets its terms.</p>
      </section>

      <ol className="steps">
        {steps.map((s, i) => (
          <li key={s.t} className="card">
            <span className="num">{i + 1}</span>
            <div><h3>{s.t}</h3><p className="muted">{s.d}</p></div>
          </li>
        ))}
      </ol>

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
        <div><h3>Ready to see your options?</h3><p className="muted">Checking does not affect your credit score.</p></div>
        <Cta />
      </section>
    </div>
  );
}
