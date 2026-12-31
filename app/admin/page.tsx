import ComplaintStatus from "@/components/ComplaintStatus";
import { q } from "@/lib/db";
import { requirePage } from "@/lib/auth";
import { maskPhone } from "@/lib/validation";
import { PartnerActions, LenderForm, VerifyToggles } from "@/components/AdminForms";
import { maskAccount } from "@/lib/partner";
import LogoutButton from "@/components/LogoutButton";

export const dynamic = "force-dynamic";
const inr = (n: number | string | null) => (n === null ? "—" : "₹" + Number(n || 0).toLocaleString("en-IN"));

export default async function AdminHome() {
  await requirePage("admin");

  const [stats] = await q<{ leads: string; verified: string; shared: string; cases: string; disbursed: string; lender_payout: string; partner_payout: string }>(
    `select (select count(*) from leads) leads,
            (select count(*) from leads where phone_verified_at is not null) verified,
            (select count(*) from leads where status = 'shared') shared,
            (select count(*) from cases) cases,
            (select coalesce(sum(disbursed_amount),0) from cases) disbursed,
            (select coalesce(sum(lender_payout),0) from cases) lender_payout,
            (select coalesce(sum(partner_payout),0) from cases) partner_payout`
  );
  const partners = await q<{
    id: number; business_name: string; partner_type: string; city: string; phone: string; status: string; share_pct: string; leads: string;
    constitution: string | null; pan: string | null; gstin: string | null; monthly_volume: string | null; years_experience: number | null;
    cities_served: string | null; products: string[] | null; bank_account_no: string | null; bank_ifsc: string | null; ref_code: string | null;
    referrer: string | null; verified_pan: boolean; verified_gst: boolean; verified_bank: boolean;
  }>(
    `select p.id, p.business_name, p.partner_type, p.city, p.phone, p.status, p.share_pct,
            p.constitution, p.pan, p.gstin, p.monthly_volume, p.years_experience, p.cities_served, p.products,
            p.bank_account_no, p.bank_ifsc, p.ref_code, r.business_name referrer, p.verified_pan, p.verified_gst, p.verified_bank,
            (select count(*) from leads where partner_id = p.id) leads
       from partners p left join partners r on r.id = p.referred_by
      order by (p.status = 'pending') desc, p.id desc`
  );
  const [lists] = await q<{ wl_borrower: string; wl_partner: string; wl_lender: string; subs: string; unsubs: string }>(
    `select (select count(*) from waitlist where kind='borrower') wl_borrower,
            (select count(*) from waitlist where kind='partner') wl_partner,
            (select count(*) from waitlist where kind='lender') wl_lender,
            (select count(*) from subscribers where status='active') subs,
            (select count(*) from subscribers where status='unsubscribed') unsubs`
  );
  const complaints = await q<{ id: number; ref: string; topic: string; name: string; email: string; phone: string | null; message: string; status: string; created_at: string }>(
    "select id, ref, topic, name, email, phone, message, status, created_at from complaints order by (status = 'resolved'), id desc limit 200"
  );
  const subscribers = await q<{ email: string; status: string; source: string | null; created_at: string }>(
    "select email, status, source, created_at from subscribers order by id desc limit 200"
  );
  const waitlist = await q<{ kind: string; name: string; phone: string | null; email: string | null; city: string | null; organisation: string | null; org_type: string | null; note: string | null; details: { designation: string; site: string; rbi_reg: string; states: string; integration: string; products: string[] } | null; created_at: string }>(
    "select kind, name, phone, email, city, organisation, org_type, note, details, created_at from waitlist order by id desc limit 200"
  );
  const lenders = await q<{ id: number; name: string; min_amount: number; max_amount: number; rate_min: string; rate_max: string; payout_bps: number; cases: string }>(
    `select l.*, (select count(*) from cases where lender_id = l.id) cases from lenders l order by id`
  );
  const leads = await q<{ id: number; full_name: string; phone: string; source: string; status: string; loan_amount: number; created_at: string; business_name: string | null }>(
    `select l.id, l.full_name, l.phone, l.source, l.status, l.loan_amount, l.created_at, p.business_name
       from leads l left join partners p on p.id = l.partner_id order by l.id desc limit 100`
  );

  return (
    <div className="wrap" style={{ paddingTop: 30 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Admin</h1>
        <LogoutButton />
      </div>
      <div className="stats">
        <div className="stat"><span className="muted">Leads</span><b>{stats.leads}</b></div>
        <div className="stat"><span className="muted">Phone verified</span><b>{stats.verified}</b></div>
        <div className="stat"><span className="muted">Shared with lenders</span><b>{stats.shared}</b></div>
        <div className="stat"><span className="muted">Cases</span><b>{stats.cases}</b></div>
        <div className="stat"><span className="muted">Disbursed</span><b>{inr(stats.disbursed)}</b></div>
        <div className="stat"><span className="muted">Revenue (lender payouts)</span><b>{inr(stats.lender_payout)}</b></div>
        <div className="stat"><span className="muted">Owed to partners</span><b>{inr(stats.partner_payout)}</b></div>
      </div>

      <h2>Partners</h2>
      <div className="tablewrap">
        <table>
          <thead><tr><th>Business</th><th>Type / city</th><th>KYC &amp; payout</th><th>Checks</th><th>Leads</th><th>Status</th><th>Share & action</th></tr></thead>
          <tbody>
            {partners.length === 0 && <tr><td colSpan={7} className="muted">No partners yet.</td></tr>}
            {partners.map((p) => (
              <tr key={p.id}>
                <td>
                  <b>{p.business_name}</b><br />
                  <span className="muted">{p.phone}{p.ref_code ? ` · code ${p.ref_code}` : ""}</span>
                  {p.referrer && <><br /><span className="muted">Invited by {p.referrer}</span></>}
                </td>
                <td>
                  {p.partner_type} · {p.constitution || "—"}<br />
                  <span className="muted">{p.city}{p.cities_served ? ` → ${p.cities_served}` : ""}</span><br />
                  <span className="muted">{p.monthly_volume || ""}{p.years_experience != null ? ` · ${p.years_experience} yrs` : ""}</span>
                  {p.products?.length ? <><br /><span className="muted">{p.products.join(", ").replace(/_/g, " ")}</span></> : null}
                </td>
                <td>
                  PAN {p.pan || "—"}<br />
                  GST {p.gstin || "none"}<br />
                  <span className="muted">A/c {maskAccount(p.bank_account_no)} · {p.bank_ifsc || "—"}</span>
                </td>
                <td><VerifyToggles id={p.id} pan={p.verified_pan} gst={p.verified_gst} bank={p.verified_bank} hasGst={!!p.gstin} /></td>
                <td>{p.leads}</td>
                <td><span className={`pill ${p.status === "approved" ? "green" : p.status === "pending" ? "amber" : "red"}`}>{p.status}</span></td>
                <td><PartnerActions id={p.id} status={p.status} share={p.share_pct} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Complaints</h2>
      <p className="muted">Open {complaints.filter((c) => c.status !== "resolved").length} · Reply by email within 7 working days, quoting the reference number.</p>
      <div className="tablewrap">
        <table>
          <thead><tr><th>Reference</th><th>From</th><th>Complaint</th><th>Received</th><th>Status</th></tr></thead>
          <tbody>
            {complaints.length === 0 && <tr><td colSpan={5} className="muted">No complaints.</td></tr>}
            {complaints.map((c) => (
              <tr key={c.id}>
                <td><b>{c.ref}</b></td>
                <td>{c.name}<br /><a href={`mailto:${c.email}?subject=${encodeURIComponent(`Your complaint ${c.ref}`)}`}>{c.email}</a>{c.phone ? <><br />{c.phone}</> : null}</td>
                <td><b>{c.topic}</b><br /><span style={{ whiteSpace: "pre-wrap" }}>{c.message}</span></td>
                <td>{new Date(c.created_at).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata" })}</td>
                <td><ComplaintStatus id={Number(c.id)} status={c.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Waitlist</h2>
      <p className="muted">
        Borrowers {lists.wl_borrower} · DSA partners {lists.wl_partner} · Lenders {lists.wl_lender} ·{" "}
        <a href="/api/admin/export?type=waitlist">Download CSV</a>
      </p>
      <div className="tablewrap">
        <table>
          <thead><tr><th>Type</th><th>Name</th><th>Contact</th><th>City / organisation</th><th>Joined</th></tr></thead>
          <tbody>
            {waitlist.length === 0 && <tr><td colSpan={5} className="muted">Nobody yet.</td></tr>}
            {waitlist.map((w, i) => (
              <tr key={i}>
                <td>{w.kind}</td>
                <td>{w.name || "—"}</td>
                <td>{w.phone ? maskPhone(w.phone) : ""}{w.email ? ` ${w.email}` : ""}</td>
                <td>
                  {w.kind === "lender" ? `${w.organisation} (${w.org_type})` : w.city || ""}
                  {w.kind === "lender" && (w.details || w.note) && (
                    <details>
                      <summary>Details</summary>
                      {w.details && (<>
                        Role: {w.details.designation}<br />Website: {w.details.site}<br />RBI reg: {w.details.rbi_reg || "not given"}<br />
                        Products: {w.details.products.join(", ")}<br />Serves: {w.details.states || "not given"}<br />Cases by: {w.details.integration}<br />
                      </>)}
                      {w.note && <>Note: {w.note}</>}
                    </details>
                  )}
                </td>
                <td>{new Date(w.created_at).toLocaleDateString("en-IN")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Newsletter subscribers</h2>
      <p className="muted">Active {lists.subs} · Unsubscribed {lists.unsubs} · <a href="/api/admin/export?type=subscribers">Download CSV</a></p>
      <div className="tablewrap">
        <table>
          <thead><tr><th>Email</th><th>Status</th><th>Signed up from</th><th>Date</th></tr></thead>
          <tbody>
            {subscribers.length === 0 && <tr><td colSpan={4} className="muted">No subscribers yet.</td></tr>}
            {subscribers.map((x) => (
              <tr key={x.email}>
                <td>{x.email}</td><td>{x.status}</td><td>{x.source || ""}</td>
                <td>{new Date(x.created_at).toLocaleDateString("en-IN")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Lenders</h2>
      <div className="grid two" style={{ alignItems: "start" }}>
        <div className="tablewrap">
          <table>
            <thead><tr><th>Lender</th><th>Amount</th><th>Rate</th><th>Payout</th><th>Cases</th></tr></thead>
            <tbody>
              {lenders.map((l) => (
                <tr key={l.id}>
                  <td>{l.name}</td>
                  <td>{inr(l.min_amount)}–{inr(l.max_amount)}</td>
                  <td>{l.rate_min}–{l.rate_max}%</td>
                  <td>{(l.payout_bps / 100).toFixed(2)}%</td>
                  <td>{l.cases}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <LenderForm />
      </div>

      <h2>Recent leads</h2>
      <div className="tablewrap">
        <table>
          <thead><tr><th>#</th><th>Customer</th><th>Source</th><th>Amount</th><th>Status</th></tr></thead>
          <tbody>
            {leads.map((l) => (
              <tr key={l.id}>
                <td>{l.id}</td>
                <td>{l.full_name}<br /><span className="muted">{maskPhone(l.phone)}</span></td>
                <td>{l.source === "partner" ? l.business_name : "Direct"}</td>
                <td>{inr(l.loan_amount)}</td>
                <td><span className="pill">{l.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
