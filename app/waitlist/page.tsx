import EmailCapture from "@/components/EmailCapture";
import LaunchStatus from "@/components/LaunchStatus";

export const metadata = { title: "Join the waitlist", description: "Kibo Money opens soon. Join the waitlist with your email and we'll tell you the day loan applications open." };

export default function Waitlist() {
  return (
    <div className="wrap page">
      <div className="split" style={{ alignItems: "start" }}>
        <section className="pagehead">
          <p className="eyebrow">Opening soon</p>
          <h1>Every story deserves <b>credit.</b></h1>
          <p className="lead">
            We&apos;re signing up lending partners who look past the score: first-time borrowers, thin credit files and
            irregular income. Join the waitlist and we&apos;ll email you the day applications open.
          </p>
          <p className="muted">Joining is free, doesn&apos;t affect your credit score and isn&apos;t a loan application.</p>
        </section>
        <EmailCapture mode="borrower" source="waitlist-page" />
      </div>
      <LaunchStatus focus="borrower" />
    </div>
  );
}
