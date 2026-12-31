import { q } from "@/lib/db";
import { requirePage } from "@/lib/auth";
import { maskPhone } from "@/lib/validation";
import PartnerLeadForm from "@/components/PartnerLeadForm";
import LogoutButton from "@/components/LogoutButton";
import InviteLink from "@/components/InviteLink";
import { SITE, acceptingApplications } from "@/lib/site";

export const dynamic = "force-dynamic";
const inr = (n: number | string | null) => (n === null ? "—" : "₹" + Number(n).toLocaleString("en-IN"));

export default async function PartnerHome() {
  const s = await requirePage("partner");
  const [partner] = await q<{ business_name: string; status: string; share_pct: string; ref_code: string | null; invited: string }>(
    "select business_name, status, share_pct, ref_code, (select count(*) from partners r where r.referred_by = p.id) invited from partners p where id = $1",
    [s.partnerId]
  );

  if (partner?.status !== "approved")
    return (
      <div className="wrap narrow side-partner" style={{ paddingTop: 40 }}>
        <h1>{partner?.status === "rejected" ? "Application not approved" : "Awaiting approval"}</h1>
        <p className="muted">
          {partner?.status === "rejected"
            ? "Your partner application was not approved. Contact support for details."
            : "Our team is reviewing your application. You will be able to add leads once approved."}
        </p>
        <LogoutButton />
      </div>
    );

  const leads = await q<{
    id: number; full_name: string; phone: string; loan_amount: number; status: string; created_at: string;
    phone_verified_at: string | null; lenders: string | null; disbursed: string | null; payout: string | null;
  }>(
    `select l.id, l.full_name, l.phone, l.loan_amount, l.status, l.created_at, l.phone_verified_at,
            (select string_agg(ln.name || ' (' || c.status || ')', ', ') from cases c join lenders ln on ln.id = c.lender_id where c.lead_id = l.id) as lenders,
            (select sum(disbursed_amount) from cases where lead_id = l.id) as disbursed,
            (select sum(partner_payout) from cases where lead_id = l.id) as payout
       from leads l where l.partner_id = $1 order by l.id desc limit 200`,
    [s.partnerId]
  );
  const totalPayout = leads.reduce((a, l) => a + Number(l.payout || 0), 0);
  const totalDisb = leads.reduce((a, l) => a + Number(l.disbursed || 0), 0);

  return (
    <div className="wrap side-partner" style={{ paddingTop: 30 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>{partner.business_name}</h1>
        <LogoutButton />
      </div>
      <div className="stats">
        <div className="stat"><span className="muted">Leads submitted</span><b>{leads.length}</b></div>
        <div className="stat"><span className="muted">Customers verified</span><b>{leads.filter((l) => l.phone_verified_at).length}</b></div>
        <div className="stat"><span className="muted">Disbursed</span><b>{inr(totalDisb)}</b></div>
        <div className="stat"><span className="muted">Your payout earned</span><b>{inr(totalPayout)}</b></div>
      </div>
      {partner.ref_code && (
        <div className="card invite">
          <div>
            <h3>Invite other DSAs</h3>
            <p className="muted">Share your link. Partners who join with it are tagged to you ({partner.invited} so far).</p>
          </div>
          <InviteLink url={`${SITE.baseUrl}/partners/join?ref=${partner.ref_code}`} />
        </div>
      )}
      <div className="grid two" style={{ alignItems: "start" }}>
        {acceptingApplications ? <PartnerLeadForm /> : (
          <div className="card">
            <h3>Add a lead</h3>
            <p className="muted">Lead submission opens when our first lending partner goes live. We&apos;ll email you the day it does. Meanwhile, your invite link above works now.</p>
          </div>
        )}
        <div>
          <h3>Your leads</h3>
          <div className="tablewrap">
            <table>
              <thead><tr><th>Customer</th><th>Status</th><th>Cases</th><th>Payout</th></tr></thead>
              <tbody>
                {leads.length === 0 && <tr><td colSpan={4} className="muted">No leads yet.</td></tr>}
                {leads.map((l) => (
                  <tr key={l.id}>
                    <td>{l.full_name}<br /><span className="muted">{maskPhone(l.phone)} · {inr(l.loan_amount)}</span></td>
                    <td><span className="pill">{l.phone_verified_at ? l.status : "awaiting customer"}</span></td>
                    <td className="muted">{l.lenders || "—"}</td>
                    <td>{inr(l.payout)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
