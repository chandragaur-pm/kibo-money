import type { MetadataRoute } from "next";
import { SITE, acceptingApplications } from "@/lib/site";
import { POSTS } from "@/lib/posts";

const PAGES: [string, number][] = [
  ["/", 1], ["/tools/loan-cost", 0.9], ["/tools/credit-score", 0.8], ["/waitlist", 0.8], ["/partners", 0.8], ["/partners/join", 0.7],
  ["/how-it-works", 0.7], ["/blog", 0.8], ["/about", 0.6], ["/faq", 0.6], ["/lend", 0.5],
  ["/contact", 0.5], ["/grievance", 0.4], ["/how-we-rank", 0.5], ["/stay-safe", 0.6], ["/terms", 0.3], ["/privacy", 0.3], ["/partners/agreement", 0.3],
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-31");
  return [
    ...(acceptingApplications ? [{ url: `${SITE.baseUrl}/lenders`, lastModified: now, priority: 0.6 }] : []),
    ...PAGES.map(([p, priority]) => ({ url: `${SITE.baseUrl}${p}`, lastModified: now, priority })),
    ...POSTS.map((p) => ({ url: `${SITE.baseUrl}/blog/${p.slug}`, lastModified: new Date(p.date), priority: 0.7 })),
  ];
}
