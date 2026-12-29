import { http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";
import { server } from "../test/msw/server";
import { articleDescription, articleLang, cleanContent, getArticle, getArticles, stripHtml, withTimeZone } from "./articles";

describe("cleanContent", () => {
  it("replaces WordPress [caption] shortcodes with <figure> tags", () => {
    const input =
      '[caption id="attachment_1" align="alignnone" width="640"]<img src="x.jpg" /> A caption[/caption]';
    const output = cleanContent(input);
    expect(output).toContain("<figure>");
    expect(output).toContain("</figure>");
    expect(output).not.toContain("[caption");
    expect(output).not.toContain("[/caption]");
  });

  it("leaves real HTML tags untouched", () => {
    const input = "<p>Hello <strong>world</strong> from <em>Manfred</em>.</p>";
    expect(cleanContent(input)).toBe(input);
  });

  it("strips generic shortcodes with no replacement", () => {
    const input =
      '[gallery ids="1,2,3"]<p>Body</p>[/embed]';
    const output = cleanContent(input);
    expect(output).not.toContain("[gallery");
    expect(output).not.toContain("[/embed]");
    expect(output).toContain("<p>Body</p>");
  });

  it("handles empty input without throwing", () => {
    expect(() => cleanContent("")).not.toThrow();
    expect(cleanContent("")).toBe("");
  });
});

describe("stripHtml", () => {
  it("removes nested tags", () => {
    expect(stripHtml("<p><strong>hi</strong></p>")).toBe("hi");
  });

  it("decodes named and numeric HTML entities", () => {
    expect(stripHtml("<p>Q&amp;A &#8211; it&#x2019;s &quot;on&quot;&hellip;</p>")).toBe("Q&A – it’s \"on\"…");
  });

  it("decodes each entity once and leaves unknown ones alone", () => {
    expect(stripHtml("&amp;lt; &nope; &#99999999;")).toBe("&lt; &nope; &#99999999;");
  });

  it("removes a tag that is never closed", () => {
    expect(stripHtml("Hello <script src=x")).toBe("Hello");
  });

  it("trims surrounding whitespace", () => {
    expect(stripHtml("   <p>hi</p>   ")).toBe("hi");
  });
});

describe("withTimeZone", () => {
  it("marks a time without a zone as UTC", () => {
    expect(withTimeZone("2024-03-05T14:33:04")).toBe("2024-03-05T14:33:04Z");
    expect(withTimeZone("2024-03-05T14:33:04.123")).toBe("2024-03-05T14:33:04.123Z");
  });

  it("leaves a date that is already complete, or missing, as it is", () => {
    for (const date of ["2024-03-05T14:33:04Z", "2024-03-05T14:33:04+00:00", "2024-03-05", null]) {
      expect(withTimeZone(date as string)).toBe(date);
    }
  });
});

describe("getArticles (against MSW)", () => {
  it("returns published posts with cover_image_url mapped to image and HTML stripped from excerpt", async () => {
    const articles = await getArticles();
    expect(articles).toHaveLength(3);
    const first = articles[0];
    expect(first.slug).toBe("hello-world");
    expect(first.image).toBe("https://cdn.example.com/hello.jpg");
    expect(first.excerpt).toBe("A first & gentle intro post.");
    expect(first.author).toBe("Moa Wedin");
  });

  it("falls back to 'Unknown' when a post has no profile row", async () => {
    const articles = await getArticles();
    const ghost = articles.find((a) => a.slug === "ghost-author");
    expect(ghost?.author).toBe("Unknown");
  });

  it("returns posts ordered by published_at descending", async () => {
    const articles = await getArticles();
    const dates = articles.map((a) => a.published_at);
    const sorted = [...dates].sort((a, b) => (a < b ? 1 : -1));
    expect(dates).toEqual(sorted);
    expect(articles.map((a) => a.slug)).toEqual([
      "hello-world",
      "wp-shortcodes",
      "ghost-author",
    ]);
  });

  it("maps cover_image_url to image across every row", async () => {
    const articles = await getArticles();
    expect(articles.every((a) => typeof a.image === "string" && a.image.length > 0)).toBe(true);
    const bySlug = Object.fromEntries(articles.map((a) => [a.slug, a.image]));
    expect(bySlug["hello-world"]).toBe("https://cdn.example.com/hello.jpg");
    expect(bySlug["wp-shortcodes"]).toBe("https://cdn.example.com/wp.jpg");
    expect(bySlug["ghost-author"]).toBe("https://cdn.example.com/ghost.jpg");
  });
});

describe("getArticle (against MSW)", () => {
  it("cleans WordPress shortcodes out of the returned content", async () => {
    const article = await getArticle("wp-shortcodes");
    expect(article).not.toBeNull();
    expect(article?.content).toContain("<figure>");
    expect(article?.content).not.toContain("[caption");
    expect(article?.content).not.toContain("[gallery");
  });

  it("returns null when the slug does not exist", async () => {
    const article = await getArticle("does-not-exist");
    expect(article).toBeNull();
  });

  it("throws when the database fails, so the page is a 500 and not a 404", async () => {
    server.use(
      http.get("*/rest/v1/blog_posts", () => HttpResponse.json({ code: "XX000", message: "boom" }, { status: 500 })),
    );
    await expect(getArticle("hello-world")).rejects.toMatchObject({ message: "boom" });
  });
});

describe("articleDescription", () => {
  it("uses the excerpt when there is one", () => {
    expect(articleDescription({ excerpt: "Short intro.", content: "<p>Body</p>" })).toBe("Short intro.");
  });

  it("falls back to the start of the text, cut at a word", () => {
    const text = articleDescription({ excerpt: "", content: `<h2>Start</h2><p>${"ledarskap ".repeat(40)}</p>` });
    expect(text).toMatch(/^Start ledarskap .*ledarskap…$/);
    expect(text.length).toBeLessThanOrEqual(160);
  });

  it("keeps a short text whole", () => {
    expect(articleDescription({ excerpt: "", content: "<p>Short body.</p>" })).toBe("Short body.");
  });
});

describe("articleLang", () => {
  it("finds Swedish", () => {
    expect(articleLang({ content: "<p>Det är enkelt att leda om du lyssnar på dem som gör jobbet och inte är rädd för att fråga.</p>" })).toBe("sv");
  });

  it("finds English, also when it quotes some Swedish", () => {
    expect(articleLang({ content: "<p>We ran a workshop about the customer journey in Stockholm, called Kunden och vi, and this is what we learned from it.</p>" })).toBe("en");
  });

  it("is English when there is no text", () => {
    expect(articleLang({ content: "" })).toBe("en");
  });
});
