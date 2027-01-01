import JsonLd from "@/components/JsonLd";
import Link from "next/link";
import LaunchStatus from "@/components/LaunchStatus";
import Meter from "@/components/Meter";
import Art, { PartnerFace, POST_ART } from "@/components/Art";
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
  { href: "/tools/loan-cost", art: "cost", tag: "Calculator", title: "Loan EMI calculator", text: "Check your EMI, APR and total cost, including processing fee and GST.", cta: "Calculate EMI" },
  { href: "/tools/credit-score", art: "score", tag: "Guide", title: "Credit score guide", text: "What your score means and how to check it for free.", cta: "Read the guide" },
  { href: "/stay-safe", art: "safe", tag: "Safety", title: "Loan fraud alert", text: "How to identify a fake loan offer and where to report it.", cta: "See warning signs" },
  { href: "/how-we-rank", art: "rank", tag: "Transparency", title: "How we list lenders", text: "Lowest starting interest rate comes first. Commission does not change the order.", cta: "See how it works" },
];

export default async function Home() {
  const rate = await startingRate();
  return (
    <div className="wrap">
      <JsonLd data={{
        "@graph": [
          { "@type": "Organization", "@id": `${SITE.baseUrl}/#organization`, name: SITE.brand, url: SITE.baseUrl, logo: `${SITE.baseUrl}/apple-icon.png`, email: SITE.supportEmail, slogan: SITE.tagline, sameAs: [SITE.xUrl] },
          { "@type": "WebSite", "@id": `${SITE.baseUrl}/#website`, name: SITE.brand, url: SITE.baseUrl, publisher: { "@id": `${SITE.baseUrl}/#organization` } },
        ],
      }} />
      <section className="hero">
        <div className="herogrid">
          <div>
            <h1>Every story deserves <b>credit.</b></h1>
            <p className="story">
              <i>Kibo</i> means hope in Japanese. New to credit, no salary slip or a low credit score? We help you find banks and NBFCs that may still consider you.
            </p>
            <p>
              Use our free EMI calculator today. Once applications open, you can compare lenders and apply only to the ones you choose.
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
      <h2 className="section-title">Free loan tools and guides</h2>
      <section className="tool-grid swipe">
        {TOOLS.map((t) => (
          <Link href={t.href} className="card tool-card" key={t.href}>
            <Art name={t.art} />
            <span className="tool-tag">{t.tag}</span>
            <h3>{t.title}</h3>
            <p className="muted">{t.text}</p>
            <span className="tool-cta">{t.cta}</span>
          </Link>
        ))}
      </section>
      <h2 className="section-title">What is open now</h2>
      <LaunchStatus />
      <h2 className="section-title">Facing any of these problems?</h2>
      <section className="promises pains swipe">
        <div className="card">
          <Art name="nohistory" />
          <p className="pain">&ldquo;My loan was rejected because I have no credit history&rdquo;</p>
          <p className="muted">
            Some lenders also check your bank statements and income. These are the lenders we are bringing on board.
          </p>
        </div>
        <div className="card">
          <Art name="rejected" />
          <p className="pain">&ldquo;I applied to many lenders and got rejected everywhere&rdquo;</p>
          <p className="muted">
            Too many applications can lower your credit score. First see which lenders match your profile, then apply to a few.
          </p>
        </div>
        <div className="card">
          <Art name="papers" />
          <p className="pain">&ldquo;Every lender asks for the same documents again&rdquo;</p>
          <p className="muted">
            Fill one form and check the status with each lender from one link.
          </p>
        </div>
      </section>
      <h2 className="section-title">Why choose Kibo Money</h2>
      <section className="promises swipe">
        <div className="card">
          <Art name="consent" />
          <h3>Your details stay private</h3>
          <p className="muted">
            We share your details with a lender only after you agree. You can stop sharing at any time.
          </p>
        </div>
        <div className="card">
          <Art name="fair" />
          <h3>No paid ranking</h3>
          <p className="muted">
            Lenders are listed by lowest starting interest rate, not by how much they pay us.
          </p>
        </div>
        <div className="card">
          <Art name="free" />
          <h3>No charges for borrowers</h3>
          <p className="muted">
            You do not pay us anything. Lenders pay us after your loan is disbursed.
          </p>
        </div>
      </section>
      <div className="section-row">
        <h2 className="section-title">From our blog</h2>
        <Link href="/blog">View all articles</Link>
      </div>
      <section className="tool-grid three swipe">
        {POSTS.filter((p) => p.tag !== "Our story").slice(0, 3).map((p) => (
          <Link href={`/blog/${p.slug}`} className="card tool-card" key={p.slug}>
            <Art name={POST_ART[p.slug] ?? ""} />
            <span className="tool-tag">{p.tag}</span>
            <h3>{p.title}</h3>
            <span className="tool-cta">Read more</span>
          </Link>
        ))}
      </section>
      <section style={{ marginTop: 40 }}>
        <div className="card side-partner" style={{ display: "flex", gap: 20, alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" }}>
          <PartnerFace />
          <div style={{ flex: "1 1 240px" }}>
            <h3 style={{ color: "var(--brand)" }}>Are you a DSA or loan agent?</h3>
            <p className="muted" style={{ margin: 0 }}>
              Submit customer details once, reach multiple lenders and track every case till payout.
            </p>
          </div>
          <Link className="btn ghost" href="/partners">Become a partner</Link>
        </div>
      </section>
    </div>
  );
}
