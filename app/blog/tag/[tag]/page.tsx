import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/blog/PostCard";
import { Reveal } from "@/components/site/Reveal";
import { JsonLd, breadcrumbLd } from "@/lib/jsonld";
import { MIN_INDEXABLE_TAG_POSTS, getAllTags, getPostsByTag } from "@/lib/posts";

type Params = { tag: string };

export const revalidate = 3600;

export function generateStaticParams(): Params[] {
  return getAllTags().map((t) => ({ tag: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { tag } = await params;
  const entry = getAllTags().find((t) => t.slug === tag);
  if (!entry) return {};
  const title = `${entry.tag} guides for PM interviews`;
  return {
    title,
    description: `Every PM interview guide and worked answer about ${entry.tag}: frameworks, examples and practice for product manager interviews.`,
    alternates: { canonical: `/blog/tag/${tag}` },
    openGraph: { url: `/blog/tag/${tag}`, title },
    ...(entry.count < MIN_INDEXABLE_TAG_POSTS ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function TagPage({ params }: { params: Promise<Params> }) {
  const { tag } = await params;
  const entry = getAllTags().find((t) => t.slug === tag);
  if (!entry) notFound();
  const posts = getPostsByTag(tag);

  return (
    <div className="mx-auto max-w-6xl px-5 pt-14 pb-10">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: entry.tag, path: `/blog/tag/${tag}` },
        ])}
      />
      <Reveal>
        <Link href="/blog" className="text-sm font-medium text-ink-soft hover:text-ink">
          ← All guides
        </Link>
        <h1 className="display mt-4 text-5xl font-semibold">
          <span className="text-accent">#</span>
          {entry.tag}
        </h1>
        <p className="mt-3 text-lg text-ink-soft">
          {posts.length} {posts.length === 1 ? "guide" : "guides"} on {entry.tag} for PM interviews.
        </p>
      </Reveal>
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post, i) => (
          <Reveal key={post.slug} delay={(i % 3) * 0.06}>
            <PostCard post={post} index={i} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
