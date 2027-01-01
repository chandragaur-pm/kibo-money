import Glossary from "@/components/Glossary";
import { TERMS } from "@/lib/glossary";

export const metadata = { title: "Loan glossary and abbreviations", description: "Simple meanings of loan terms such as EMI, APR, FOIR, KFS, NBFC and DSA." };

export default function GlossaryPage() {
  return (
    <div className="wrap page">
      <section className="pagehead">
        <p className="eyebrow">Help</p>
        <h1>Loan glossary <b>and abbreviations</b></h1>
        <p className="lead">Simple meanings of the loan terms you see in forms, agreements and credit reports.</p>
      </section>
      <Glossary terms={TERMS} />
      <p className="fine" style={{ marginTop: 20 }}>
        For general information only. Your lender&apos;s documents and RBI rules are final.
      </p>
    </div>
  );
}
