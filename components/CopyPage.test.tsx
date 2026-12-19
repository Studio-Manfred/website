import { render, screen, within } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import type { CopyPageContent } from "@/lib/copy-page";
import { CopyPage } from "./CopyPage";

vi.mock("next/navigation", () => ({ usePathname: () => "/services/test" }));

const page: CopyPageContent = {
  path: "/services/test",
  name: "Testing",
  title: "Testing — Studio Manfred",
  description: "About testing.",
  heading: "Does it work?",
  intro: ["Maybe.", "We find out."],
  sections: [
    { heading: "When", blocks: [{ kind: "list", items: ["One", "Two"] }, { kind: "text", text: "Read [the long answer](/writing)." }] },
    { heading: "What", blocks: [{ kind: "points", items: [{ title: "Interviews?", text: ["Yep.", "Always."] }] }] },
    { heading: "Who", blocks: [{ kind: "people", items: [{ name: "Moa Bogren", role: "Senior User Researcher", text: "Asks." }] }] },
    { heading: "Company", blocks: [{ kind: "contact" }] },
  ],
  cta: { heading: "Ready?", text: "Tell us.", label: "Ping us" },
};

it("shows the copy under one h1 with no skipped heading levels", () => {
  render(<CopyPage page={page} />);
  const main = screen.getByRole("main");
  expect(main).toHaveAttribute("id", "main");
  expect(main).toHaveAttribute("tabindex", "-1");
  expect(within(main).getAllByRole("heading").map((h) => [h.tagName, h.textContent])).toEqual([
    ["H1", "Does it work?"],
    ["H2", "When"],
    ["H2", "What"],
    ["H3", "Interviews?"],
    ["H2", "Who"],
    ["H3", "Moa Bogren"],
    ["H2", "Company"],
    ["H2", "Ready?"],
  ]);
});

it("turns a link in the copy into a link", () => {
  render(<CopyPage page={page} />);
  const link = screen.getByRole("link", { name: "the long answer" });
  expect(link).toHaveAttribute("href", "/writing");
  expect(link.closest("p")).toHaveTextContent("Read the long answer.");
});

it("has a get in touch link at the top and the page's own one at the end", () => {
  render(<CopyPage page={page} />);
  const main = within(screen.getByRole("main"));
  expect(main.getByRole("link", { name: "Get in touch" })).toHaveAttribute("href", "mailto:hello@studiomanfred.com");
  expect(main.getByRole("link", { name: "Ping us" })).toHaveAttribute("href", "mailto:hello@studiomanfred.com");
});

it("shows the contact details", () => {
  render(<CopyPage page={page} />);
  expect(within(screen.getByRole("main")).getByText(/559419-6171/)).toBeInTheDocument();
});
