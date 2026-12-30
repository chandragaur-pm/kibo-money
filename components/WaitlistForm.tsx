"use client";
import { useState } from "react";
import { formToObject, postJson } from "@/components/LeadFields";

export default function WaitlistForm({ kind, source }: { kind: "borrower" | "lender"; source?: string }) {
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);
  if (done)
    return (
      <div className="card">
        <h3>You&apos;re on the list.</h3>
        <p className="muted">
          {kind === "borrower"
            ? "We'll send you one SMS when Kibo Money opens in your city. No spam, and we won't share your number with anyone."
            : "Thank you. Our partnerships team will write to you within a few working days."}
        </p>
      </div>
    );
  return (
    <form
      className="card"
      onSubmit={async (e) => {
        e.preventDefault();
        setErr("");
        const r = await postJson("/api/waitlist", { ...formToObject(e.currentTarget), kind, source });
        if (!r.ok) return setErr(r.data.error || "Could not join");
        setDone(true);
      }}
    >
      <label>{kind === "lender" ? "Your name" : "Name"}</label>
      <input name="name" required />
      {kind === "borrower" ? (
        <div className="row">
          <div>
            <label>Mobile</label>
            <input name="phone" required inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} />
          </div>
          <div>
            <label>City</label>
            <input name="city" required />
          </div>
        </div>
      ) : (
        <>
          <div className="row">
            <div>
              <label>Organisation</label>
              <input name="organisation" required />
            </div>
            <div>
              <label>Type</label>
              <select name="org_type" defaultValue="nbfc">
                <option value="bank">Bank</option>
                <option value="sfb">Small finance bank</option>
                <option value="nbfc">NBFC</option>
                <option value="aggregator">Loan aggregator / marketplace</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
          <div className="row">
            <div>
              <label>Work email</label>
              <input name="email" type="email" required />
            </div>
            <div>
              <label>Mobile (optional)</label>
              <input name="phone" inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} />
            </div>
          </div>
        </>
      )}
      <label>{kind === "borrower" ? "What do you need a loan for? (optional)" : "Products and segments you lend to (optional)"}</label>
      <textarea name="note" rows={2} maxLength={kind === "borrower" ? 300 : 500} />
      {err && <div className="err">{err}</div>}
      <p><button className="btn">{kind === "borrower" ? "Join the waitlist" : "Start a conversation"}</button></p>
      {kind === "borrower" && (
        <p className="muted">We&apos;ll only use your number to tell you when we launch. Read our <a href="/privacy">privacy policy</a>.</p>
      )}
    </form>
  );
}
