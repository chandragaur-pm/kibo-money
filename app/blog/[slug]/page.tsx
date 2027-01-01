import Art, { POST_ART } from "@/components/Art";
import Link from "next/link";
import EmailCapture from "@/components/EmailCapture";
import { notFound } from "next/navigation";
import { POSTS, getPost } from "@/lib/posts";
import { SITE } from "@/lib/site";
import Cta from "@/components/Cta";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug);
  return p ? { title: p.title, description: p.summary, openGraph: { type: "article", title: p.title, description: p.summary, images: ["/opengraph-image.jpg"] }, twitter: { card: "summary_large_image", title: p.title, description: p.summary, images: ["/twitter-image.jpg"] } } : {};
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const partnerPost = post.tag === "Kibo Partners";
  return (
    <article className="wrap page narrow post">
      <p className="eyebrow"><Link href="/blog">Blog</Link> · {post.tag}</p>
      <h1>{post.title}</h1>
      <p className="lead">{post.summary}</p>
      <div className="artbanner"><Art name={POST_ART[post.slug] ?? ""} /></div>
      {post.body.map((b, i) =>
        typeof b === "string" ? <p key={i}>{b}</p>
        : "h" in b ? <h2 key={i}>{b.h}</h2>
        : <ul key={i}>{b.ul.map((li) => <li key={li}>{li}</li>)}</ul>
      )}
      <section className="ctaband card">
        <div>
          <h3>{partnerPost ? "Become a founding Kibo Partner" : SITE.tagline}</h3>
          <p className="muted">{partnerPost ? "We verify every partner before going live." : "Kibo Money opens soon."}</p>
        </div>
        {partnerPost ? <Link className="btn" href="/partners/join">Join Kibo Partners</Link> : <Cta />}
      </section>
      <EmailCapture mode="newsletter" source={`blog:${post.slug}`} title="Enjoyed this? Get the next one" />
    </article>
  );
}
