"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { postJson } from "./LeadFields";

export default function CaseForm({ id, status }: { id: number; status: string }) {
  const router = useRouter();
  const [err, setErr] = useState("");
  if (status === "withdrawn" || status === "disbursed") return <span className="muted">{status === "withdrawn" ? "Consent withdrawn" : "Closed"}</span>;

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setErr("");
        const f = new FormData(e.currentTarget);
        const body: Record<string, unknown> = { status: f.get("status") };
        if (f.get("approved_amount")) body.approved_amount = f.get("approved_amount");
        if (f.get("disbursed_amount")) body.disbursed_amount = f.get("disbursed_amount");
        if (f.get("note")) body.note = f.get("note");
        const r = await postJson(`/api/lender/cases/${id}`, body);
        if (!r.ok) return setErr(r.data.error || "Could not update");
        router.refresh();
      }}
    >
      <select name="status" defaultValue={status === "submitted" ? "in_review" : status}>
        <option value="in_review">In review</option>
        <option value="approved">Approved</option>
        <option value="rejected">Rejected</option>
        <option value="disbursed">Disbursed</option>
      </select>
      <input name="approved_amount" type="number" placeholder="Approved ₹" style={{ marginTop: 6 }} />
      <input name="disbursed_amount" type="number" placeholder="Disbursed ₹" style={{ marginTop: 6 }} />
      <input name="note" placeholder="Note" maxLength={300} style={{ marginTop: 6 }} />
      {err && <div className="err">{err}</div>}
      <button className="btn small" style={{ marginTop: 6 }}>Update</button>
    </form>
  );
}
