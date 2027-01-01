import { Breadcrumbs } from "@/components/JsonLd";
import Glossary from "@/components/Glossary";
import { TERMS } from "@/lib/glossary";

export const metadata = { title: "Loan glossary: full form and meaning of loan terms", description: "Simple meaning and full form of loan terms such as EMI, APR, FOIR, KFS, NBFC, DSA, NACH and DPD. Search more than 90 terms." };

export default function GlossaryPage() {
  return (
    <div className="wrap page">
      <Breadcrumbs trail={[["Loan glossary", "/glossary"]]} />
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
