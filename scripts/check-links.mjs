// Fails the build when a post or hub links to an internal page that does not exist.
// Warns when a post links to a not-yet-published post scheduled after it (the link 404s until then).
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const root = process.cwd();
const dirs = { posts: "content/posts", hubs: "content/hubs", authors: "content/authors" };
const STATIC_ROOT_PATHS = new Set(["", "pm-interview-questions", "blog", "partners", "compare", "terms", "privacy", "editorial-policy", "feed.xml", "llms.txt", "sitemap.xml", "robots.txt", "opengraph-image"]);

function list(dir, ext) {
  const full = path.join(root, dir);
  return fs.existsSync(full) ? fs.readdirSync(full).filter((f) => ext.test(f) && !f.startsWith("_")) : [];
}

const posts = new Map(
  list(dirs.posts, /\.mdx?$/).map((f) => {
    const { data, content } = matter(fs.readFileSync(path.join(root, dirs.posts, f), "utf8"));
    return [f.replace(/\.mdx?$/, ""), { file: `${dirs.posts}/${f}`, date: new Date(data.date), draft: !!data.draft, content }];
  }),
);
const hubs = new Map(
  list(dirs.hubs, /\.mdx$/).map((f) => {
    const { content } = matter(fs.readFileSync(path.join(root, dirs.hubs, f), "utf8"));
    return [f.replace(/\.mdx$/, ""), { file: `${dirs.hubs}/${f}`, content }];
  }),
);
const authors = new Set(list(dirs.authors, /\.json$/).map((f) => f.replace(/\.json$/, "")));

const LINK = /\]\((\/[^)\s]*)|href=["'{`]+(\/[^"'}`\s]*)/g;
const errors = [];
const warnings = [];

function check(source, content, sourceDate) {
  for (const m of content.matchAll(LINK)) {
    const href = m[1] ?? m[2];
    const pathname = href.split(/[?#]/)[0].replace(/\/+$/, "");
    const parts = pathname.split("/").slice(1);
    if (parts[0] === "blog" && parts.length === 2) {
      const target = posts.get(parts[1]);
      if (!target) errors.push(`${source}: links to ${href}, but content/posts/${parts[1]}.mdx does not exist`);
      else if (target.draft) warnings.push(`${source}: links to draft post ${href}`);
      else if (sourceDate && target.date > sourceDate && target.date.getTime() > Date.now())
        warnings.push(`${source}: links to ${href}, scheduled for ${target.date.toISOString().slice(0, 10)} (after this post)`);
    } else if (parts[0] === "authors" && parts.length === 2) {
      if (!authors.has(parts[1])) errors.push(`${source}: links to ${href}, but content/authors/${parts[1]}.json does not exist`);
    } else if (parts.length === 1 && !STATIC_ROOT_PATHS.has(parts[0])) {
      if (!hubs.has(parts[0])) errors.push(`${source}: links to ${href}, but no page or hub (content/hubs/${parts[0]}.mdx) exists`);
    }
  }
}

for (const post of posts.values()) check(post.file, post.content, post.date);
for (const hub of hubs.values()) check(hub.file, hub.content);

for (const w of warnings) console.warn(`[check-links] warning: ${w}`);
if (errors.length) {
  for (const e of errors) console.error(`[check-links] error: ${e}`);
  console.error(`[check-links] ${errors.length} broken internal link(s).`);
  process.exit(1);
}
console.log(`[check-links] ${posts.size} posts and ${hubs.size} hubs checked, no broken internal links.`);
