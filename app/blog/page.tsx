import type { Metadata } from "next";
import Link from "next/link";
import { PostCard } from "@/components/blog/PostCard";
import { Reveal } from "@/components/site/Reveal";
import { JsonLd, breadcrumbLd } from "@/lib/jsonld";
import { getAllPosts, getAllTags } from "@/lib/posts";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "The PM Interview Playbook: Guides & Worked Answers",
  description:
    "How to prepare for product manager interviews: product sense, metrics, root cause, strategy, estimation and behavioral guides with fully worked answers.",
  alternates: { canonical: "/blog" },
  openGraph: { url: "/blog", title: "The PM Interview Playbook" },
};

export default function BlogIndex() {
  const posts = getAllPosts();
  const tags = getAllTags();
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const rest = posts.filter((p) => p !== featured);

  return (
    <div className="mx-auto max-w-6xl px-5 pt-14 pb-10">
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }])} />
      <Reveal>
        <p className="text-xs font-semibold tracking-[0.16em] text-accent-deep uppercase">The PM playbook</p>
        <h1 className="display mt-3 max-w-3xl text-5xl leading-[1.05] font-semibold sm:text-6xl">
          How to crack PM interviews, one question at a time.
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-ink-soft">
          Frameworks, metric trees, estimation math and full worked answers for product sense, analytical, strategy and
          behavioral rounds at Google, Meta, Amazon and AI labs.
        </p>
      </Reveal>

      {tags.length > 0 && (
        <Reveal delay={0.05}>
          <ul className="mt-8 flex flex-wrap gap-2 text-sm">
            <li>
              <span className="inline-block rounded-full border-2 border-ink bg-ink px-3.5 py-1.5 font-semibold text-paper">
                All
              </span>
            </li>
            {tags.map((t) => (
              <li key={t.slug}>
                <Link
                  href={`/blog/tag/${t.slug}`}
                  className="inline-block rounded-full border-2 border-ink/15 bg-card px-3.5 py-1.5 font-medium transition hover:border-ink"
                >
                  {t.tag} <span className="text-muted">{t.count}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      )}

      {featured && (
        <Reveal className="mt-12" delay={0.1}>
          <PostCard post={featured} large />
        </Reveal>
      )}

      {rest.length > 0 && (
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((post, i) => (
            <Reveal key={post.slug} delay={(i % 3) * 0.06}>
              <PostCard post={post} index={i + 1} />
            </Reveal>
          ))}
        </div>
      )}

      {posts.length === 0 && <p className="mt-12 text-ink-soft">The first guide is on its way.</p>}
    </div>
  );
}
