"use client";
import { useState } from "react";
import { postJson } from "@/components/LeadFields";

const PRODUCTS: [string, string][] = [
  ["personal_loan", "Personal loan"], ["business_loan", "Business loan"], ["home_loan", "Home loan"],
  ["lap", "Loan against property"], ["gold_loan", "Gold loan"], ["vehicle_loan", "Vehicle loan"], ["credit_card", "Credit card"],
];
const VOLUMES = ["Just starting", "Under ₹25 lakh", "₹25 lakh - ₹1 crore", "₹1 - ₹5 crore", "Over ₹5 crore"];

export default function PartnerSignup({ refCode, referrer }: { refCode?: string; referrer?: string }) {
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<string | null>(null);

  if (done)
    return (
      <div className="card">
        <h2 style={{ marginTop: 0 }}>Application received</h2>
        <p>
          Thank you. We&apos;ll verify your PAN, GST and bank details and call you within a few working days. Once
          approved, you can sign in and start adding leads.
        </p>
        <p className="muted">Your invite code (active after approval): <b>{done}</b></p>
        <a className="btn" href="/login">Go to sign in</a>
      </div>
    );

  return (
    <form
      className="card signup"
      onSubmit={async (e) => {
        e.preventDefault();
        setErr("");
        const fd = new FormData(e.currentTarget);
        const body: Record<string, unknown> = {};
        fd.forEach((v, k) => { if (k !== "products") body[k] = v; });
        body.products = fd.getAll("products");
        body.agree = fd.get("agree") === "on";
        setBusy(true);
        const r = await postJson("/api/partner/register", body);
        setBusy(false);
        if (!r.ok) return setErr(r.data.error || "Could not register");
        setDone(r.data.ref_code);
      }}
    >
      {refCode && <input type="hidden" name="ref" value={refCode} />}
      {referrer && <div className="notice">You were invited by <b>{referrer}</b>.</div>}

      <fieldset>
        <legend>1. About you</legend>
        <label>Full name</label>
        <input name="name" required autoComplete="name" />
        <div className="row">
          <div><label>Mobile</label><input name="phone" required inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} /></div>
          <div><label>Email</label><input name="email" type="email" required autoComplete="username" /></div>
        </div>
        <label>Password (10+ characters)</label>
        <input name="password" type="password" required minLength={10} autoComplete="new-password" />
      </fieldset>

      <fieldset>
        <legend>2. Your business</legend>
        <label>Business / firm name</label>
        <input name="business_name" required />
        <div className="row">
          <div>
            <label>You work as</label>
            <select name="partner_type" defaultValue="dsa">
              <option value="dsa">DSA</option>
              <option value="channel">Channel partner</option>
              <option value="connector">Connector / referrer</option>
            </select>
          </div>
          <div>
            <label>Business type</label>
            <select name="constitution" defaultValue="individual">
              <option value="individual">Individual</option>
              <option value="proprietorship">Proprietorship</option>
              <option value="partnership">Partnership firm</option>
              <option value="llp">LLP</option>
              <option value="company">Private / public company</option>
            </select>
          </div>
        </div>
        <div className="row">
          <div><label>PAN (business PAN for firms)</label><input name="pan" required maxLength={10} style={{ textTransform: "uppercase" }} /></div>
          <div><label>GSTIN (if registered)</label><input name="gstin" maxLength={15} style={{ textTransform: "uppercase" }} /></div>
        </div>
        <label>Office address</label>
        <input name="address" required />
        <div className="row">
          <div><label>City</label><input name="city" required /></div>
          <div><label>Pincode</label><input name="pincode" required inputMode="numeric" pattern="[0-9]{6}" maxLength={6} /></div>
        </div>
      </fieldset>

      <fieldset>
        <legend>3. Your work</legend>
        <label>Cities or districts you source from</label>
        <input name="cities_served" required placeholder="e.g. Bengaluru, Mysuru, Tumakuru" />
        <label>Products you source</label>
        <div className="chips">
          {PRODUCTS.map(([k, l]) => (
            <label key={k} className="chip"><input type="checkbox" name="products" value={k} defaultChecked={k === "personal_loan"} /> {l}</label>
          ))}
        </div>
        <div className="row">
          <div>
            <label>Monthly disbursal volume</label>
            <select name="monthly_volume" defaultValue={VOLUMES[0]}>{VOLUMES.map((v) => <option key={v}>{v}</option>)}</select>
          </div>
          <div><label>Years in loan sourcing</label><input name="years_experience" type="number" min={0} max={60} required defaultValue={0} /></div>
        </div>
      </fieldset>

      <fieldset>
        <legend>4. Payout bank account</legend>
        <p className="muted">Payouts go only to an account in your name or your business&apos;s name. We confirm it with a ₹1 test credit.</p>
        <label>Account holder name</label>
        <input name="bank_account_name" required />
        <div className="row">
          <div><label>Account number</label><input name="bank_account_no" required inputMode="numeric" pattern="[0-9]{9,18}" autoComplete="off" /></div>
          <div><label>Confirm account number</label><input name="bank_account_no_confirm" required inputMode="numeric" pattern="[0-9]{9,18}" autoComplete="off" onPaste={(e) => e.preventDefault()} /></div>
        </div>
        <label>IFSC</label>
        <input name="bank_ifsc" required maxLength={11} style={{ textTransform: "uppercase" }} />
      </fieldset>

      <fieldset>
        <legend>5. Agreement</legend>
        <p className="muted">
          We&apos;ll ask for KYC documents (PAN card, address proof, cancelled cheque and, for firms, registration
          papers) on a verification call. Don&apos;t upload or send them anywhere else.
        </p>
        <label className="check">
          <input type="checkbox" name="agree" required />
          <span>I have read and accept the <a href="/partners/agreement" target="_blank">Kibo Partner agreement</a>, including only submitting customers who have agreed to be contacted.</span>
        </label>
      </fieldset>

      {err && <div className="err">{err}</div>}
      <p><button className="btn" disabled={busy}>{busy ? "Submitting…" : "Submit application"}</button></p>
    </form>
  );
}
