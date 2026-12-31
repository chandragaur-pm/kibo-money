"use client";
import { SITE } from "@/lib/site";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import LeadFields, { formToObject, postJson } from "@/components/LeadFields";
import { PLATFORM_CONSENT_TEXT } from "@/lib/consent";

function ApplyForm() {
  const router = useRouter();
  const sp = useSearchParams();
  const a = Number(sp.get("amount"));
  const amt = a >= 10000 && a <= 5000000 ? a : undefined;
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const body = { ...formToObject(e.currentTarget), consent: (e.currentTarget.elements.namedItem("consent") as HTMLInputElement).checked };
    const r = await postJson("/api/apply", body);
    setBusy(false);
    if (!r.ok) return setError(r.data.error || "Something went wrong");
    if (r.data.devOtp) sessionStorage.setItem("devOtp", r.data.devOtp);
    router.push(`/l/${r.data.token}`);
  }

  return (
    <div className="wrap narrow" style={{ paddingTop: 36 }}>
      <h1>Check your eligibility</h1>
      <p className="muted">Takes about two minutes. We will not ask for PAN, Aadhaar or bank login.</p>
      <form className="card" onSubmit={submit}>
        <LeadFields defaultAmount={amt} />
        <label className="check">
          <input type="checkbox" name="consent" required />
          <span>{PLATFORM_CONSENT_TEXT}</span>
        </label>
        {error && <div className="err">{error}</div>}
        <button className="btn" disabled={busy}>{busy ? "Please wait…" : "Verify mobile & see offers"}</button>
      </form>
      <p className="fine" style={{ marginTop: 16 }}>
        Questions about applying? Write to <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a>.
      </p>
    </div>
  );
}

export default function Apply() {
  return (
    <Suspense fallback={null}>
      <ApplyForm />
    </Suspense>
  );
}
