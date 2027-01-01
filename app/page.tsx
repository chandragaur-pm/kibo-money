import Link from "next/link";
import LaunchStatus from "@/components/LaunchStatus";
import Meter from "@/components/Meter";
import Art, { PartnerFace } from "@/components/Art";
import NoteArt from "@/components/NoteArt";
import Cta from "@/components/Cta";
import { SITE } from "@/lib/site";
import { q } from "@/lib/db";
import { POSTS } from "@/lib/posts";

export const dynamic = "force-dynamic";
// The preview image already carries the tagline, so the shared title is just the name.
export const metadata = {
  openGraph: { type: "website", siteName: "Kibo Money", locale: "en_IN", url: "/", title: "Kibo Money", images: ["/opengraph-image.jpg"] },
  twitter: { card: "summary_large_image", title: "Kibo Money", images: ["/twitter-image.jpg"] },
};

async function startingRate(): Promise<number> {
  try {
    const r = await q<{ r: string | null }>("select min(rate_min)::text as r from lenders where active");
    const v = r[0]?.r ? Number(r[0].r) : NaN;
    return Number.isFinite(v) && v > 0 ? v : 12;
  } catch {
    return 12;
  }
}

const TOOLS = [
  { href: "/tools/loan-cost", art: "cost", tag: "Calculator", title: "Real loan cost", text: "See the true EMI and APR, with fees and GST included.", cta: "Check the real cost" },
  { href: "/tools/credit-score", art: "score", tag: "Guide", title: "Your credit score", text: "What moves it, and how to check it free.", cta: "Understand my score" },
  { href: "/stay-safe", art: "safe", tag: "Safety", title: "Spot a fake loan offer", text: "Warning signs, and where to report fraud.", cta: "Stay safe" },
  { href: "/how-we-rank", art: "rank", tag: "Transparency", title: "How we rank lenders", text: "By lowest starting rate, never by what they pay us.", cta: "Read the rules" },
];

const POST_ART: Record<string, string> = {
  "your-first-loan-is-a-beginning": "first",
  "flat-rate-vs-reducing-rate": "flat",
  "is-no-cost-emi-really-free": "nocost",
};

export default async function Home() {
  const rate = await startingRate();
  return (
    <div className="wrap">
      <section className="hero">
        <div className="herogrid">
          <div>
            <h1>Every story deserves <b>credit.</b></h1>
            <p className="story">
              <i>Kibo</i> means hope in Japanese. First loan, thin credit history or irregular income? We&apos;ll help you
              find lenders who take a fair look.
            </p>
            <p>
              See your EMI first. Then choose which lenders see your details. The lender makes the final decision.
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
      <h2 className="section-title">Free to use today</h2>
      <section className="tool-grid swipe">
        {TOOLS.map((t) => (
          <Link href={t.href} className="card tool-card" key={t.href}>
            <Art name={t.art} />
            <span className="tool-tag">{t.tag}</span>
            <h3>{t.title}</h3>
            <p className="muted">{t.text}</p>
            <span className="tool-cta">{t.cta} →</span>
          </Link>
        ))}
      </section>
      <h2 className="section-title">Where we are</h2>
      <LaunchStatus />
      <h2 className="section-title">Sound familiar?</h2>
      <section className="promises pains swipe">
        <div className="card">
          <Art name="nohistory" />
          <p className="pain">&ldquo;No credit history, so no loan.&rdquo;</p>
          <p className="muted">
            A missing score isn&apos;t a bad score. We&apos;re looking for lenders who also read your bank statements.
          </p>
        </div>
        <div className="card">
          <Art name="rejected" />
          <p className="pain">&ldquo;I applied everywhere. Everyone said no.&rdquo;</p>
          <p className="muted">
            See which lenders fit you first, then apply only to the ones you pick.
          </p>
        </div>
        <div className="card">
          <Art name="papers" />
          <p className="pain">&ldquo;Same papers, again and again. Then silence.&rdquo;</p>
          <p className="muted">
            Fill in one form, then track every lender from one link.
          </p>
        </div>
      </section>
      <h2 className="section-title">Our promises</h2>
      <section className="promises swipe">
        <div className="card">
          <Art name="consent" />
          <h3><b>You</b> hold the switch</h3>
          <p className="muted">
            Nothing is shared with a lender until you turn it on. Turn it off anytime.
          </p>
        </div>
        <div className="card">
          <Art name="fair" />
          <h3><b>Fair</b> order, always</h3>
          <p className="muted">
            Lowest starting rate first. No paid placement.
          </p>
        </div>
        <div className="card">
          <Art name="free" />
          <h3>Free for you</h3>
          <p className="muted">
            Lenders pay us when a loan is disbursed. You never do.
          </p>
        </div>
      </section>
      <div className="section-row">
        <h2 className="section-title">Read before you borrow</h2>
        <Link href="/blog">All articles →</Link>
      </div>
      <section className="tool-grid three swipe">
        {POSTS.filter((p) => p.tag !== "Our story").slice(0, 3).map((p) => (
          <Link href={`/blog/${p.slug}`} className="card tool-card" key={p.slug}>
            <Art name={POST_ART[p.slug] ?? ""} />
            <span className="tool-tag">{p.tag}</span>
            <h3>{p.title}</h3>
            <span className="tool-cta">Read →</span>
          </Link>
        ))}
      </section>
      <section style={{ marginTop: 40 }}>
        <div className="card side-partner" style={{ display: "flex", gap: 20, alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" }}>
          <PartnerFace />
          <div style={{ flex: "1 1 240px" }}>
            <h3 style={{ color: "var(--brand)" }}>Kibo Partners</h3>
            <p className="muted" style={{ margin: 0 }}>
              For DSAs and agents: one form for many lenders, and every case tracked to payout.
            </p>
          </div>
          <Link className="btn ghost" href="/partners">Become a partner</Link>
        </div>
      </section>
    </div>
  );
}
