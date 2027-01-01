import LenderForm from "@/components/LenderForm";
import { q } from "@/lib/db";
import { acceptingApplications } from "@/lib/site";

// Reachable by direct link before launch, but not in menus, the sitemap or search results.
export const metadata = { title: "Our lending partners", description: "Who lends on Kibo Money, and how lenders can join.", ...(acceptingApplications ? {} : { robots: { index: false } }) };
export const dynamic = "force-dynamic";

type Lender = {
  name: string; product: string; min_amount: number; max_amount: number;
  rate_min: string; rate_max: string; tenure_min: number; tenure_max: number;
};

const inr = (n: number) => "₹" + Number(n).toLocaleString("en-IN");

async function lenders(): Promise<Lender[]> {
  try {
    return await q<Lender>(
      `select name, product, min_amount, max_amount, rate_min::text, rate_max::text, tenure_min, tenure_max
       from lenders where active order by rate_min asc, name asc`
    );
  } catch {
    return [];
  }
}

export default async function Lenders() {
  const list = await lenders();
  return (
    <div className="wrap page">
      <section className="pagehead">
        <p className="eyebrow">Lending partners</p>
        <h1>Our <b>lending partners</b></h1>
        <p className="lead">
          {list.length > 0
            ? "Kibo Money is a lending service provider. Every loan is offered, approved and disbursed by one of the RBI-regulated lenders below, which sets its own terms and makes its own decision."
            : "Kibo Money doesn't lend. When we open, every loan will be offered, approved and disbursed by an RBI-regulated lender named on this page."}
        </p>
      </section>

      <div className="tablewrap">
        <table>
          <thead>
            <tr><th>Lender</th><th>Product</th><th>Amount</th><th>Interest (p.a.)</th><th>Tenure</th></tr>
          </thead>
          <tbody>
            {list.length === 0 && (
              <tr><td colSpan={5} className="muted">No lending partners yet. We are looking for our first RBI-regulated lenders, and each will be listed here before we open applications. <a href="/waitlist">Join the waitlist</a> to hear when we open.</td></tr>
            )}
            {list.map((l) => (
              <tr key={l.name}>
                <td><b>{l.name}</b></td>
                <td>{l.product === "personal_loan" ? "Personal loan" : l.product}</td>
                <td>{inr(l.min_amount)} - {inr(l.max_amount)}</td>
                <td>{Number(l.rate_min)}% - {Number(l.rate_max)}%</td>
                <td>{l.tenure_min}-{l.tenure_max} months</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="muted" style={{ marginTop: 12 }}>
        Ranges are indicative. Your actual rate, fees and annual percentage rate (APR) are set by the lender and shown in
        its key fact statement before you sign. Lenders are listed by lowest starting rate; payments to Kibo Money never
        affect the order.
      </p>
      <section className="split" id="partner" style={{ alignItems: "start", marginTop: 44 }}>
        <div>
          <h2>Are you a bank or NBFC?</h2>
          <p>Reach first-time, thin-file and self-employed borrowers, direct and through DSAs.</p>
          <ul className="ticks">
            <li>Customers choose you themselves, with consent recorded for you alone</li>
            <li>You make every credit decision and disburse directly to the borrower</li>
            <li>Start on our lender portal, with no integration needed</li>
          </ul>
        </div>
        <LenderForm source="lenders-page" />
      </section>
    </div>
  );
}
