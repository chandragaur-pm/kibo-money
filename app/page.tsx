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
              No more applying to ten apps and hoping one says yes. Slide to see your EMI first, then pick the lenders
              you want. Only they see your details, and you can change your mind anytime. The lender makes the final
              decision on every loan.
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
      <h2 className="section-title">Sound familiar?</h2>
      <section className="promises pains">
        <div className="card">
          <p className="pain">&ldquo;No credit history, so no loan.&rdquo;</p>
          <p className="muted">
            A first job, a first loan, income that comes in on UPI instead of a payslip. To many lenders, a missing
            score looks like risk. We are signing up lenders who also look at your bank statements and how money actually
            moves through your account.
          </p>
        </div>
        <div className="card">
          <p className="pain">&ldquo;I applied everywhere. Everyone said no.&rdquo;</p>
          <p className="muted">
            Applying blindly to app after app can mean repeated credit checks and a string of rejections. Here you
            see which lenders fit your amount and profile, and you share your details with only the ones you pick.
          </p>
        </div>
        <div className="card">
          <p className="pain">&ldquo;Same papers, again and again. Then silence.&rdquo;</p>
          <p className="muted">
            Fill in your details once. Every lender you switch on gets the same application, and your Kibo link shows
            where each one stands, so you&apos;re not left waiting for a call back.
          </p>
        </div>
      </section>
      <h2 className="section-title">Our promises</h2>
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
              For DSAs and channel partners: enter a file once instead of on five lender portals, send your customer a
              consent link, and track every case to disbursal and payout without chasing anyone on WhatsApp.
            </p>
          </div>
          <Link className="btn ghost" href="/partners">Become a partner</Link>
        </div>
      </section>
    </div>
  );
}
