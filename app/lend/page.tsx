import Art from "@/components/Art";
import LenderForm from "@/components/LenderForm";

export const metadata = { title: "Lend with Kibo", description: "For banks and NBFCs: become a lending partner." };

export default function Lend() {
  return (
    <div className="wrap page">
      <div className="split" style={{ alignItems: "start" }}>
        <section className="pagehead">
          <p className="eyebrow">For banks, NBFCs and aggregators</p>
          <h1>Lend to <b>good stories</b> the score misses.</h1>
          <p className="lead">
            Kibo Money brings you verified, consented applications from direct customers and from a network of DSAs and
            channel partners, matched to your credit policy.
          </p>
          <div className="artbanner"><Art name="role" /></div>
          <ul className="ticks">
            <li>Only customers who match your policy and switch you on</li>
            <li>Consent recorded per lender, with exact text, time and version</li>
            <li>Start with our lender portal; move to API when you&apos;re ready</li>
            <li>Pay only on disbursal</li>
          </ul>
          <p className="muted">We work as your lending service provider under the RBI Digital Lending Directions.</p>
        </section>
        <LenderForm source="lend-page" />
      </div>
    </div>
  );
}
