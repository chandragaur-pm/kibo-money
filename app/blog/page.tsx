import EmailCapture from "@/components/EmailCapture";
import Link from "next/link";
import { POSTS } from "@/lib/posts";

export const metadata = { title: "Blog", description: "Notes from Kibo Money on credit access, safe borrowing and consent." };

const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default function Blog() {
  return (
    <div className="wrap page">
      <section className="pagehead">
        <p className="eyebrow">Blog</p>
        <h1>Stories about <b>credit.</b></h1>
        <p className="lead">Plain-English notes on borrowing safely, being seen by lenders, and how we build Kibo Money.</p>
      </section>
      <div className="postgrid">
        {POSTS.map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="card postcard">
            <span className="eyebrow">{p.tag}</span>
            <h3>{p.title}</h3>
            <p className="muted">{p.summary}</p>
            <span className="muted">{fmt(p.date)}</span>
          </Link>
        ))}
      </div>
      <div className="news-band">
        <EmailCapture mode="newsletter" source="blog-index" title="Get new posts by email" />
      </div>
    </div>
  );
}
