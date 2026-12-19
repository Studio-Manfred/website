import { http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";
import { courses } from "@/lib/courses";
import { server } from "@/test/msw/server";
import sitemap from "./sitemap";

const paths = async () => (await sitemap()).map((e) => e.url.replace("https://studiomanfred.com", "") || "/");

describe("sitemap (against MSW)", () => {
  it("lists the static pages and every course", async () => {
    expect(await paths()).toEqual(
      expect.arrayContaining([
        "/", "/writing", "/training-and-courses", "/cases", "/group", "/join-us", "/about", "/services", "/services/customer-research", "/services/product-ux-service-design", "/services/design-leadership", "/privacy-policy",
        ...courses.map((c) => `/training-and-courses/${c.slug}`),
      ]),
    );
  });

  it("lists published articles with their date", async () => {
    const entry = (await sitemap()).find((e) => e.url.endsWith("/writing/hello-world"));
    expect(entry?.lastModified).toBeTruthy();
  });

  it("gives a date stored without a time zone one, or Google rejects it", async () => {
    server.use(
      http.get("*/rest/v1/blog_posts", () =>
        HttpResponse.json([{ slug: "old-post", title: "Old", content: "", published_at: "2024-03-05T14:33:04" }]),
      ),
    );
    const entry = (await sitemap()).find((e) => e.url.endsWith("/writing/old-post"));
    expect(entry?.lastModified).toBe("2024-03-05T14:33:04Z");
  });

  it("lists open cases but not locked ones or drafts", async () => {
    const all = await paths();
    expect(all).toContain("/cases/example-case");
    expect(all).not.toContain("/cases/locked-case");
    expect(all).not.toContain("/cases/secret-draft");
  });

  it("leaves out pages that are not for search", async () => {
    expect((await paths()).filter((p) => /^\/(evaluation|cv|ai|news)/.test(p))).toEqual([]);
  });

  it("fails instead of serving a list without articles when the read fails", async () => {
    server.use(http.get("*/rest/v1/blog_posts", () => HttpResponse.json({ message: "down" }, { status: 500 })));
    await expect(sitemap()).rejects.toBeTruthy();
  });
});
