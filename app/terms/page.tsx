import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata = { title: "Terms of use" };

export default function Terms() {
  return (
    <div className="wrap page narrow">
      <section className="pagehead">
        <p className="eyebrow">Legal</p>
        <h1>Terms of use</h1>
      </section>
      <div className="notice">
        Template text for planning only. Have a lawyer draft the final terms before launch, in line with the RBI
        Digital Lending Directions, the DPDP Act and Rules, and the Information Technology Act.
      </div>
      <h3>1. Who we are</h3>
      <p>{SITE.brand} ({SITE.domain}) is operated by {SITE.legalName}, CIN {SITE.cin}, {SITE.address}. We act as a lending service provider for the regulated lenders listed on our <Link href="/lenders">lending partners</Link> page.</p>
      <h3>2. What we do and don&apos;t do</h3>
      <p>We show you lenders you may qualify for and, with your consent, share your details with the lenders you choose. We do not lend, make credit decisions, set interest rates or collect repayments. Each lender decides on your application under its own policies.</p>
      <h3>3. Indicative information</h3>
      <p>EMIs, rates and amounts on our website are indicative. Your actual terms, including the annual percentage rate and all fees, are in the lender&apos;s key fact statement and loan agreement.</p>
      <h3>4. Your responsibilities</h3>
      <p>Give accurate information, keep your verification codes private, and use the service only for yourself or with the person&apos;s consent.</p>
      <h3>5. Consent and data</h3>
      <p>How we collect, use and share your data, and how you can withdraw consent, is set out in our <Link href="/privacy">privacy &amp; consent</Link> page.</p>
      <h3>6. Fees</h3>
      <p>We do not charge borrowers. Lenders pay us a fee when a loan is disbursed.</p>
      <h3>7. Complaints</h3>
      <p>See our <Link href="/grievance">grievance redressal</Link> page.</p>
      <h3>8. Governing law</h3>
      <p>[Governing law and jurisdiction, to be set by counsel.]</p>
    </div>
  );
}
