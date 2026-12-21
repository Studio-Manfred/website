import type { Metadata } from "next";
import { courses } from "./courses";

export const SITE_URL = "https://studiomanfred.com";

// The canonical is absolute because the same build also answers on
// manfred-website.vercel.app, and search engines should pick this address.
// A page that exists in more than one language names every version, so search
// engines show the right one. English is the default for everyone else.
export function pageMetadata({
  title,
  description,
  path,
  languages,
}: {
  title: string;
  description: string;
  path: string;
  languages?: Record<string, string>;
}) {
  const canonical = `${SITE_URL}${path}`;
  if (!languages) return { title, description, alternates: { canonical } } satisfies Metadata;
  return {
    title,
    description,
    alternates: { canonical, languages: absoluteLanguages(languages) },
  } satisfies Metadata;
}

export function absoluteLanguages(languages: Record<string, string>) {
  const urls = Object.fromEntries(Object.entries(languages).map(([lang, path]) => [lang, `${SITE_URL}${path}`]));
  return { ...urls, "x-default": urls.en };
}

/** About exists in English and Swedish. */
export const aboutLanguages = { en: "/about", sv: "/om-oss" };

/** The FAQ exists in English and Swedish. */
export const faqLanguages = { en: "/faq", sv: "/vanliga-fragor" };

export function courseMetadata(slug: string) {
  const course = courses.find((c) => c.slug === slug);
  if (!course) throw new Error(`courseMetadata: unknown course "${slug}"`);
  return pageMetadata({
    title: `${course.title} — Studio Manfred`,
    description: course.tagline,
    path: `/training-and-courses/${slug}`,
  });
}
