import EmailCapture from "@/components/EmailCapture";
import LaunchStatus from "@/components/LaunchStatus";

export const metadata = { title: "Join the waitlist for loan applications", description: "Leave your email and we will inform you when loan applications open on Kibo Money. No fee and no spam calls." };

export default function Waitlist() {
  return (
    <div className="wrap page">
      <div className="split" style={{ alignItems: "start" }}>
        <section className="pagehead">
          <p className="eyebrow">Opening soon</p>
          <h1>Every story deserves <b>credit.</b></h1>
          <p className="lead">
            Loan applications are opening soon. Join the waitlist and we will inform you by email. We are bringing in lenders who also consider first-time borrowers and people without a fixed salary.
          </p>
          <p className="muted">Joining is free and has no effect on your credit score. This is not a loan application.</p>
        </section>
        <EmailCapture mode="borrower" source="waitlist-page" />
      </div>
      <LaunchStatus focus="borrower" />
    </div>
  );
}
