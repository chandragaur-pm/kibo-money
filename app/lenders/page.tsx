import { q } from "@/lib/db";

export const metadata = { title: "Our lending partners" };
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
        <h1>Who <b>actually lends</b></h1>
        <p className="lead">
          Kibo Money is a lending service provider. Every loan is offered, approved and disbursed by one of the
          RBI-regulated lenders below, which sets its own terms and makes its own decision.
        </p>
      </section>

      <div className="notice">
        Before launch, add for each lender: its type (bank or NBFC), RBI registration number, its own digital lending
        app or website, and its grievance officer. RBI requires these to be easy to find.
      </div>

      <div className="tablewrap">
        <table>
          <thead>
            <tr><th>Lender</th><th>Product</th><th>Amount</th><th>Interest (p.a.)</th><th>Tenure</th></tr>
          </thead>
          <tbody>
            {list.length === 0 && (
              <tr><td colSpan={5} className="muted">Lending partners will be listed here.</td></tr>
            )}
            {list.map((l) => (
              <tr key={l.name}>
                <td><b>{l.name}</b></td>
                <td>{l.product === "personal_loan" ? "Personal loan" : l.product}</td>
                <td>{inr(l.min_amount)} – {inr(l.max_amount)}</td>
                <td>{Number(l.rate_min)}% – {Number(l.rate_max)}%</td>
                <td>{l.tenure_min}–{l.tenure_max} months</td>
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
    </div>
  );
}
