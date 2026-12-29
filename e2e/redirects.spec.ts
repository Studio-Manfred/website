import { expect, test } from "@playwright/test";

test("/news redirects to /writing", async ({ page }) => {
  await page.goto("/news");
  await expect(page).toHaveURL(/\/writing\/?$/);
  await expect(page.locator("h1").first()).toBeVisible();
});

for (const [from, to] of [
  ["/home", "/"],
  ["/business-design", "/training-and-courses/business-design"],
]) {
  test(`${from} redirects permanently to ${to}`, async ({ request }) => {
    const response = await request.get(from, { maxRedirects: 0 });
    expect(response.status()).toBe(308);
    expect(response.headers().location).toBe(to);
    expect((await request.get(to)).status()).toBe(200);
  });
}

// Google drops a page that answers 404, but tries again after a 500.
test("an article is a 404 when it does not exist, and a 500 when the database fails", async ({ request }) => {
  expect((await request.get("/writing/does-not-exist")).status()).toBe(404);
  expect((await request.get("/writing/database-error")).status()).toBe(500);
});
