import Link from "next/link";
import { SITE } from "@/lib/site";
import LaunchStatus from "@/components/LaunchStatus";
import Art from "@/components/Art";
import EmailCapture from "@/components/EmailCapture";

export const metadata = { title: "Kibo Partners", description: "For DSAs and loan agents. Registration is open." };

export default function Partners() {
  return (
    <div className="side-partner">
      <div className="wrap page">
        <section className="pagehead">
          <p className="eyebrow">Kibo Partners · for DSAs and channel partners</p>
          <h1>Your customers trust you. <b>Give them more lenders.</b></h1>
          <p className="lead">
            Your customers come to you because you sit with them, sort their papers and follow up when a lender goes
            quiet. Kibo Partners gives that work more lenders to reach, one place to track every file, and payouts you
            can see.
          </p>
          <p>
            <Link className="btn" href="/partners/join">Become a partner</Link>{" "}
            <Link className="btn ghost" href="/login">Partner sign in</Link>
          </p>
        </section>

        <LaunchStatus focus="partner" />

        <h2>Sound familiar?</h2>
        <div className="promises pains swipe">
          <div className="card"><Art name="portals" /><p className="pain">&ldquo;Same file, five portals.&rdquo;</p><p className="muted">Enter a lead once. Your customer sees every lender on Kibo whose loan amounts and terms fit, and picks the ones to apply to.</p></div>
          <div className="card"><Art name="status" /><p className="pain">&ldquo;Status? Let me check and call you back.&rdquo;</p><p className="muted">No more status calls, WhatsApp follow-ups or Excel trackers. Every case shows which lender has it and where it stands, through to disbursal.</p></div>
          <div className="card"><Art name="waiting" /><p className="pain">&ldquo;Payout? Next month, maybe.&rdquo;</p><p className="muted">Your payout is worked out on disbursal, per lender, and shown against every case, so there&apos;s nothing to argue about later.</p></div>
        </div>

        <h2>What you get</h2>
        <div className="promises four swipe">
          <div className="card"><Art name="oneform" /><h3><b>One</b> form, many lenders</h3><p className="muted">Enter a lead once. Your customer sees every lender they may qualify for.</p></div>
          <div className="card"><Art name="verify" /><h3><b>Consent</b> done right</h3><p className="muted">Lenders are getting stricter about sourced cases. Your customer verifies by SMS and switches on lenders themselves, and every consent is recorded with its exact text and time, which protects you if a customer ever disputes it.</p></div>
          <div className="card"><Art name="track" /><h3><b>Live</b> case tracking</h3><p className="muted">See which lender has each case, its status and when it disburses.</p></div>
          <div className="card"><Art name="ledger" /><h3><b>Clear</b> payouts</h3><p className="muted">Payout is calculated on disbursal, per lender, and shown against every case.</p></div>
        </div>

        <h2>How partnering works</h2>
        <ol className="steps steps-art">
          <li className="card"><Art name="register" /><span className="num">1</span><div><h3>Register</h3><p className="muted">Sign up with your business details. We verify you before your account goes live.</p></div></li>
          <li className="card"><Art name="lead" /><span className="num">2</span><div><h3>Add a lead</h3><p className="muted">Your customer gets an SMS link to verify and choose lenders. You never share their data on their behalf.</p></div></li>
          <li className="card"><Art name="earn" /><span className="num">3</span><div><h3>Track and earn</h3><p className="muted">Follow each case to disbursal. Your payout is calculated automatically.</p></div></li>
        </ol>

        <div style={{ maxWidth: 560, margin: "28px 0" }}>
          <EmailCapture mode="partner" source="partners-page" />
        </div>
        <p className="muted">Questions about partnering? Write to <a href={`mailto:${SITE.partnersEmail}`}>{SITE.partnersEmail}</a>.</p>
      </div>
    </div>
  );
}
