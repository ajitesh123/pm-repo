import fs from "node:fs";
import path from "node:path";
import { z } from "zod";
import { absoluteUrl, site } from "./site";

const AUTHORS_DIR = path.join(process.cwd(), "content", "authors");

export const DEFAULT_AUTHOR = "ajitesh-abhishek";

/** Byline values from before named authors existed; they resolve to the default author. */
const LEGACY_BYLINES = new Set(["toughtongue ai team", "tough tongue ai team"]);

const authorSchema = z.object({
  name: z.string().min(1),
  role: z.string().min(1),
  shortBio: z.string().min(1),
  bio: z.array(z.string()).min(1),
  jobTitle: z.string().optional(),
  worksFor: z.string().optional(),
  alumniOf: z.array(z.string()).default([]),
  image: z.string().optional(),
  sameAs: z.array(z.url()).default([]),
});

export type Author = z.infer<typeof authorSchema> & { slug: string; url: string };

let cache: Author[] | null = null;

export function getAllAuthors(): Author[] {
  if (cache) return cache;
  const files = fs.existsSync(AUTHORS_DIR) ? fs.readdirSync(AUTHORS_DIR).filter((f) => f.endsWith(".json")) : [];
  cache = files.map((file) => {
    const slug = file.replace(/\.json$/, "");
    const parsed = authorSchema.safeParse(JSON.parse(fs.readFileSync(path.join(AUTHORS_DIR, file), "utf8")));
    if (!parsed.success) {
      throw new Error(`Invalid author file content/authors/${file}:\n${z.prettifyError(parsed.error)}`);
    }
    return { ...parsed.data, slug, url: `/authors/${slug}` };
  });
  return cache;
}

export function getAuthor(slug: string): Author | undefined {
  return getAllAuthors().find((a) => a.slug === slug);
}

/** Resolves a frontmatter byline (author slug or display name) to an author file. */
export function resolveAuthor(byline: string): Author | undefined {
  const key = byline.trim().toLowerCase();
  if (LEGACY_BYLINES.has(key)) return getAuthor(DEFAULT_AUTHOR);
  return getAllAuthors().find((a) => a.slug === key || a.name.toLowerCase() === key);
}

export function authorName(byline: string): string {
  return resolveAuthor(byline)?.name ?? byline;
}

export function personLd(byline: string) {
  const author = resolveAuthor(byline);
  if (!author) return { "@type": "Person", name: byline };
  return {
    "@type": "Person",
    "@id": `${absoluteUrl(author.url)}#person`,
    name: author.name,
    url: absoluteUrl(author.url),
    jobTitle: author.jobTitle ?? author.role,
    description: author.shortBio,
    ...(author.image ? { image: absoluteUrl(author.image) } : {}),
    ...(author.worksFor === site.publisher.name
      ? { worksFor: { "@id": `${site.publisher.url}/#organization` } }
      : author.worksFor
        ? { worksFor: { "@type": "Organization", name: author.worksFor } }
        : {}),
    ...(author.alumniOf.length
      ? { alumniOf: author.alumniOf.map((name) => ({ "@type": "EducationalOrganization", name })) }
      : {}),
    ...(author.sameAs.length ? { sameAs: author.sameAs } : {}),
  };
}
