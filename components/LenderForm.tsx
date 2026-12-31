"use client";
import { useState } from "react";
import { postJson } from "@/components/LeadFields";

const PRODUCTS = ["Personal loan", "Business loan", "Gold loan", "Loan against property", "Two-wheeler or vehicle loan", "Credit card or EMI card", "Other"];

export default function LenderForm({ source }: { source: string }) {
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  if (done)
    return (
      <div className="card" role="status">
        <h3>Thank you. We have your details.</h3>
        <p className="muted">We&apos;ll write to your work email with next steps: a short call, due diligence on both sides, then a lending service provider agreement.</p>
      </div>
    );
  return (
    <form
      className="card lender-form"
      onSubmit={async (e) => {
        e.preventDefault();
        setErr("");
        const fd = new FormData(e.currentTarget);
        const v = (k: string) => String(fd.get(k) || "").trim();
        const products = fd.getAll("products").map(String);
        if (!products.length) return setErr("Choose at least one product you lend for.");
        setBusy(true);
        const r = await postJson("/api/waitlist", {
          kind: "lender", source, name: v("name"), email: v("email"), phone: v("phone"), organisation: v("organisation"),
          org_type: v("org_type"), note: v("note"), website: v("website"),
          details: { designation: v("designation"), site: v("site"), rbi_reg: v("rbi_reg"), states: v("states"), integration: v("integration"), products },
        });
        setBusy(false);
        if (!r.ok) return setErr(r.data.error || "Could not send. Please try again.");
        setDone(true);
      }}
    >
      <h3>Become a lending partner</h3>
      <div className="row">
        <div><label htmlFor="lf-org">Organisation</label><input id="lf-org" name="organisation" required maxLength={120} /></div>
        <div>
          <label htmlFor="lf-type">Type</label>
          <select id="lf-type" name="org_type" defaultValue="nbfc">
            <option value="nbfc">NBFC</option>
            <option value="bank">Bank</option>
            <option value="sfb">Small finance bank</option>
            <option value="aggregator">Loan aggregator / marketplace</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>
      <div className="row">
        <div><label htmlFor="lf-rbi">RBI registration no. (if you have one)</label><input id="lf-rbi" name="rbi_reg" maxLength={60} /></div>
        <div><label htmlFor="lf-site">Company website</label><input id="lf-site" name="site" required maxLength={160} placeholder="example.com" /></div>
      </div>
      <div className="row">
        <div><label htmlFor="lf-name">Your name</label><input id="lf-name" name="name" required maxLength={80} autoComplete="name" /></div>
        <div><label htmlFor="lf-des">Your role</label><input id="lf-des" name="designation" required maxLength={80} /></div>
      </div>
      <div className="row">
        <div><label htmlFor="lf-email">Work email</label><input id="lf-email" name="email" type="email" required maxLength={120} autoComplete="email" /></div>
        <div><label htmlFor="lf-phone">Mobile (optional)</label><input id="lf-phone" name="phone" inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} title="10-digit Indian mobile number" /></div>
      </div>
      <fieldset>
        <legend>What do you lend for?</legend>
        <div className="lf-checks">
          {PRODUCTS.map((p) => (<label key={p}><input type="checkbox" name="products" value={p} /> {p}</label>))}
        </div>
      </fieldset>
      <div className="row">
        <div><label htmlFor="lf-states">States or cities you serve</label><input id="lf-states" name="states" maxLength={200} placeholder="e.g. All India, or Karnataka and Tamil Nadu" /></div>
        <div>
          <label htmlFor="lf-int">How would you like to receive cases?</label>
          <select id="lf-int" name="integration" defaultValue="Not sure yet">
            <option>Not sure yet</option><option>Kibo lender portal</option><option>API</option>
          </select>
        </div>
      </div>
      <label htmlFor="lf-note">Anything else? (optional)</label>
      <textarea id="lf-note" name="note" rows={3} maxLength={500} placeholder="Loan sizes, borrower profile, minimum score, timelines" />
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" />
      {err && <div className="err" role="alert">{err}</div>}
      <p><button className="btn" disabled={busy}>{busy ? "Sending…" : "Send details"}</button></p>
      <p className="muted">We use these details only to discuss a partnership. <a href="/privacy">Privacy</a></p>
    </form>
  );
}
