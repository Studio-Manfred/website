import { describe, expect, it } from "vitest";
import type { Article } from "./articles";
import { courses } from "./courses";
import { services } from "./services";
import { faqEn, faqSv } from "./faq";
import { articleData, courseData, faqData, organizationData, serviceData } from "./structured-data";
import { TEAM } from "./team";

const article: Article = {
  id: "1", slug: "a-post", title: "A post", excerpt: "Short intro.", content: "<p>Body</p>",
  image: "https://cdn.example.com/a.jpg", author_id: "a", published: true,
  published_at: "2026-04-01T00:00:00Z", created_at: "2026-03-01T00:00:00Z", author: "Moa Bogren",
};

describe("organizationData", () => {
  it("matches the contact details in the footer", () => {
    expect(organizationData()).toMatchObject({
      "@type": "Organization",
      name: "Studio Manfred",
      legalName: "Studio Manfred AB",
      email: "hello@studiomanfred.com",
      telephone: "+46793362910",
      address: { addressLocality: "Stockholm", addressCountry: "SE" },
    });
  });

  it("lists the whole team with their roles", () => {
    expect(organizationData().employee.map((p) => [p.name, p.jobTitle])).toEqual(TEAM.map((m) => [m.name, m.role]));
  });
});

describe("articleData", () => {
  it("describes the article, its author and its publisher", () => {
    expect(articleData(article)).toMatchObject({
      "@type": "Article",
      headline: "A post",
      description: "Short intro.",
      datePublished: "2026-04-01T00:00:00Z",
      inLanguage: "en",
      url: "https://studiomanfred.com/writing/a-post",
      image: "https://cdn.example.com/a.jpg",
      author: { "@type": "Person", name: "Moa Bogren" },
      publisher: { name: "Studio Manfred" },
    });
  });

  it("leaves out an author and an image it does not have", () => {
    const data = articleData({ ...article, author: "Unknown", image: "" });
    expect(data).not.toHaveProperty("author");
    expect(data).not.toHaveProperty("image");
  });
});

describe("courseData", () => {
  const bySlug = (slug: string) => courseData(courses.find((c) => c.slug === slug)!);

  it("names Studio Manfred as the provider", () => {
    expect(bySlug("designops")).toMatchObject({
      "@type": "Course",
      name: "DesignOps",
      url: "https://studiomanfred.com/training-and-courses/designops",
      provider: { name: "Studio Manfred" },
    });
  });

  it("names IHM as the provider of the course IHM holds", () => {
    expect(bySlug("cx-management").provider).toMatchObject({ name: "IHM Business School" });
  });
});

describe("serviceData", () => {
  it("describes the service and who provides it", () => {
    expect(serviceData(services[0])).toMatchObject({
      "@type": "Service",
      name: "Customer research",
      url: "https://studiomanfred.com/services/customer-research",
      provider: { name: "Studio Manfred" },
    });
  });
});

describe("faqData", () => {
  it("lists every question on the page with its answer, as plain text", () => {
    const data = faqData(faqSv);
    const questions = faqSv.sections.flatMap((s) => s.blocks).flatMap((b) => (b.kind === "points" ? b.items : []));
    expect(data["@type"]).toBe("FAQPage");
    expect(data.inLanguage).toBe("sv");
    expect(data.mainEntity.map((q) => q.name)).toEqual(questions.map((q) => q.title));
    for (const q of data.mainEntity) {
      expect(q["@type"]).toBe("Question");
      expect(q.acceptedAnswer.text.length).toBeGreaterThan(0);
      expect(q.acceptedAnswer.text).not.toMatch(/\]\(/);
    }
  });

  it("marks the English page as English", () => {
    expect(faqData(faqEn).inLanguage).toBe("en");
  });
});
