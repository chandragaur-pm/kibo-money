import Link from "next/link";
import { SITE } from "@/lib/site";
import LaunchStatus from "@/components/LaunchStatus";
import EmailCapture from "@/components/EmailCapture";

export const metadata = { title: "Kibo Partners" };

export default function Partners() {
  return (
    <div className="side-partner">
      <div className="wrap page">
        <section className="pagehead">
          <p className="eyebrow">Kibo Partners · for DSAs and channel partners</p>
          <h1>Your customers&apos; stories, <b>more lenders.</b></h1>
          <p className="lead">
            Bring in walk-in and offline leads, send each customer a consent link, and track every case through to
            disbursal and payout, all in one place.
          </p>
          <p>
            <Link className="btn" href="/partners/join">Become a partner</Link>{" "}
            <Link className="btn ghost" href="/login">Partner sign in</Link>
          </p>
        </section>

        <LaunchStatus focus="partner" />

        <div className="promises four">
          <div className="card"><h3><b>One</b> form, many lenders</h3><p className="muted">Enter a lead once. Your customer sees every lender they may qualify for.</p></div>
          <div className="card"><h3><b>Consent</b> done right</h3><p className="muted">Customers verify by SMS and switch on lenders themselves. Every consent is recorded with its exact text and time.</p></div>
          <div className="card"><h3><b>Live</b> case tracking</h3><p className="muted">See which lender has each case, its status and when it disburses.</p></div>
          <div className="card"><h3><b>Clear</b> payouts</h3><p className="muted">Payout is calculated on disbursal, per lender, and shown against every case.</p></div>
        </div>

        <h2>How partnering works</h2>
        <ol className="steps">
          <li className="card"><span className="num">1</span><div><h3>Register</h3><p className="muted">Sign up with your business details. We verify you before your account goes live.</p></div></li>
          <li className="card"><span className="num">2</span><div><h3>Add a lead</h3><p className="muted">Your customer gets an SMS link to verify and choose lenders. You never share their data on their behalf.</p></div></li>
          <li className="card"><span className="num">3</span><div><h3>Track and earn</h3><p className="muted">Follow each case to disbursal. Your payout is calculated automatically.</p></div></li>
        </ol>

        <div style={{ maxWidth: 560, margin: "28px 0" }}>
          <EmailCapture mode="partner" source="partners-page" />
        </div>
        <p className="muted">Questions about partnering? Write to <a href={`mailto:${SITE.partnersEmail}`}>{SITE.partnersEmail}</a>.</p>
      </div>
    </div>
  );
}
