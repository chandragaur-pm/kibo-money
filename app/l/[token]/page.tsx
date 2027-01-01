"use client";
import { use, useCallback, useEffect, useState } from "react";
import { postJson } from "@/components/LeadFields";

type Offer = {
  lender_id: number; lender_name: string; indicative_amount: number;
  rate_min: number; rate_max: number; tenure_min: number; tenure_max: number; consent_text: string;
};
type Data = {
  name: string; phone: string; status: string; loan_amount: number;
  has_platform_consent: boolean; platform_consent_text: string;
  eligible?: Offer[]; ineligible?: { lender_id: number; lender_name: string; reason: string }[];
  shared?: { lender_id: number; lender_name: string; status: string }[];
};

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

export default function LeadPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = use(params);
  const [d, setD] = useState<Data | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [code, setCode] = useState("");
  const [consent, setConsent] = useState(false);
  const [picked, setPicked] = useState<number[]>([]);
  const [otpSent, setOtpSent] = useState(false);
  const [devOtp, setDevOtp] = useState("");

  const load = useCallback(async () => {
    const r = await fetch(`/api/l/${token}`);
    if (r.status === 404) return setNotFound(true);
    setD(await r.json());
  }, [token]);

  useEffect(() => {
    load();
    const dv = sessionStorage.getItem("devOtp");
    if (dv) { setDevOtp(dv); setOtpSent(true); }
  }, [load]);

  if (notFound) return <div className="wrap narrow" style={{ paddingTop: 40 }}><h1>Link not found</h1><p className="muted">Check the link you received.</p></div>;
  if (!d) return <div className="wrap narrow" style={{ paddingTop: 40 }}>Loading…</div>;

  async function act(path: string, body: unknown, after?: () => void) {
    setErr(""); setMsg("");
    const r = await postJson(`/api/l/${token}/${path}`, body);
    if (!r.ok) { setErr(r.data.error || "Something went wrong"); return r; }
    after?.();
    return r;
  }

  if (d.status === "withdrawn")
    return <div className="wrap narrow" style={{ paddingTop: 40 }}><h1>Request withdrawn</h1><p className="muted">Your consent has been withdrawn. Lenders that already received your details handle them under their own privacy policy; contact them directly to request deletion.</p></div>;

  const verified = d.eligible !== undefined;

  return (
    <div className="wrap narrow" style={{ paddingTop: 36 }}>
      <h1>Hi {d.name.split(" ")[0]}</h1>
      <p className="muted">Loan request for {inr(d.loan_amount)} · mobile {d.phone}</p>

      {!verified && (
        <div className="card">
          <h3>Verify your mobile number</h3>
          {!d.has_platform_consent && (
            <label className="check">
              <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
              <span>{d.platform_consent_text}</span>
            </label>
          )}
          {!otpSent ? (
            <button className="btn" disabled={!d.has_platform_consent && !consent}
              onClick={async () => {
                const r = await act("otp", { consent: d.has_platform_consent ? undefined : true }, () => setOtpSent(true));
                if (r?.ok && r.data.devOtp) setDevOtp(r.data.devOtp);
              }}>Send code to my mobile</button>
          ) : (
            <>
              <p className="muted">Enter the 6-digit code sent to {d.phone}.</p>
              {devOtp && <div className="notice">Demo site: your code is <b>{devOtp}</b>. On the live service it arrives by SMS.</div>}
              <label>Verification code</label>
              <input value={code} onChange={(e) => setCode(e.target.value)} inputMode="numeric" maxLength={6} />
              <p>
                <button className="btn" onClick={() => act("verify", { code }, () => { sessionStorage.removeItem("devOtp"); load(); })}>Verify & see offers</button>{" "}
                <button className="btn ghost small" onClick={async () => { const r = await act("otp", {}); if (r?.ok) { setMsg("A new code was sent"); if (r.data.devOtp) setDevOtp(r.data.devOtp); } }}>Resend</button>
              </p>
            </>
          )}
          {err && <div className="err">{err}</div>}
          {msg && <div className="okmsg">{msg}</div>}
        </div>
      )}

      {verified && (
        <>
          {d.shared && d.shared.length > 0 && (
            <div className="card">
              <h3>Your Kibo log</h3><p className="muted">Lenders that can see your details right now.</p>
              {d.shared.map((s) => (
                <p key={s.lender_id}>
                  <b>{s.lender_name}</b> <span className="pill">{s.status.replace("_", " ")}</span>{" "}
                  <button className="btn ghost small" onClick={() => act("revoke", { lender_id: s.lender_id }, load)}>Withdraw consent</button>
                </p>
              ))}
              <p className="muted">The lender will contact you. Final approval, rate and terms are decided by the lender.</p>
            </div>
          )}

          <h2>Offers you may qualify for</h2>
          <p className="muted">Ordered by lowest starting rate, nothing else. Switch on the lenders you want; nothing is shared until you confirm.</p>
          {d.eligible!.length === 0 && <div className="card">No partner lender matches your profile right now.</div>}
          {d.eligible!.map((o) => {
            const already = d.shared?.some((s) => s.lender_id === o.lender_id);
            const on = already || picked.includes(o.lender_id);
            return (
              <label key={o.lender_id} className={"offer" + (on ? " on" : "")} style={{ fontWeight: 400, margin: "10px 0" }}>
                <span>
                  <b>{o.lender_name}</b>
                  <small>Up to {inr(o.indicative_amount)} · from {o.rate_min}% p.a. · {o.tenure_min}-{o.tenure_max} months</small>
                </span>
                <input type="checkbox" className="switch" aria-label={`Share my details with ${o.lender_name}`} disabled={already} checked={on}
                  onChange={(e) => setPicked(e.target.checked ? [...picked, o.lender_id] : picked.filter((x) => x !== o.lender_id))} />
              </label>
            );
          })}

          {picked.length > 0 && (
            <div className="card">
              <h3>Confirm what you are sharing</h3>
              {d.eligible!.filter((o) => picked.includes(o.lender_id)).map((o) => (
                <p key={o.lender_id} className="muted">{o.consent_text}</p>
              ))}
              <label className="check">
                <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
                <span>I have read and agree to the statement(s) above.</span>
              </label>
              <button className="btn" disabled={!consent}
                onClick={() => act("share", { lender_ids: picked, consent: true }, () => { setPicked([]); setConsent(false); load(); })}>
                Share with {picked.length} lender{picked.length > 1 ? "s" : ""}
              </button>
              {err && <div className="err">{err}</div>}
            </div>
          )}

          {d.ineligible && d.ineligible.length > 0 && (
            <>
              <h2>Lenders whose criteria you do not currently meet</h2>
              {d.ineligible.map((i) => <p key={i.lender_id} className="muted">{i.lender_name} - {i.reason}</p>)}
            </>
          )}

          <hr style={{ margin: "30px 0", border: 0, borderTop: "1px solid var(--line)" }} />
          <p className="muted">
            Want to stop? <button className="btn ghost small" onClick={() => { if (window.confirm("Withdraw all consent and close this request?")) act("revoke", {}, load); }}>Withdraw all consent</button>
          </p>
        </>
      )}
    </div>
  );
}
