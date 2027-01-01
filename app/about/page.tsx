import { SITE } from "@/lib/site";
import Art from "@/components/Art";
import Cta from "@/components/Cta";

export const metadata = { title: "About Kibo Money", description: "Kibo means hope in Japanese. Kibo Money helps borrowers find banks and NBFCs, even if they are new to credit or have no salary slip." };

export default function About() {
  return (
    <div className="wrap page">
      <section className="pagehead">
        <p className="eyebrow">About Kibo</p>
        <h1>Kibo means <b>hope.</b></h1>
        <p className="lead">
          Kibo (希望) is the Japanese word for hope. We chose this name because a loan at the right time can help a person start a job, run a shop or handle an emergency.
        </p>
      </section>

      <section className="split">
        <div>
          <h2>Why we started Kibo Money</h2>
          <p>
            Many people in India earn regularly but still do not get a loan. Some are in their first job and have no credit history. Some run a shop or do gig work and do not have a salary slip. Some missed an EMI years ago and their score is still low.
          </p>
          <p>
            There are banks and NBFCs that give loans to such customers, but it is not easy to find them. Applying everywhere also means your details go to too many people. We want to bring these lenders to one place and let you decide who gets your details.
          </p>
        </div>
        <div className="card quote">
          <Art name="hope" />
          <p>&ldquo;Every story deserves credit.&rdquo;</p>
          <span>We cannot promise a loan. We can help you reach the right lenders.</span>
        </div>
      </section>

      <h2>What we follow</h2>
      <div className="promises four swipe">
        <div className="card">
          <Art name="consent" />
          <h3>Your consent first</h3>
          <p className="muted">No lender gets your details without your consent. You can also withdraw it later.</p>
        </div>
        <div className="card">
          <Art name="fair" />
          <h3>No paid ranking</h3>
          <p className="muted">Lenders are listed by lowest starting interest rate. Commission does not change their position.</p>
        </div>
        <div className="card">
          <Art name="free" />
          <h3>No charges for borrowers</h3>
          <p className="muted">You do not pay us. Lenders pay us after the loan is disbursed.</p>
        </div>
        <div className="card">
          <Art name="role" />
          <h3>We are not a lender</h3>
          <p className="muted">We are a lending service provider (LSP). Loan approval is always decided by the bank or NBFC.</p>
        </div>
      </div>

      <p style={{ marginTop: 28 }}>
        For loan tips and launch updates, follow us on X: <a href={SITE.xUrl} target="_blank" rel="noopener noreferrer">{SITE.xHandle}</a>
      </p>

      <section className="ctaband card">
        <div>
          <h3>Looking for a loan?</h3>
          <p className="muted">Join the waitlist and we will inform you when applications open.</p>
        </div>
        <Cta />
      </section>
    </div>
  );
}
