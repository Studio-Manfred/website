import { expect, test } from "@playwright/test";

// The nav row is 1200 px wide with at least 24 px on each side. The text on the
// service pages and About starts at the same x, so it lines up with the logo.
for (const path of ["/services", "/services/customer-research", "/about", "/om-oss", "/faq", "/vanliga-fragor"]) {
  for (const [width, inset] of [
    [1440, 120],
    [390, 24],
  ]) {
    test(`${path} lines up with the nav row at ${width} px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      const h1 = await page.getByRole("heading", { level: 1 }).boundingBox();
      expect(h1?.x).toBe(inset);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
}
