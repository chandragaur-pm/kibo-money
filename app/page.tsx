import Link from "next/link";
import LaunchStatus from "@/components/LaunchStatus";
import Meter from "@/components/Meter";
import NoteArt from "@/components/NoteArt";
import Cta from "@/components/Cta";
import { SITE } from "@/lib/site";
import { q } from "@/lib/db";

export const dynamic = "force-dynamic";

async function startingRate(): Promise<number> {
  try {
    const r = await q<{ r: string | null }>("select min(rate_min)::text as r from lenders where active");
    const v = r[0]?.r ? Number(r[0].r) : NaN;
    return Number.isFinite(v) && v > 0 ? v : 12;
  } catch {
    return 12;
  }
}

export default async function Home() {
  const rate = await startingRate();
  return (
    <div className="wrap">
      <section className="hero">
        <div className="herogrid">
          <div>
            <h1>Every story deserves <b>credit.</b></h1>
            <p className="story">
              <i>Kibo</i> means hope in Japanese. If banks have passed you by, with a thin credit history, irregular
              income or a first loan, we help you find lenders who will take a fair look.
            </p>
            <p>
              Slide to see your EMI first. You pick each lender, only they see your details, and you can change your
              mind anytime. Lenders make the final decision on every loan.
            </p>
            <p>
              <Cta />{" "}
              <Link className="btn ghost" href="/partners/join">I am a DSA / partner</Link>
            </p>
            <NoteArt />
          </div>
          <Meter rate={rate} live={SITE.lendingLive} />
        </div>
      </section>
      <LaunchStatus />
      <section className="promises">
        <div className="card">
          <h3><b>You</b> hold the switch</h3>
          <p className="muted">
            Every lender gets its own on/off switch. Nothing is shared until you turn it on, and you can turn it off
            later from your Kibo log.
          </p>
        </div>
        <div className="card">
          <h3><b>Fair</b> order, always</h3>
          <p className="muted">
            Lenders are listed by lowest starting rate. What a lender pays us never changes where it appears.
          </p>
        </div>
        <div className="card">
          <h3>Free for you</h3>
          <p className="muted">
            Lenders pay us when a loan is disbursed. You are never charged, and there are no calls from lenders you
            did not pick.
          </p>
        </div>
      </section>
      <section style={{ marginTop: 40 }}>
        <div className="card" style={{ display: "flex", gap: 20, alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" }}>
          <div>
            <h3>Same rate, <b>different cost</b></h3>
            <p className="muted" style={{ margin: 0 }}>
              Flat or reducing, fixed or floating, &quot;no-cost&quot; or normal EMI: see what a loan really costs, fees and
              GST included, before you sign.
            </p>
          </div>
          <Link className="btn" href="/tools/loan-cost">Check the real cost</Link>
        </div>
      </section>
      <section style={{ marginTop: 40 }}>
        <div className="card side-partner" style={{ display: "flex", gap: 20, alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" }}>
          <div>
            <h3 style={{ color: "var(--brand)" }}>Kibo Partners</h3>
            <p className="muted" style={{ margin: 0 }}>
              For DSAs and channel partners: submit offline leads, send customers a consent link, and track every
              case through to disbursal and payout.
            </p>
          </div>
          <Link className="btn ghost" href="/partners">Become a partner</Link>
        </div>
      </section>
    </div>
  );
}
