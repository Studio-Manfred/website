// The content of a text page (the service pages and About), drawn by
// components/CopyPage.tsx. A text may hold links as [words](/address).

export type CopyBlock =
  | { kind: "text"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "points"; items: { title: string; text: string[] }[] }
  | { kind: "people"; items: { name: string; role: string; text: string }[] }
  | { kind: "contact" };

export type CopyPageContent = {
  path: string;
  /** Set on a page that is not in English; the page marks its text with it. */
  lang?: "sv";
  /** The plain name, above the heading. */
  name: string;
  /** For the browser tab and search results. */
  title: string;
  description: string;
  heading: string;
  intro: string[];
  sections: { heading: string; blocks: CopyBlock[] }[];
  cta: { heading: string; text: string; label: string };
};
