import { expect, it } from "vitest";
import robots from "./robots";

it("lets every crawler in and points to the sitemap", () => {
  expect(robots()).toEqual({
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://studiomanfred.com/sitemap.xml",
  });
});
