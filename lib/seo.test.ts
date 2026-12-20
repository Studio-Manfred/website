import { describe, expect, it } from "vitest";
import { courses } from "./courses";
import { courseMetadata, pageMetadata, SITE_URL } from "./seo";

describe("pageMetadata", () => {
  it("gives a page its title, description and a canonical on the real domain", () => {
    expect(pageMetadata({ title: "Writing — Studio Manfred", description: "Articles.", path: "/writing" })).toEqual({
      title: "Writing — Studio Manfred",
      description: "Articles.",
      alternates: { canonical: `${SITE_URL}/writing` },
    });
  });

  it("points a translated page to every language version, English as the default", () => {
    const m = pageMetadata({ title: "Om oss", description: "Vi.", path: "/om-oss", languages: { en: "/about", sv: "/om-oss" } });
    expect(m.alternates).toEqual({
      canonical: `${SITE_URL}/om-oss`,
      languages: { en: `${SITE_URL}/about`, sv: `${SITE_URL}/om-oss`, "x-default": `${SITE_URL}/about` },
    });
  });
});

describe("courseMetadata", () => {
  it("describes every course with its own text and address", () => {
    const all = courses.map((c) => courseMetadata(c.slug));
    expect(new Set(all.map((m) => m.description)).size).toBe(courses.length);
    all.forEach((m, i) => {
      expect(m.title).toBe(`${courses[i].title} — Studio Manfred`);
      expect(m.description).toBe(courses[i].tagline);
      expect(m.alternates?.canonical).toBe(`${SITE_URL}/training-and-courses/${courses[i].slug}`);
    });
  });

  it("throws on an unknown course, so a typo fails the build", () => {
    expect(() => courseMetadata("nope")).toThrow(/nope/);
  });
});
