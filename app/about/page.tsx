import Art from "@/components/Art";
import Cta from "@/components/Cta";

export const metadata = { title: "About Kibo", description: "Kibo means hope. Why we built it." };

export default function About() {
  return (
    <div className="wrap page">
      <section className="pagehead">
        <p className="eyebrow">About Kibo</p>
        <h1>Kibo means <b>hope.</b></h1>
        <p className="lead">
          In Japanese, kibō (希望) means hope. We picked it because that is what credit should be: a way forward, not a
          door that stays shut because your story doesn&apos;t fit a form.
        </p>
      </section>

      <section className="split">
        <div>
          <h2>Why we exist</h2>
          <p>
            Millions of Indians earn, save and repay every month, yet get turned away for a loan. A first job with no
            credit history. Income that arrives as UPI payments instead of a payslip. A gig, a shop, a season. A score
            that dipped once, years ago.
          </p>
          <p>
            Lenders that do serve these customers exist, but finding them is hard, and applying to many at once means
            your details travel further than you meant them to. Kibo Money brings those lenders into one place and puts
            you in control of who sees what.
          </p>
        </div>
        <div className="card quote">
          <Art name="hope" />
          <p>&ldquo;Every story deserves credit.&rdquo;</p>
          <span>Not a promise of a loan. A promise of a fair look.</span>
        </div>
      </section>

      <h2>What we believe</h2>
      <div className="promises four swipe">
        <div className="card">
          <Art name="consent" />
          <h3><b>Your</b> data, your switch</h3>
          <p className="muted">No lender sees your details until you switch it on. You can switch it off later, in one tap.</p>
        </div>
        <div className="card">
          <Art name="fair" />
          <h3><b>Fair</b> ordering</h3>
          <p className="muted">Offers are listed by lowest starting rate. What a lender pays us never changes where it appears.</p>
        </div>
        <div className="card">
          <Art name="free" />
          <h3><b>Free</b> for borrowers</h3>
          <p className="muted">We never charge you. Lenders pay us only when a loan is disbursed.</p>
        </div>
        <div className="card">
          <Art name="role" />
          <h3><b>Honest</b> about our role</h3>
          <p className="muted">We are a lending service provider. Regulated lenders make every credit decision, not us.</p>
        </div>
      </div>

      <section className="ctaband card">
        <div>
          <h3>See which lenders may take a fair look at you</h3>
          <p className="muted">It takes about two minutes and does not affect your credit score.</p>
        </div>
        <Cta />
      </section>
    </div>
  );
}
