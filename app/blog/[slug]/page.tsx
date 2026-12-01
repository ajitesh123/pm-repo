import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { MobileToc, Toc } from "@/components/blog/Toc";
import { PostCard } from "@/components/blog/PostCard";
import { AuthorBox } from "@/components/blog/AuthorBox";
import { PracticeCTA } from "@/components/mdx/PracticeCTA";
import { getMdxComponents } from "@/components/mdx";
import { Reveal } from "@/components/site/Reveal";
import { JsonLd, articleLd, breadcrumbLd, faqLd } from "@/lib/jsonld";
import { authorName, resolveAuthor } from "@/lib/authors";
import { PILLARS, getHubForPillar } from "@/lib/hubs";
import { FAQ_HEADING, formatDate, getAdjacentPosts, getAllPosts, getPost, getRelatedPosts, tagSlug, type Post } from "@/lib/posts";
import { site } from "@/lib/site";

type Params = { slug: string };

// Scheduled posts go live on the first request after their date, without a redeploy.
export const revalidate = 3600;

function breadcrumbTrail(post: Post): { name: string; path: string }[] {
  const hub = getHubForPillar(post.pillar);
  const guide = post.pillar === "pm" ? PILLARS.pm.guidePost : undefined;
  const middle = hub
    ? { name: hub.navLabel, path: `/${hub.slug}` }
    : guide && guide !== post.slug
      ? { name: "PM interviews", path: `/blog/${guide}` }
      : { name: "Blog", path: "/blog" };
  return [{ name: "Home", path: "/" }, middle, { name: post.title, path: `/blog/${post.slug}` }];
}

