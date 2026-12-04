import type { MetadataRoute } from "next";
import { getAllAuthors } from "@/lib/authors";
import { getAllHubs } from "@/lib/hubs";
import { MIN_INDEXABLE_TAG_POSTS, getAllPosts, getAllTags, getPostsByAuthor, getPostsByPillar, getPostsByTag, type Post } from "@/lib/posts";
import { absoluteUrl } from "@/lib/site";
import { CLUB_PARTNERS } from "@/lib/partners";
import { CHECKED, COMPARISONS } from "@/lib/comparisons";
import { TOOLS } from "@/lib/tools";
import { LEWIS_LIN, QUESTIONS, questionPath } from "@/lib/question-bank";

export const revalidate = 3600;

function lastModified(posts: Post[]): Date | undefined {
  const times = posts.map((p) => (p.updated ?? p.date).getTime());
  return times.length ? new Date(Math.max(...times)) : undefined;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const latest = lastModified(posts);

  return [
    { url: absoluteUrl("/"), lastModified: latest },
    { url: absoluteUrl("/pm-interview-questions") },
    { url: absoluteUrl(LEWIS_LIN.path) },
    ...QUESTIONS.map((q) => ({ url: absoluteUrl(questionPath(q)) })),
    { url: absoluteUrl("/blog"), lastModified: latest },
    { url: absoluteUrl("/compare"), lastModified: new Date(`${CHECKED}T00:00:00Z`) },
    ...TOOLS.map((t) => ({ url: absoluteUrl(`/compare/reviews/${t.slug}`), lastModified: new Date(`${CHECKED}T00:00:00Z`) })),
    ...COMPARISONS.map((c) => ({ url: absoluteUrl(`/compare/${c.slug}`), lastModified: new Date(`${c.checked}T00:00:00Z`) })),
    { url: absoluteUrl("/partners") },
    ...CLUB_PARTNERS.map((p) => ({ url: absoluteUrl(`/partners/${p.slug}`) })),
    { url: absoluteUrl("/editorial-policy") },
    { url: absoluteUrl("/terms") },
    { url: absoluteUrl("/privacy") },
    ...getAllHubs().map((hub) => ({
      url: absoluteUrl(`/${hub.slug}`),
      lastModified: hub.updated ?? lastModified(getPostsByPillar(hub.pillar)),
    })),
    ...posts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: post.updated ?? post.date,
    })),
    ...getAllTags()
      .filter((t) => t.count >= MIN_INDEXABLE_TAG_POSTS)
      .map((t) => ({ url: absoluteUrl(`/blog/tag/${t.slug}`), lastModified: lastModified(getPostsByTag(t.slug)) })),
    ...getAllAuthors()
      .filter((a) => getPostsByAuthor(a.slug).length > 0)
      .map((a) => ({ url: absoluteUrl(a.url), lastModified: lastModified(getPostsByAuthor(a.slug)) })),
  ];
}
