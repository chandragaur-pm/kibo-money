import Art from "@/components/Art";
import LenderForm from "@/components/LenderForm";

export const metadata = { title: "For banks and NBFCs: become a lending partner", description: "Partner with Kibo Money to receive loan applications with recorded customer consent, matched to your lending policy." };

export default function Lend() {
  return (
    <div className="wrap page">
      <div className="split" style={{ alignItems: "start" }}>
        <section className="pagehead">
          <p className="eyebrow">For banks, NBFCs and aggregators</p>
          <h1>Become a <b>lending partner</b></h1>
          <p className="lead">
            Get loan applications from direct customers and DSA partners, filtered as per your credit policy. Mobile number is verified and customer consent is recorded.
          </p>
          <div className="artbanner"><Art name="role" /></div>
          <ul className="ticks">
            <li>Only customers who match your policy and select you</li>
            <li>Consent recorded per lender, with exact text, time and version</li>
            <li>Start with our lender portal. API integration can be done later</li>
            <li>Pay only after disbursal</li>
          </ul>
          <p className="muted">We work as your lending service provider under the RBI Digital Lending Directions.</p>
        </section>
        <LenderForm source="lend-page" />
      </div>
    </div>
  );
}
