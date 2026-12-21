import { articleDescription, articleLang, type Article } from "./articles";
import { contact } from "./contact";
import type { CopyPageContent } from "./copy-page";
import type { Course } from "./courses";
import { SITE_URL } from "./seo";
import { TEAM } from "./team";

// schema.org data for search engines (rendered by components/JsonLd.tsx).
// Only say what the page itself shows.

const context = { "@context": "https://schema.org" } as const;

const organization = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "Studio Manfred",
  url: SITE_URL,
} as const;

export function organizationData() {
  return {
    ...context,
    ...organization,
    alternateName: "Manfred",
    legalName: "Studio Manfred AB",
    description:
      "Manfred creates impact through leadership, customer research and product design. Our mission is to make the product world more customer driven.",
    email: contact.email,
    telephone: contact.phone.replace(/\D/g, "").replace(/^0/, "+46"),
    address: { "@type": "PostalAddress", addressLocality: "Stockholm", addressCountry: "SE" },
    parentOrganization: { "@type": "Organization", name: "SeventyOne Group" },
    employee: TEAM.map((m) => ({ "@type": "Person", name: m.name, jobTitle: m.role, image: `${SITE_URL}${m.photo}` })),
  };
}

export function articleData(article: Article) {
  return {
    ...context,
    "@type": "Article",
    headline: article.title,
    description: articleDescription(article),
    datePublished: article.published_at,
    inLanguage: articleLang(article),
    url: `${SITE_URL}/writing/${article.slug}`,
    ...(article.image ? { image: article.image } : {}),
    ...(article.author !== "Unknown" ? { author: { "@type": "Person", name: article.author } } : {}),
    publisher: organization,
  };
}

export function serviceData(page: CopyPageContent) {
  return {
    ...context,
    "@type": "Service",
    name: page.name,
    description: page.description,
    url: `${SITE_URL}${page.path}`,
    provider: organization,
  };
}

export function courseData(course: Course) {
  return {
    ...context,
    "@type": "Course",
    name: course.title,
    description: course.tagline,
    url: `${SITE_URL}/training-and-courses/${course.slug}`,
    provider: course.provider ? { "@type": "Organization", name: course.provider } : organization,
  };
}

const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

/** Every question on a FAQ page, with its answer as plain text. */
export function faqData(page: CopyPageContent) {
  return {
    ...context,
    "@type": "FAQPage",
    inLanguage: page.lang ?? "en",
    url: `${SITE_URL}${page.path}`,
    mainEntity: page.sections
      .flatMap((s) => s.blocks)
      .flatMap((b) => (b.kind === "points" ? b.items : []))
      .map(({ title, text }) => ({
        "@type": "Question",
        name: title,
        acceptedAnswer: { "@type": "Answer", text: plain(text.join(" ")) },
      })),
  };
}
