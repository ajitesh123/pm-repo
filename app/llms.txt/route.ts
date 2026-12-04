import { getAllHubs } from "@/lib/hubs";
import { getAllPosts } from "@/lib/posts";
import { absoluteUrl, site } from "@/lib/site";
import { COMPARISONS } from "@/lib/comparisons";
import { TOOLS } from "@/lib/tools";

export const revalidate = 3600;

export function GET() {
  const hubs = getAllHubs();
  const posts = getAllPosts();
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `Published by ${site.publisher.name} (${site.publisher.url}). Practice interviews run on ToughTongue AI: ${site.collectionUrl}`,
    "",
    ...(hubs.length
      ? ["## Guides", "", ...hubs.map((h) => `- [${h.title}](${absoluteUrl(`/${h.slug}`)}): ${h.description}`), ""]
      : []),
    "## Question bank",
    "",
    `- [PM interview questions](${absoluteUrl("/pm-interview-questions")}): searchable by question type and company`,
    "",
    "## Comparisons",
    "",
    ...COMPARISONS.map((c) => `- [${c.title}](${absoluteUrl(`/compare/${c.slug}`)}): ${c.description}`),
    "",
    "## Tool reviews",
    "",
    ...TOOLS.map((t) => `- [${t.name} review](${absoluteUrl(`/compare/reviews/${t.slug}`)}): ${t.bestFor}`),
    "",
    "## Posts",
    "",
    ...posts.map((p) => `- [${p.title}](${absoluteUrl(`/blog/${p.slug}`)}): ${p.description}`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
