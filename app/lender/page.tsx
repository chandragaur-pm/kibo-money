import { q } from "@/lib/db";
import { requirePage } from "@/lib/auth";
import CaseForm from "@/components/CaseForm";
import LogoutButton from "@/components/LogoutButton";

export const dynamic = "force-dynamic";
const inr = (n: number | string | null) => (n === null ? "—" : "₹" + Number(n).toLocaleString("en-IN"));

export default async function LenderHome() {
  const s = await requirePage("lender");

  // Lenders only see customers who consented to share with THIS lender and have not withdrawn.
  const cases = await q<{
    id: number; status: string; approved_amount: number | null; disbursed_amount: number | null; note: string | null;
    full_name: string; phone: string; email: string | null; dob: string; city: string; pincode: string;
    employment_type: string; monthly_income: number; loan_amount: number; created_at: string;
  }>(
    `select c.id, c.status, c.approved_amount, c.disbursed_amount, c.note, c.created_at,
            l.full_name, l.phone, l.email, l.dob::text, l.city, l.pincode, l.employment_type, l.monthly_income, l.loan_amount
       from cases c join leads l on l.id = c.lead_id
      where c.lender_id = $1 and c.status <> 'withdrawn'
        and exists (select 1 from consents k where k.lead_id = c.lead_id and k.lender_id = c.lender_id and k.revoked_at is null)
      order by c.id desc limit 300`,
    [s.lenderId]
  );

  return (
    <div className="wrap" style={{ paddingTop: 30 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>{s.name} — cases</h1>
        <LogoutButton />
      </div>
      <p className="muted">Only customers who chose and consented to share with your institution appear here.</p>
      <div className="tablewrap">
        <table>
          <thead><tr><th>Customer</th><th>Profile</th><th>Request</th><th>Status</th><th>Update</th></tr></thead>
          <tbody>
            {cases.length === 0 && <tr><td colSpan={5} className="muted">No cases yet.</td></tr>}
            {cases.map((c) => (
              <tr key={c.id}>
                <td><b>{c.full_name}</b><br />{c.phone}<br /><span className="muted">{c.email || ""}</span></td>
                <td className="muted">DOB {c.dob}<br />{c.city} {c.pincode}<br />{c.employment_type.replace("_", "-")} · {inr(c.monthly_income)}/mo</td>
                <td>{inr(c.loan_amount)}<br /><span className="muted">Approved {inr(c.approved_amount)}<br />Disbursed {inr(c.disbursed_amount)}</span></td>
                <td><span className="pill">{c.status.replace("_", " ")}</span><br /><span className="muted">{c.note}</span></td>
                <td style={{ minWidth: 170 }}><CaseForm id={c.id} status={c.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
