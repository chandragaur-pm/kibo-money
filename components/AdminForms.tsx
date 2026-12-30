"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { formToObject, postJson } from "./LeadFields";

export function PartnerActions({ id, status, share }: { id: number; status: string; share: string }) {
  const router = useRouter();
  const [pct, setPct] = useState(share);
  const [err, setErr] = useState("");
  async function go(action: "approve" | "reject") {
    setErr("");
    const r = await postJson(`/api/admin/partners/${id}`, { action, share_pct: pct });
    if (!r.ok) return setErr(r.data.error || "Failed");
    router.refresh();
  }
  return (
    <div>
      <input value={pct} onChange={(e) => setPct(e.target.value)} style={{ width: 70 }} title="Partner share of lender payout, %" /> %{" "}
      {status !== "approved" && <button className="btn small" onClick={() => go("approve")}>Approve</button>}{" "}
      {status !== "rejected" && <button className="btn small danger" onClick={() => go("reject")}>Reject</button>}
      {err && <div className="err">{err}</div>}
    </div>
  );
}

export function VerifyToggles({ id, pan, gst, bank, hasGst }: { id: number; pan: boolean; gst: boolean; bank: boolean; hasGst: boolean }) {
  const router = useRouter();
  async function set(field: "pan" | "gst" | "bank", value: boolean) {
    await postJson(`/api/admin/partners/${id}`, { action: "verify", field, value });
    router.refresh();
  }
  const box = (field: "pan" | "gst" | "bank", label: string, v: boolean) => (
    <label className="check" style={{ margin: "2px 0" }}>
      <input type="checkbox" checked={v} onChange={(e) => set(field, e.target.checked)} /> <span>{label}</span>
    </label>
  );
  return (
    <div>
      {box("pan", "PAN checked", pan)}
      {hasGst && box("gst", "GST checked", gst)}
      {box("bank", "Bank ₹1 test passed", bank)}
    </div>
  );
}

export function LenderForm() {
  const router = useRouter();
  const [err, setErr] = useState("");
  return (
    <form
      className="card"
      onSubmit={async (e) => {
        e.preventDefault();
        setErr("");
        const form = e.currentTarget;
        const body = formToObject(form);
        const emp: string[] = [];
        if ((form.elements.namedItem("emp_sal") as HTMLInputElement).checked) emp.push("salaried");
        if ((form.elements.namedItem("emp_se") as HTMLInputElement).checked) emp.push("self_employed");
        body.employment_types = emp;
        const r = await postJson("/api/admin/lenders", body);
        if (!r.ok) return setErr(r.data.error || "Failed");
        form.reset();
        router.refresh();
      }}
    >
      <h3>Add a lender</h3>
      <p className="muted">Only add lenders you have a signed LSP agreement with.</p>
      <label>Lender name</label><input name="name" required />
      <div className="row">
        <div><label>Min amount ₹</label><input name="min_amount" type="number" required /></div>
        <div><label>Max amount ₹</label><input name="max_amount" type="number" required /></div>
      </div>
      <div className="row">
        <div><label>Min monthly income ₹</label><input name="min_income" type="number" required /></div>
        <div><label>Income multiplier (x)</label><input name="income_multiplier" type="number" step="0.5" defaultValue={8} required /></div>
      </div>
      <div className="row">
        <div><label>Min age</label><input name="min_age" type="number" defaultValue={21} /></div>
        <div><label>Max age</label><input name="max_age" type="number" defaultValue={60} /></div>
      </div>
      <div className="row">
        <div><label>Rate from % p.a.</label><input name="rate_min" type="number" step="0.1" required /></div>
        <div><label>Rate to % p.a.</label><input name="rate_max" type="number" step="0.1" required /></div>
      </div>
      <label>Payout to us (basis points of disbursal, 100 = 1%)</label>
      <input name="payout_bps" type="number" defaultValue={100} required />
      <label className="check"><input type="checkbox" name="emp_sal" defaultChecked /> Salaried</label>
      <label className="check"><input type="checkbox" name="emp_se" /> Self-employed</label>
      <label>Lender login email</label><input name="user_email" type="email" required />
      <label>Lender login password (10+ chars)</label><input name="user_password" type="password" minLength={10} required />
      {err && <div className="err">{err}</div>}
      <button className="btn">Add lender</button>
    </form>
  );
}
