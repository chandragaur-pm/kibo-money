"use client";
import { useState } from "react";
import { postJson } from "@/components/LeadFields";

type Mode = "borrower" | "partner" | "newsletter";

const COPY: Record<Mode, { title: string; text: string; button: string; done: string; doneText: string }> = {
  borrower: {
    title: "Join the waitlist",
    text: "Enter your email and we will inform you when loan applications open.",
    button: "Join the waitlist",
    done: "You have joined the waitlist",
    doneText: "We will email you when applications open. We do not share your email with anyone.",
  },
  partner: {
    title: "Get partner launch updates",
    text: "Not ready to register now? Leave your email and we will inform you when lead submission starts.",
    button: "Notify me",
    done: "Thank you. We have added your email.",
    doneText: "We will email you when Kibo Partners opens for lead submission.",
  },
  newsletter: {
    title: "The Kibo Money newsletter",
    text: "Simple guides on loans, EMI and credit score. Not more than one email in two weeks.",
    button: "Subscribe",
    done: "You have subscribed",
    doneText: "You will get our next newsletter by email. You can unsubscribe at any time.",
  },
};

export default function EmailCapture({
  mode, source, variant = "card", title, text,
}: { mode: Mode; source: string; variant?: "card" | "inline" | "plain"; title?: string; text?: string }) {
  const c = COPY[mode];
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const wrap = variant === "card" ? "card email-capture" : `email-capture ${variant}`;

  if (done)
    return (
      <div className={wrap} role="status">
        <h3>{c.done}</h3>
        <p className="muted">{c.doneText}</p>
      </div>
    );

  return (
    <form
      className={wrap}
      onSubmit={async (e) => {
        e.preventDefault();
        setErr("");
        setBusy(true);
        const f = e.currentTarget;
        const email = (f.elements.namedItem("email") as HTMLInputElement).value;
        const website = (f.elements.namedItem("website") as HTMLInputElement).value;
        const nl = f.elements.namedItem("newsletter") as HTMLInputElement | null;
        const r =
          mode === "newsletter"
            ? await postJson("/api/subscribe", { email, source, website })
            : await postJson("/api/waitlist", { kind: mode, email, source, website, newsletter: !!nl?.checked });
        setBusy(false);
        if (!r.ok) return setErr(r.data.error || "Something went wrong. Please try again.");
        setDone(true);
      }}
    >
      {variant !== "inline" && <h3>{title || c.title}</h3>}
      {variant !== "inline" && <p className="muted">{text || c.text}</p>}
      {variant === "inline" && <p className="ec-label">{title || c.title}</p>}
      <div className="ec-row">
        <label className="sr-only" htmlFor={`ec-${source}`}>Email address</label>
        <input id={`ec-${source}`} name="email" type="email" required placeholder="you@example.com" autoComplete="email" maxLength={120} />
        <button className="btn" disabled={busy}>{busy ? "Please wait..." : c.button}</button>
      </div>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" />
      {mode !== "newsletter" && (
        <label className="ec-check">
          <input type="checkbox" name="newsletter" /> Also send me the Kibo Money newsletter
        </label>
      )}
      {err && <div className="err">{err}</div>}
      <p className="ec-fine">We use your email only for this. You can unsubscribe at any time. <a href="/privacy">Privacy</a></p>
    </form>
  );
}
