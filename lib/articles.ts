import { supabase } from "./supabase";

export type Article = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author_id: string;
  published: boolean;
  published_at: string;
  created_at: string;
  author: string;
};

export function cleanContent(html: string): string {
  return html
    .replace(/\[caption[^\]]*\]/g, '<figure>')
    .replace(/\[\/caption\]/g, '</figure>')
    .replace(/\[\/?\w+[^\]]*\]/g, '')
    .trim()
}

// The intranet stores some dates without a time zone. Google rejects those in the
// sitemap, and a browser would read them as local time, so we say they are UTC.
export function withTimeZone(date: string): string {
  return /T[\d:.]+$/.test(date) ? `${date}Z` : date;
}

export async function getArticles(): Promise<Article[]> {
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*, profiles(full_name)")
    .eq("published", true)
    .order("published_at", { ascending: false });

  if (error) throw error;
  return data.map((post) => ({
    ...post,
    published_at: withTimeZone(post.published_at),
    image: post.cover_image_url,
    author: post.profiles?.full_name ?? "Unknown",
    excerpt: stripHtml(post.excerpt ?? ""),
  }));
}

export async function getArticle(slug: string): Promise<Article | null> {
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*, profiles(full_name)")
    .eq("slug", slug)
    .single();

  // PGRST116 is "no such row". Any other error must reach the visitor as a 500:
  // a 404 tells Google the article is gone.
  if (error?.code === "PGRST116") return null;
  if (error) throw error;
  return {
    ...data,
    published_at: withTimeZone(data.published_at),
    image: data.cover_image_url,
    author: data.profiles?.full_name ?? "Unknown",
    excerpt: stripHtml(data.excerpt ?? ""),
    content: cleanContent(data.content ?? ""),
  };
}

export function stripHtml(html: string): string {
  return decodeEntities(html.replace(/<[^>]*(?:>|$)/g, "")).trim();
}

const ENTITIES: Record<string, string> = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", hellip: "…", ndash: "–", mdash: "—",
  lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”", aring: "å", auml: "ä", ouml: "ö", Aring: "Å", Auml: "Ä", Ouml: "Ö",
};

// One pass, so "&amp;lt;" becomes "&lt;" and not "<".
function decodeEntities(text: string): string {
  return text.replace(/&(?:#(\d+)|#x([\da-f]+)|(\w+));/gi, (entity, dec, hex, name) => {
    if (name) return ENTITIES[name] ?? entity;
    const code = dec ? Number(dec) : parseInt(hex, 16);
    return code <= 0x10ffff ? String.fromCodePoint(code) : entity;
  });
}

const DESCRIPTION_LENGTH = 160;

/** The excerpt, or the start of the text when an article has none. */
export function articleDescription({ excerpt, content }: Pick<Article, "excerpt" | "content">): string {
  if (excerpt) return excerpt;
  const text = stripHtml(content.replace(/</g, " <")).replace(/\s+/g, " ");
  if (text.length <= DESCRIPTION_LENGTH) return text;
  return `${text.slice(0, DESCRIPTION_LENGTH - 1).replace(/\s+\S*$/, "")}…`;
}

const SWEDISH_WORDS = new Set(["och", "att", "det", "som", "är", "för", "inte", "på", "av", "med", "om", "vi", "du"]);

// The intranet stores no language for an article. One word in ten is a safe
// line: Swedish text has far more of these words, and English almost none.
export function articleLang({ content }: Pick<Article, "content">): "sv" | "en" {
  const words = stripHtml((content ?? "").replace(/</g, " <")).toLowerCase().split(/\s+/).filter(Boolean);
  return words.filter((w) => SWEDISH_WORDS.has(w)).length > words.length / 10 ? "sv" : "en";
}
