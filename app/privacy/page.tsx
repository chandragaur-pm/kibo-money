import { POLICY_VERSION } from "@/lib/consent";

export default function Privacy() {
  return (
    <div className="wrap narrow" style={{ paddingTop: 36 }}>
      <h1>Privacy &amp; consent</h1>
      <div className="notice">
        Template text. Have a lawyer review and replace this page before launch (RBI Digital Lending Directions,
        DPDP Act and Rules). Policy version: {POLICY_VERSION}.
      </div>
      <h3>What we collect</h3>
      <p>Name, mobile number, date of birth, city, pincode, employment type, income and the loan you are looking for. We do not collect PAN, Aadhaar, bank credentials or access your phone contacts, files or location.</p>
      <h3>Who sees it</h3>
      <p>Only Kibo Money, and only the specific lenders you choose and consent to. Lenders cannot see your details before that.</p>
      <h3>Your choices</h3>
      <p>You can withdraw consent for any lender, or for everything, from the link we sent you. You can ask us to delete your data through the grievance contact below.</p>
      <h3>Fees</h3>
      <p>Kibo Money does not charge borrowers. Lenders pay us for the service.</p>
    </div>
  );
}
