import { expect, test } from "@playwright/test";

// The design system stylesheet holds 12 whole font files (940 KB), and the page
// cannot show anything until a stylesheet has loaded. We serve the font as files.
test("the stylesheets hold no font files, and the brand font still loads", async ({
  page,
}) => {
  const styles: Promise<string>[] = [];
  const fontUrls: string[] = [];
  page.on("response", (response) => {
    const type = response.request().resourceType();
    if (type === "stylesheet") styles.push(response.text());
    if (type === "font") fontUrls.push(response.url());
  });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready.then(() => undefined));

  const css = (await Promise.all(styles)).join("\n");
  expect(css).not.toBe("");
  expect(css).not.toMatch(/url\(["']?data:font/);

  const loaded = await page.evaluate(() =>
    [...document.fonts]
      .filter((f) => f.status === "loaded")
      .map((f) => f.family.replace(/["']/g, "")),
  );
  expect(loaded).toContain("Host Grotesk");
  const origin = new URL(page.url()).origin;
  expect(fontUrls.length).toBeGreaterThan(0);
  expect(fontUrls.every((url) => url.startsWith(origin))).toBe(true);
});
