import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import { PostCard } from "@/components/blog/PostCard";
import { getMdxComponents } from "@/components/mdx";
import { PracticeCTA } from "@/components/mdx/PracticeCTA";
import { Reveal } from "@/components/site/Reveal";
import { getAllHubs, getHub } from "@/lib/hubs";
import { JsonLd, breadcrumbLd, itemListLd } from "@/lib/jsonld";
import { formatDate, getPostsByPillar } from "@/lib/posts";

type Params = { hub: string };

export const dynamicParams = false;
export const revalidate = 3600;

export function generateStaticParams(): Params[] {
  return getAllHubs().map((h) => ({ hub: h.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { hub: slug } = await params;
  const hub = getHub(slug);
  if (!hub) return {};
  return {
    title: { absolute: hub.seoTitle ?? hub.title },
    description: hub.description,
    alternates: { canonical: `/${hub.slug}` },
    openGraph: { url: `/${hub.slug}`, title: hub.title, description: hub.description },
  };
}

export default async function HubPage({ params }: { params: Promise<Params> }) {
  const { hub: slug } = await params;
  const hub = getHub(slug);
  if (!hub) notFound();
  const posts = getPostsByPillar(hub.pillar);
  const campaign = `hub-${hub.slug}`;

  return (
    <div className="mx-auto max-w-6xl px-5 pt-14 pb-10">
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: hub.navLabel, path: `/${hub.slug}` },
          ]),
          ...(posts.length
            ? [itemListLd(hub.title, posts.map((p) => ({ name: p.title, path: `/blog/${p.slug}` })))]
            : []),
        ]}
      />
      <header className="mx-auto max-w-3xl text-center">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.16em] text-accent-deep uppercase">{hub.label} guide</p>
          <h1 className="display mt-4 text-[2.5rem] leading-[1.06] font-semibold text-ink sm:text-[3.4rem]">
            {hub.title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl font-serif text-xl leading-relaxed text-ink-soft">{hub.description}</p>
          {hub.updated && (
            <p className="mt-4 text-sm text-muted">
              Updated <time dateTime={hub.updated.toISOString()}>{formatDate(hub.updated)}</time>
            </p>
          )}
        </Reveal>
      </header>

      <div className="prose-pm mx-auto mt-12 max-w-[42rem]">
        <MDXRemote
          source={hub.content}
          components={getMdxComponents(campaign, hub.practiceCase)}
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

      {posts.length > 0 && (
        <section className="mt-16" aria-labelledby="hub-posts">
          <h2 id="hub-posts" className="display text-3xl font-semibold">
            Every {hub.label} guide
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <Reveal key={post.slug} delay={(i % 3) * 0.06}>
                <PostCard post={post} index={i} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <div className="mx-auto max-w-[42rem]">
        <PracticeCTA campaign={campaign} practiceCase={hub.practiceCase} variant="banner" placement="hub-end" />
      </div>
    </div>
  );
}
