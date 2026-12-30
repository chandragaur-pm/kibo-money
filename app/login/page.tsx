"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { postJson } from "@/components/LeadFields";

export default function Login() {
  const router = useRouter();
  const [err, setErr] = useState("");
  return (
    <div className="wrap narrow" style={{ paddingTop: 40 }}>
      <h1>Sign in</h1>
      <p className="muted">For partners, lenders and the Kibo team. Customers use the link they received by SMS.</p>
      <form
        className="card"
        onSubmit={async (e) => {
          e.preventDefault();
          setErr("");
          const f = new FormData(e.currentTarget);
          const r = await postJson("/api/auth/login", { email: f.get("email"), password: f.get("password") });
          if (!r.ok) return setErr(r.data.error || "Could not sign in");
          router.push(r.data.redirect);
          router.refresh();
        }}
      >
        <label>Email</label>
        <input name="email" type="email" required autoComplete="username" />
        <label>Password</label>
        <input name="password" type="password" required autoComplete="current-password" />
        {err && <div className="err">{err}</div>}
        <p><button className="btn">Sign in</button></p>
        <p className="muted">New DSA or channel partner? <a href="/partners/join">Register here</a>.</p>
      </form>
    </div>
  );
}
