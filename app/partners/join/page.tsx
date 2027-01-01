import { SITE } from "@/lib/site";
import { q } from "@/lib/db";
import PartnerSignup from "@/components/PartnerSignup";

export const metadata = { title: "Loan DSA registration form", description: "Fill in the online loan DSA registration form for Kibo Partners. It is free, and we verify every partner before activating the account." };
export const dynamic = "force-dynamic";

export default async function Join({ searchParams }: { searchParams: Promise<{ ref?: string }> }) {
  const raw = ((await searchParams).ref || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 12);
  let referrer: string | undefined;
  if (raw) {
    try {
      const r = await q<{ business_name: string }>("select business_name from partners where ref_code = $1 and status = 'approved'", [raw]);
      referrer = r[0]?.business_name;
    } catch { /* show the form anyway */ }
  }
  return (
    <div className="side-partner">
      <div className="wrap page narrow">
        <section className="pagehead">
          <p className="eyebrow">Kibo Partners</p>
          <h1>DSA partner <b>registration</b></h1>
          <p className="lead">Fill the form in about 5 minutes. We verify every partner before activating the account.</p>
        </section>
        <PartnerSignup refCode={referrer ? raw : undefined} referrer={referrer} />
        <p className="fine" style={{ marginTop: 16 }}>
          Questions about onboarding? Write to <a href={`mailto:${SITE.partnersEmail}`}>{SITE.partnersEmail}</a>.
        </p>
      </div>
    </div>
  );
}
