import { Breadcrumbs } from "@/components/JsonLd";
import ReadMore from "@/components/ReadMore";
import Link from "next/link";
import { SITE } from "@/lib/site";
import LaunchStatus from "@/components/LaunchStatus";
import Art from "@/components/Art";
import EmailCapture from "@/components/EmailCapture";

export const metadata = { title: "Become a loan DSA partner online", description: "Register as a loan DSA or connector with Kibo Money. One form for multiple lenders, recorded customer consent, case tracking and clear payouts. Free to join." };

export default function Partners() {
  return (
    <div className="side-partner">
      <div className="wrap page">
      <Breadcrumbs trail={[["DSA partners", "/partners"]]} />
        <section className="pagehead">
          <p className="eyebrow">Kibo Partners · for DSAs and channel partners</p>
          <h1>Become a loan DSA partner <b>with Kibo Money</b></h1>
          <p className="lead">
            You already help customers with documents and follow-ups. With Kibo Partners you can reach more lenders, track all your files in one place and see the payout for each case.
          </p>
          <p>
            <Link className="btn" href="/partners/join">Become a partner</Link>{" "}
            <Link className="btn ghost" href="/login">Partner sign in</Link>
          </p>
        </section>

        <LaunchStatus focus="partner" />

        <h2>Problems DSAs face every day</h2>
        <div className="promises pains swipe">
          <div className="card"><Art name="portals" /><p className="pain">&ldquo;I fill the same details on five lender portals&rdquo;</p><p className="muted">Submit the lead once. Your customer sees all matching lenders on Kibo Money and selects where to apply.</p></div>
          <div className="card"><Art name="status" /><p className="pain">&ldquo;Customers keep calling me for loan status&rdquo;</p><p className="muted">See the status of every case in your dashboard, from login to disbursal. No need to maintain Excel sheets.</p></div>
          <div className="card"><Art name="waiting" /><p className="pain">&ldquo;I do not know when my payout will come&rdquo;</p><p className="muted">Your payout is calculated when the loan is disbursed and is shown against each case.</p></div>
        </div>

        <h2>Benefits of joining Kibo Partners</h2>
        <div className="promises four swipe">
          <div className="card"><Art name="oneform" /><h3>One form, multiple lenders</h3><p className="muted">Submit customer details once. They see all lenders they may be eligible for.</p></div>
          <div className="card"><Art name="verify" /><h3>Proper customer consent</h3><p className="muted">Customers give consent by SMS and OTP. We keep a record, so you are safe if there is a dispute.</p></div>
          <div className="card"><Art name="track" /><h3>Case tracking</h3><p className="muted">Check which lender has the case, its current status and disbursal date.</p></div>
          <div className="card"><Art name="ledger" /><h3>Transparent payouts</h3><p className="muted">See the payout for each disbursed case and each lender.</p></div>
        </div>

        <h2>How to become a partner</h2>
        <ol className="steps steps-art">
          <li className="card"><Art name="register" /><span className="num">1</span><div><h3>Register online</h3><p className="muted">Fill in your business details. We verify every partner before activating the account.</p></div></li>
          <li className="card"><Art name="lead" /><span className="num">2</span><div><h3>Submit a lead</h3><p className="muted">Your customer gets an SMS link to verify their mobile number and select lenders.</p></div></li>
          <li className="card"><Art name="earn" /><span className="num">3</span><div><h3>Track and earn</h3><p className="muted">Track the case till disbursal. Your payout is calculated automatically.</p></div></li>
        </ol>

        <ReadMore slugs={["for-dsas-one-form-many-lenders"]} />

      <div style={{ maxWidth: 560, margin: "28px 0" }}>
          <EmailCapture mode="partner" source="partners-page" />
        </div>
        <p className="muted">Have a question? Write to us at <a href={`mailto:${SITE.partnersEmail}`}>{SITE.partnersEmail}</a>.</p>
      </div>
    </div>
  );
}
