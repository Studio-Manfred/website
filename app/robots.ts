import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Pages that must stay out of search (/evaluation, /cv, locked cases) say so
// with a noindex tag. Do not disallow them here: a crawler that may not open
// the page never sees the tag.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE_URL}/sitemap.xml` };
}