export function generateStaticParams(): Params[] {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const url = `/blog/${post.slug}`;
  const author = resolveAuthor(post.author);
  return {
    title: { absolute: post.seoTitle ?? post.title },
    description: post.description,
    authors: [{ name: author?.name ?? post.author, url: author?.url }],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      siteName: site.name,
      publishedTime: post.date.toISOString(),
      modifiedTime: (post.updated ?? post.date).toISOString(),
      authors: [author?.name ?? post.author],
      tags: post.tags,
      ...(post.cover ? { images: [{ url: post.cover }] } : {}),
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description },
  };
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const campaign = post.ctaCampaign ?? `blog-${post.slug}`;
  const author = resolveAuthor(post.author);
  const reviewer = post.reviewedBy
    ? { name: authorName(post.reviewedBy), url: resolveAuthor(post.reviewedBy)?.url }
    : undefined;
  const trail = breadcrumbTrail(post);
  const related = getRelatedPosts(post);
  const { newer, older } = getAdjacentPosts(post.slug);

  return (
    <>
      <ReadingProgress />
      <JsonLd
        data={[
          articleLd(post),
          breadcrumbLd(trail),
          ...(post.faq.length ? [faqLd(post.faq)] : []),
        ]}
      />

      <article className="mx-auto max-w-6xl px-5 pt-10">
        <header className="mx-auto max-w-3xl text-center">
          <nav aria-label="Breadcrumb" className="text-sm text-ink-soft">
            {trail.slice(0, -1).map((crumb, i) => (
              <span key={crumb.path}>
                {i > 0 && <span className="mx-2 text-ink/30">/</span>}
                <Link href={crumb.path} className="hover:text-ink">
                  {crumb.name}
                </Link>
              </span>
            ))}
          </nav>
          <Reveal>
            <h1 className="display mt-5 text-[2.5rem] leading-[1.06] font-semibold text-ink sm:text-[3.4rem]">
              {post.title}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl font-serif text-xl leading-relaxed text-ink-soft">{post.description}</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm text-muted">
              {author ? (
                <Link href={author.url} rel="author" className="font-medium text-ink hover:text-accent-deep">
                  {author.name}
                </Link>
              ) : (
                <span className="font-medium text-ink">{post.author}</span>
              )}
              {reviewer && (
                <>
                  <span aria-hidden>·</span>
                  <span>Reviewed by {reviewer.name}</span>
                </>
              )}
              <span aria-hidden>·</span>
              <time dateTime={post.date.toISOString()}>{formatDate(post.date)}</time>
              {post.updated && (
                <>
                  <span aria-hidden>·</span>
                  <span>
                    Updated <time dateTime={post.updated.toISOString()}>{formatDate(post.updated)}</time>
                  </span>
                </>
              )}
              <span aria-hidden>·</span>
              <span>{post.readingMinutes} min read</span>
            </div>
          </Reveal>
        </header>

        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_240px]">
          <div className="mx-auto w-full min-w-0 max-w-[42rem]">
            <MobileToc items={post.toc} />
            <div className="prose-pm mt-8 lg:mt-0">
              <MDXRemote
                source={post.content}
                components={getMdxComponents(campaign, post.practiceCase)}
                options={{
                  blockJS: false,
                  mdxOptions: {
                    remarkPlugins: [remarkGfm],
                    rehypePlugins: [
                      rehypeSlug,
                      [rehypeAutolinkHeadings, { behavior: "wrap", properties: { className: ["heading-anchor"] } }],
                    ],
                  },
                }}
              />
            </div>

            {post.faq.length > 0 && (
              <section className="mt-14" aria-labelledby={FAQ_HEADING.id}>
                <h2 id={FAQ_HEADING.id} className="display text-3xl font-semibold text-ink">
                  {FAQ_HEADING.text}
                </h2>
                <div className="mt-6 divide-y divide-ink/10 rounded-3xl border-2 border-ink/10 bg-card">
                  {post.faq.map((f) => (
                    <details key={f.q} className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-semibold text-ink">
                        {f.q}
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-ink/15 transition-transform group-open:rotate-45">
                          +
                        </span>
                      </summary>
                      <p className="mt-3 font-serif text-[17px] leading-relaxed text-ink-soft">{f.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            <PracticeCTA
              campaign={campaign}
              practiceCase={post.practiceCase}
              variant="banner"
              placement="post-end"
              title="Now run it out loud with an AI interviewer"
              body="Reading builds the map; reps build the skill. Start a realistic mock PM interview, answer out loud with follow-ups, and get a report with a hire band in minutes."
            />

            {author && <AuthorBox author={author} reviewer={reviewer} />}

            {post.tags.length > 0 && (
              <ul className="mt-10 flex flex-wrap gap-2 text-sm">
                {post.tags.map((t) => (
                  <li key={t}>
                    <Link
                      href={`/blog/tag/${tagSlug(t)}`}
                      className="inline-block rounded-full border-2 border-ink/15 bg-card px-3 py-1 font-medium hover:border-ink"
                    >
                      #{t}
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            {(newer || older) && (
              <nav className="mt-10 grid gap-4 border-t border-ink/10 pt-8 sm:grid-cols-2" aria-label="More posts">
                {older ? (
                  <Link href={`/blog/${older.slug}`} className="group rounded-2xl p-3 hover:bg-card">
                    <span className="text-xs font-semibold tracking-wider text-muted uppercase">← Previous</span>
                    <span className="mt-1 block font-semibold text-ink group-hover:text-accent-deep">{older.title}</span>
                  </Link>
                ) : (
                  <span />
                )}
                {newer && (
                  <Link href={`/blog/${newer.slug}`} className="group rounded-2xl p-3 text-right hover:bg-card">
                    <span className="text-xs font-semibold tracking-wider text-muted uppercase">Next →</span>
                    <span className="mt-1 block font-semibold text-ink group-hover:text-accent-deep">{newer.title}</span>
                  </Link>
                )}
              </nav>
            )}
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-8">
              <Toc items={post.toc} />
              <PracticeCTA
                campaign={campaign}
                practiceCase={post.practiceCase}
                variant="sidebar"
                placement="sidebar"
                title="Practise while it’s fresh"
                body="Run this question type with an AI interviewer."
                button="Try a mock interview"
              />
            </div>
          </aside>
        </div>
      </article>

      {related.length > 0 && (
        <section className="mx-auto mt-20 max-w-6xl px-5">
          <h2 className="display text-3xl font-semibold">Keep practising</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {related.map((p, i) => (
              <PostCard key={p.slug} post={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
