import { getAllHubs } from "@/lib/hubs";
import { getAllPosts } from "@/lib/posts";
import { absoluteUrl, site } from "@/lib/site";
import { COMPARISONS } from "@/lib/comparisons";
import { TOOLS } from "@/lib/tools";
import { LEWIS_LIN, LEWIS_QUESTIONS, QUESTIONS } from "@/lib/question-bank";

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
    `- [PM interview questions](${absoluteUrl("/pm-interview-questions")}): ${QUESTIONS.length} questions searchable by company, type, source and topic. Each question has a readable canonical URL and a prompt for creating a voice interview using Tough Tongue AI MCP and the pm-scenario-builder skill. Original ID-only URLs permanently redirect to their readable URLs.`,
    `- [Lewis Lin’s PM Question Bank](${absoluteUrl(LEWIS_LIN.path)}): ${LEWIS_QUESTIONS.length} questions from Lewis Lin’s community bank. Preserve attribution to the bank and its candidate submissions; these are not official company questions or Lewis Lin model answers.`,
    `- [Question retrieval API](${absoluteUrl("/api/questions")}): JSON with question IDs, text, types, companies, tags, canonical URLs and source-row links. GET parameters: q, type, company, source=lewis-lin, tag, offset (default 0), limit (1–100, default 50). Follow the next URL for pagination.`,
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
