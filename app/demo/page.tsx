import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE } from "@/lib/site";

export const metadata = { title: "Try the demo" };

const DEMO_PASSWORD = "KiboDemo2026";

export default function Demo() {
  if (!SITE.demo) notFound();
  return (
    <div className="wrap page">
      <section className="pagehead">
        <p className="eyebrow">Demo</p>
        <h1>Try Kibo Money <b>end to end.</b></h1>
        <p className="lead">
          Everything here runs on fictional lenders and sample data, so you can walk through each journey safely. Codes
          that would normally arrive by SMS are shown on screen. Please don&apos;t enter real PAN, bank or income details.
        </p>
      </section>

      <div className="demo-grid">
        <div className="card">
          <h3>1. Customer journey</h3>
          <p className="muted">
            See your EMI, share a few details, verify your mobile, then switch on the lenders you choose. Each lender only
            sees you once you turn it on.
          </p>
          <p><Link className="btn" href="/apply">Start as a customer</Link></p>
        </div>
        <div className="card side-partner">
          <h3 style={{ color: "var(--brand)" }}>2. Channel partner (DSA)</h3>
          <p className="muted">
            Sign in as a demo partner to add a customer lead, send them a consent link, and track the case and payout.
          </p>
          <p>Email <code>partner.demo@example.com</code><br />Password <code>{DEMO_PASSWORD}</code></p>
          <p><Link className="btn" href="/login">Sign in as partner</Link> <Link className="btn ghost" href="/partners/join">New partner sign-up</Link></p>
        </div>
        <div className="card">
          <h3>3. Lender view</h3>
          <p className="muted">
            Sign in as a demo lender to see only the customers who switched that lender on, and update case status.
          </p>
          <p>Email <code>lender.alpha@example.com</code><br />Password <code>{DEMO_PASSWORD}</code></p>
          <p><Link className="btn ghost" href="/login">Sign in as lender</Link></p>
        </div>
        <div className="card">
          <h3>4. Free tools</h3>
          <p className="muted">The real loan cost calculator: flat vs reducing, fixed vs floating, and whether a no-cost EMI is free.</p>
          <p><Link className="btn ghost" href="/tools/loan-cost">Open the calculator</Link></p>
        </div>
      </div>
    </div>
  );
}
