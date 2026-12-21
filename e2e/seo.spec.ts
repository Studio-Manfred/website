import { expect, test } from "@playwright/test";

const SITE = "https://studiomanfred.com";

const pages = [
  "/", "/writing", "/writing/hello-world", "/training-and-courses", "/training-and-courses/designops",
  "/cases", "/cases/example-case", "/cases/ai-activities-triple-diamond", "/group", "/join-us",
  "/services", "/services/customer-research", "/services/product-ux-service-design", "/services/design-leadership", "/about", "/om-oss", "/faq", "/vanliga-fragor", "/privacy-policy",
];

test("every public page has its own title, description and canonical", async ({ request }) => {
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const path of pages) {
    const html = await (await request.get(path)).text();
    const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
    expect(canonical?.replace(/\/$/, ""), path).toBe(`${SITE}${path}`.replace(/\/$/, ""));
    titles.add(html.match(/<title>(.*?)<\/title>/)?.[1] ?? "");
    descriptions.add(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "");
  }
  expect(titles.size).toBe(pages.length);
  expect(descriptions.size).toBe(pages.length);
  expect(descriptions).not.toContain("");
});

test("a locked case has no canonical and stays out of search", async ({ request }) => {
  const html = await (await request.get("/cases/locked-case")).text();
  expect(html).not.toContain('rel="canonical"');
  expect(html).toMatch(/<meta name="robots" content="noindex/);
});

test("robots.txt and sitemap.xml are served", async ({ request }) => {
  expect(await (await request.get("/robots.txt")).text()).toContain(`Sitemap: ${SITE}/sitemap.xml`);
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.headers()["content-type"]).toContain("xml");
  expect(await sitemap.text()).toContain(`<loc>${SITE}/writing/hello-world</loc>`);
  expect(await sitemap.text()).toContain(`<loc>${SITE}/om-oss</loc>`);
  expect(await sitemap.text()).toContain(`hreflang="sv" href="${SITE}/om-oss"`);
});

test("About and Om oss, and the two FAQs, point to each other as translations", async ({ request }) => {
  for (const [en, sv] of [["/about", "/om-oss"], ["/faq", "/vanliga-fragor"]]) {
    for (const path of [en, sv]) {
      const html = await (await request.get(path)).text();
      expect(html, path).toContain(`hrefLang="sv" href="${SITE}${sv}"`);
      expect(html, path).toContain(`hrefLang="en" href="${SITE}${en}"`);
    }
  }
  const sv = await (await request.get("/om-oss")).text();
  expect(sv).toMatch(/<main[^>]*lang="sv"/);
});

test("the footer links to the Swedish page, marked as Swedish", async ({ page }) => {
  await page.goto("/");
  const link = page.getByRole("link", { name: "Om oss på svenska" });
  await expect(link).toHaveAttribute("href", "/om-oss");
  await expect(link).toHaveAttribute("lang", "sv");
});

for (const [path, type] of [["/vanliga-fragor", "FAQPage"], ["/faq", "FAQPage"], ["/", "Organization"], ["/writing/hello-world", "Article"], ["/training-and-courses/designops", "Course"], ["/services/customer-research", "Service"], ["/about", "Organization"]]) {
  test(`${path} has ${type} structured data`, async ({ page }) => {
    await page.goto(path);
    const raw = await page.locator('script[type="application/ld+json"]').first().textContent();
    expect(JSON.parse(raw!)["@type"]).toBe(type);
  });
}

test("/news redirects permanently", async ({ request }) => {
  expect((await request.get("/news", { maxRedirects: 0 })).status()).toBe(308);
});
