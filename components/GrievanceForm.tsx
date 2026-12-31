"use client";
import { useState } from "react";
import { formToObject, postJson } from "@/components/LeadFields";
import { COMPLAINT_TOPICS } from "@/lib/complaints";

export default function GrievanceForm({ days }: { days: string }) {
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [ref, setRef] = useState("");
  if (ref)
    return (
      <div className="card" role="status">
        <h3>We have your complaint.</h3>
        <p>Your reference number is <b>{ref}</b>. Please save it.</p>
        <p className="muted">We&apos;ll reply to your email within {days}.</p>
      </div>
    );
  return (
    <form
      className="card"
      onSubmit={async (e) => {
        e.preventDefault();
        setErr(""); setBusy(true);
        const r = await postJson("/api/grievance", formToObject(e.currentTarget));
        setBusy(false);
        if (!r.ok) return setErr(r.data.error || "Could not send. Please try again.");
        setRef(r.data.ref);
      }}
    >
      <h3>Raise a complaint</h3>
      <label htmlFor="gr-topic">What is it about?</label>
      <select id="gr-topic" name="topic" required defaultValue="">
        <option value="" disabled>Choose one</option>
        {COMPLAINT_TOPICS.map((t) => <option key={t}>{t}</option>)}
      </select>
      <div className="row">
        <div><label htmlFor="gr-name">Your name</label><input id="gr-name" name="name" required maxLength={80} autoComplete="name" /></div>
        <div><label htmlFor="gr-email">Email</label><input id="gr-email" name="email" type="email" required maxLength={120} autoComplete="email" /></div>
      </div>
      <label htmlFor="gr-phone">Mobile (optional)</label>
      <input id="gr-phone" name="phone" inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} title="10-digit Indian mobile number" />
      <label htmlFor="gr-msg">What happened?</label>
      <textarea id="gr-msg" name="message" rows={5} required minLength={10} maxLength={2000} placeholder="Please don't include OTPs, passwords, PAN, Aadhaar or bank details" />
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" />
      {err && <div className="err" role="alert">{err}</div>}
      <p><button className="btn" disabled={busy}>{busy ? "Sending…" : "Send complaint"}</button></p>
    </form>
  );
}
