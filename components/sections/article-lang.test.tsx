import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import type { Article } from "@/lib/articles";
import { ArticleBody } from "./ArticleBody";
import { ArticleHero } from "./ArticleHero";
import { WritingListItem } from "./WritingListItem";

const article: Article = {
  id: "1", slug: "det-enkla", title: "Det enkla ledarskapet", excerpt: "Om att leda.",
  content: "<p>Det är enkelt att leda om du lyssnar på dem som gör jobbet och inte är rädd för att fråga.</p>",
  image: "", author_id: "a", published: true,
  published_at: "2026-04-01T00:00:00Z", created_at: "2026-04-01T00:00:00Z", author: "Jens Wedin",
};

// WCAG 3.1.2: a screen reader reads a Swedish article with a Swedish voice.
it("marks a Swedish article as Swedish in the title, the text and the list", () => {
  const hero = render(<ArticleHero article={article} />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveAttribute("lang", "sv");
  hero.unmount();

  const body = render(<ArticleBody article={article} />);
  expect(body.container.querySelector(".article-body")).toHaveAttribute("lang", "sv");
  body.unmount();

  render(<WritingListItem article={article} />);
  expect(screen.getByRole("heading", { level: 2 })).toHaveAttribute("lang", "sv");
  expect(screen.getByText("Om att leda.")).toHaveAttribute("lang", "sv");
  expect(screen.getByText(/Read more/)).not.toHaveAttribute("lang");
});
