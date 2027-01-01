import Art, { POST_ART } from "@/components/Art";
import EmailCapture from "@/components/EmailCapture";
import Link from "next/link";
import { POSTS } from "@/lib/posts";

export const metadata = { title: "Loan and credit score guides", description: "Simple guides on loan interest, credit score, no-cost EMI, fake loan apps and DSA business in India." };

export default function Blog() {
  return (
    <div className="wrap page">
      <section className="pagehead">
        <p className="eyebrow">Blog</p>
        <h1>Kibo Money <b>blog</b></h1>
        <p className="lead">Simple articles on loans, EMI, credit score and safe borrowing.</p>
      </section>
      <div className="postgrid">
        {POSTS.map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="card postcard">
            <Art name={POST_ART[p.slug] ?? ""} />
            <span className="eyebrow">{p.tag}</span>
            <h3>{p.title}</h3>
            <p className="muted">{p.summary}</p>
            <span className="tool-cta">Read more</span>
          </Link>
        ))}
      </div>
      <div className="news-band">
        <EmailCapture mode="newsletter" source="blog-index" title="Get new posts by email" />
      </div>
    </div>
  );
}
