import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { about } from "./about";
import { aboutSv, svOnly } from "./about-sv";
import type { CopyPageContent } from "./copy-page";
import { services } from "./services";

const all: CopyPageContent[] = [...services, about, aboutSv];
const english = all.filter((p) => p.lang !== "sv");
const text = (page: CopyPageContent) => JSON.stringify(page);

describe("service and about pages", () => {
  it("has the three services at their addresses, and About in English and Swedish", () => {
    expect(all.map((p) => p.path)).toEqual([
      "/services/customer-research",
      "/services/product-ux-service-design",
      "/services/design-leadership",
      "/about",
      "/om-oss",
    ]);
  });

  it("says in plain words what Manfred is and where, on every page", () => {
    for (const page of all) {
      expect(text(page), page.path).toMatch(/Studio Manfred/);
      expect(text(page), page.path).toMatch(page.lang === "sv" ? /konsulter/ : /consultants/);
      expect(text(page), page.path).toMatch(/Stockholm/);
    }
  });

  it("keeps the descriptions short enough for a search result", () => {
    for (const page of all) expect(page.description.length, page.path).toBeLessThanOrEqual(165);
  });

  it("only links to pages that exist", () => {
    const links = all.flatMap((p) => [...text(p).matchAll(/\]\((\/[^)]+)\)/g)].map((m) => m[1]));
    expect(links.length).toBeGreaterThan(0);
    for (const link of links.filter((l) => !l.startsWith("/writing/"))) {
      expect(
        existsSync(`app${link}/page.tsx`) || services.some((s) => s.path === link),
        link,
      ).toBe(true);
    }
  });

  it("uses no word the brand guide bans", () => {
    for (const page of english) {
      expect(text(page), page.path).not.toMatch(
        /\b(transform|empower|leverage|unlock|supercharge|drives?|driving|deliver|cutting-edge|world-class|innovative|best-in-class|passionate|click here)\b/i,
      );
    }
  });

  it("keeps the Swedish About page in step with the English one", () => {
    expect(aboutSv.lang).toBe("sv");
    const shared = aboutSv.sections.filter((s) => !svOnly.includes(s.heading));
    expect(shared.length).toBe(about.sections.length);
    expect(shared.map((s) => s.blocks.map((b) => b.kind))).toEqual(about.sections.map((s) => s.blocks.map((b) => b.kind)));
    const people = (p: CopyPageContent) => p.sections.flatMap((s) => s.blocks).flatMap((b) => (b.kind === "people" ? b.items.map((i) => i.name) : []));
    expect(people(aboutSv)).toEqual(people(about));
  });

  it("says Mentimeter was a Studio Manfred job, and how long it ran", () => {
    const leadership = services.find((s) => s.path === "/services/design-leadership")!;
    expect(text(leadership)).toMatch(/Jens was .*Design Director at Mentimeter for a year and a half, as a Studio Manfred consultant/);
  });
});
