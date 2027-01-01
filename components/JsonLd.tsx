import { SITE } from "@/lib/site";

/** Structured data for search engines. "<" is escaped so content can never close the script tag. */
export default function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }} />;
}

/** Breadcrumb trail: pass pages after Home, in order. */
export function Breadcrumbs({ trail }: { trail: [name: string, path: string][] }) {
  return (
    <JsonLd data={{
      "@type": "BreadcrumbList",
      itemListElement: [["Home", "/"] as [string, string], ...trail].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE.baseUrl + (path === "/" ? "" : path) })),
    }} />
  );
}
