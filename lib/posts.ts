import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import GithubSlugger from "github-slugger";
import { z } from "zod";
import { DEFAULT_AUTHOR, resolveAuthor } from "./authors";
import { PILLAR_KEYS, normalizePillar, type Pillar } from "./hubs";
import { isPracticeTarget } from "./site";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

const COMPANIES = ["google", "meta", "amazon", "microsoft", "apple", "openai"] as const;
export type Company = (typeof COMPANIES)[number];

const faqSchema = z.preprocess(
  (v) =>
    v && typeof v === "object" && !("q" in v) && "question" in v
      ? { q: (v as { question: unknown }).question, a: (v as { answer?: unknown }).answer }
      : v,
  z.object({ q: z.string().min(1), a: z.string().min(1) }),
);

const frontmatterSchema = z.object({
  title: z.string().min(1),
  /** Shorter <title> tag (≤ 60 characters); the H1 keeps `title`. */
  seoTitle: z.string().max(60, "seoTitle must be 60 characters or fewer").optional(),
  description: z.string().min(1),
  date: z.coerce.date(),
  updated: z.coerce.date().optional(),
  /** Author slug from content/authors or a display name. */
  author: z.string().default(DEFAULT_AUTHOR),
  reviewedBy: z.string().optional(),
  pillar: z.preprocess(normalizePillar, z.enum(PILLAR_KEYS)).optional(),
  /** Question type, free text: "Product sense", "Root cause"… */
  questionType: z.string().optional(),
  /** Companies whose loop the post covers. Adds `about` entities to JSON-LD. */
  company: z
    .preprocess(
      (v) => (v == null ? v : (Array.isArray(v) ? v : [v]).map((f) => String(f).trim().toLowerCase())),
      z.array(z.enum(COMPANIES)),
    )
    .default([]),
  /** ToughTongue run ID (24 hex chars) or full URL that the post's calls to action open. */
  practiceCase: z
    .string()
    .refine(isPracticeTarget, "practiceCase must be a ToughTongue run ID or a full URL")
    .optional(),
  tags: z.array(z.string()).default([]),
  keywords: z.array(z.string()).default([]),
  cover: z.string().optional(),
  draft: z.boolean().default(false),
  featured: z.boolean().default(false),
  ctaCampaign: z.string().optional(),
  /** Accepts `q`/`a` or `question`/`answer` keys. */
  faq: z.array(faqSchema).default([]),
});

export const FAQ_HEADING = { id: "faq", text: "Frequently asked questions" } as const;

export type PostFrontmatter = z.infer<typeof frontmatterSchema>;

export type TocItem = { id: string; text: string; depth: 2 | 3 };

export type Post = PostFrontmatter & {
  slug: string;
  content: string;
  readingMinutes: number;
  toc: TocItem[];
};

function plainHeading(text: string): string {
  return text
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .trim();
}

function extractToc(markdown: string): TocItem[] {
  const slugger = new GithubSlugger();
  const toc: TocItem[] = [];
  let inFence = false;
  for (const line of markdown.split("\n")) {
    if (/^\s*```/.test(line)) inFence = !inFence;
    if (inFence) continue;
    const match = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!match) continue;
    const text = plainHeading(match[2]);
    toc.push({ id: slugger.slug(text), text, depth: match[1].length as 2 | 3 });
  }
  return toc;
}

function isPublished(post: PostFrontmatter): boolean {
  if (process.env.NODE_ENV !== "production") return true;
  return !post.draft && post.date.getTime() <= Date.now();
}

const warned = new Set<string>();

function readPost(file: string): Post {
  const slug = file.replace(/\.mdx?$/, "");
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
  const { data, content } = matter(raw);
  const parsed = frontmatterSchema.safeParse(data);
  if (!parsed.success) {
    throw new Error(`Invalid frontmatter in content/posts/${file}:\n${z.prettifyError(parsed.error)}`);
  }
  const { length } = parsed.data.description;
  if ((length < 120 || length > 160) && !warned.has(file)) {
    warned.add(file);
    console.warn(`[posts] content/posts/${file}: description is ${length} characters (aim for 120–160).`);
  }
  return {
    ...parsed.data,
    slug,
    content,
    readingMinutes: Math.max(1, Math.round(readingTime(content).minutes)),
    toc: [...extractToc(content), ...(parsed.data.faq.length ? [{ ...FAQ_HEADING, depth: 2 as const }] : [])],
  };
}

// Holds every post, scheduled ones included: the publish filter must run per call so
// a long-lived server picks up posts whose date has arrived on the next revalidation.
let cache: Post[] | null = null;

function loadPosts(): Post[] {
  if (cache && process.env.NODE_ENV === "production") return cache;
  const files = fs.existsSync(POSTS_DIR)
    ? fs.readdirSync(POSTS_DIR).filter((f) => /\.mdx?$/.test(f) && !f.startsWith("_"))
    : [];
  cache = files.map(readPost).sort((a, b) => b.date.getTime() - a.date.getTime());
  return cache;
}

export function getAllPosts(): Post[] {
  return loadPosts().filter(isPublished);
}

export function getPostsByPillar(pillar: Pillar): Post[] {
  return getAllPosts().filter((p) => p.pillar === pillar);
}

export function getPostsByAuthor(authorSlug: string): Post[] {
  return getAllPosts().filter((p) => resolveAuthor(p.author)?.slug === authorSlug);
}

export function getPost(slug: string): Post | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

/** Tags with fewer posts than this are thin pages: noindex and kept out of the sitemap. */
export const MIN_INDEXABLE_TAG_POSTS = 3;

export function tagSlug(tag: string): string {
  return new GithubSlugger().slug(tag);
}

export function getAllTags(): { tag: string; slug: string; count: number }[] {
  const counts = new Map<string, { tag: string; count: number }>();
  for (const post of getAllPosts()) {
    for (const tag of post.tags) {
      const slug = tagSlug(tag);
      const entry = counts.get(slug) ?? { tag, count: 0 };
      entry.count += 1;
      counts.set(slug, entry);
    }
  }
  return [...counts.entries()]
    .map(([slug, v]) => ({ slug, ...v }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

export function getPostsByTag(slug: string): Post[] {
  return getAllPosts().filter((p) => p.tags.some((t) => tagSlug(t) === slug));
}

export function getRelatedPosts(post: Post, limit = 3): Post[] {
  const tags = new Set(post.tags.map(tagSlug));
  return getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({ p, score: p.tags.filter((t) => tags.has(tagSlug(t))).length }))
    .sort((a, b) => b.score - a.score || b.p.date.getTime() - a.p.date.getTime())
    .slice(0, limit)
    .map(({ p }) => p);
}

export function getAdjacentPosts(slug: string): { newer?: Post; older?: Post } {
  const posts = getAllPosts();
  const i = posts.findIndex((p) => p.slug === slug);
  return { newer: i > 0 ? posts[i - 1] : undefined, older: i >= 0 ? posts[i + 1] : undefined };
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}
