import { POLICY_VERSION } from "@/lib/consent";

export const metadata = { title: "Privacy and consent", description: "What details Kibo Money collects, why we need them, who can see them and how you can withdraw your consent." };

export default function Privacy() {
  return (
    <div className="wrap narrow" style={{ paddingTop: 36 }}>
      <h1>Privacy &amp; consent</h1>
      <p className="muted">Policy version {POLICY_VERSION} · Last updated 31 December 2026.</p>
      <h3>What we collect</h3>
      <p>Name, mobile number, date of birth, city, pincode, employment type, income and the loan you are looking for. We do not collect PAN, Aadhaar, bank credentials or access your phone contacts, files or location.</p>
      <h3>Complaints</h3>
      <p>If you raise a complaint, we keep your name, contact details and what you tell us, and use them only to investigate, reply and keep a record of the complaint.</p>
      <h3>Waitlist and newsletter</h3>
      <p>If you join the waitlist or subscribe to our newsletter, we keep only your email address, where you signed up and when. We use it to tell you when Kibo Money opens and, if you asked for it, to send the newsletter. Every newsletter has a one-click unsubscribe link, and we never sell or share your email.</p>
      <h3>Who sees it</h3>
      <p>Only Kibo Money, and only the specific lenders you choose and consent to. Lenders cannot see your details before that.</p>
      <h3>Your choices</h3>
      <p>You can withdraw consent for any lender, or for everything, from the link we sent you. You can ask us to delete your data through the grievance contact below.</p>
      <h3>Fees</h3>
      <p>Kibo Money does not charge borrowers. Lenders pay us for the service.</p>
    </div>
  );
}
