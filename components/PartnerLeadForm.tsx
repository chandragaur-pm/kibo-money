"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import LeadFields, { formToObject, postJson } from "./LeadFields";

export default function PartnerLeadForm() {
  const router = useRouter();
  const [err, setErr] = useState("");
  const [link, setLink] = useState("");

  return (
    <form
      className="card"
      onSubmit={async (e) => {
        e.preventDefault();
        setErr(""); setLink("");
        const form = e.currentTarget;
        const body = { ...formToObject(form), customer_informed: (form.elements.namedItem("customer_informed") as HTMLInputElement).checked };
        const r = await postJson("/api/partner/leads", body);
        if (!r.ok) return setErr(r.data.error || "Could not submit");
        setLink(r.data.link);
        form.reset();
        router.refresh();
      }}
    >
      <h3>Add a customer lead</h3>
      <p className="muted">
        The customer gets an SMS link to verify their number, choose lenders and give consent. Nothing is shared with
        any lender until they do.
      </p>
      <LeadFields />
      <label className="check">
        <input type="checkbox" name="customer_informed" required />
        <span>I confirm the customer knows I am submitting their details and will receive a consent link by SMS.</span>
      </label>
      {err && <div className="err">{err}</div>}
      {link && (
        <div className="okmsg">
          Lead added. Consent link (also sent by SMS): <a href={link}>{link}</a>
        </div>
      )}
      <button className="btn">Submit lead</button>
    </form>
  );
}
