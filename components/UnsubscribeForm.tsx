"use client";
import { useState } from "react";
import { postJson } from "@/components/LeadFields";

export default function UnsubscribeForm({ token }: { token: string }) {
  const [state, setState] = useState<"idle" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");
  if (!token) return <p className="muted">This unsubscribe link is incomplete. Use the link from your latest email.</p>;
  if (state === "done")
    return <div className="card"><h3>You&apos;re unsubscribed.</h3><p className="muted">You won&apos;t get the Kibo Money newsletter anymore. Changed your mind? Subscribe again from any page.</p></div>;
  return (
    <div className="card">
      <p>Stop receiving the Kibo Money newsletter?</p>
      {state === "error" && <div className="err">{msg}</div>}
      <button className="btn" onClick={async () => {
        const r = await postJson("/api/unsubscribe", { token });
        if (r.ok) setState("done"); else { setState("error"); setMsg(r.data.error || "Could not unsubscribe"); }
      }}>Unsubscribe</button>
    </div>
  );
}
