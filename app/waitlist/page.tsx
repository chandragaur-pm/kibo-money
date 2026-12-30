import WaitlistForm from "@/components/WaitlistForm";

export const metadata = { title: "Join the waitlist" };

export default function Waitlist() {
  return (
    <div className="wrap page">
      <div className="split" style={{ alignItems: "start" }}>
        <section className="pagehead">
          <p className="eyebrow">Opening soon</p>
          <h1>Every story deserves <b>credit.</b></h1>
          <p className="lead">
            We&apos;re signing up lending partners who look past the score: first-time borrowers, thin credit files and
            irregular income. Join the waitlist and we&apos;ll tell you the day we open in your city.
          </p>
          <p className="muted">Joining is free, doesn&apos;t affect your credit score and isn&apos;t a loan application.</p>
        </section>
        <WaitlistForm kind="borrower" source="waitlist-page" />
      </div>
    </div>
  );
}
