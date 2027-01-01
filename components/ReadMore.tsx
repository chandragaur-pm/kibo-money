import Link from "next/link";
import { getPost } from "@/lib/posts";

/** Links from a main page to the articles that explain it. */
export default function ReadMore({ slugs }: { slugs: string[] }) {
  return (
    <section>
      <h2>Related articles</h2>
      <ul>
        {slugs.map((s) => { const p = getPost(s); return p && <li key={s}><Link href={`/blog/${s}`}>{p.title}</Link></li>; })}
      </ul>
    </section>
  );
}
