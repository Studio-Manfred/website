import type { MetadataRoute } from "next";
import { getArticles } from "@/lib/articles";
import { listCases } from "@/lib/cases";
import { courses } from "@/lib/courses";
import { SITE_URL } from "@/lib/seo";

// Read on every request, like /writing and /cases, so a new article or case is
// listed straight away.
export const dynamic = "force-dynamic";

const pages = ["", "/writing", "/training-and-courses", "/cases", "/group", "/join-us", "/privacy-policy"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, cases] = await Promise.all([getArticles(), listCases()]);
  return [
    ...pages.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...courses.map((c) => ({ url: `${SITE_URL}/training-and-courses/${c.slug}` })),
    ...cases.filter((c) => !c.locked).map((c) => ({ url: `${SITE_URL}/cases/${c.slug}` })),
    ...articles.map((a) => ({ url: `${SITE_URL}/writing/${a.slug}`, lastModified: a.published_at })),
  ];
}
