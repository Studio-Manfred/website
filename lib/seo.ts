import type { Metadata } from "next";
import { courses } from "./courses";

export const SITE_URL = "https://studiomanfred.com";

// The canonical is absolute because the same build also answers on
// manfred-website.vercel.app, and search engines should pick this address.
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }) {
  return { title, description, alternates: { canonical: `${SITE_URL}${path}` } } satisfies Metadata;
}

export function courseMetadata(slug: string) {
  const course = courses.find((c) => c.slug === slug);
  if (!course) throw new Error(`courseMetadata: unknown course "${slug}"`);
  return pageMetadata({
    title: `${course.title} — Studio Manfred`,
    description: course.tagline,
    path: `/training-and-courses/${slug}`,
  });
}
