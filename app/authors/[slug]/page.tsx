import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AuthorAvatar } from "@/components/blog/AuthorBox";
import { PostCard } from "@/components/blog/PostCard";
import { Reveal } from "@/components/site/Reveal";
import { getAllAuthors, getAuthor } from "@/lib/authors";
import { JsonLd, breadcrumbLd, profilePageLd } from "@/lib/jsonld";
import { getPostsByAuthor } from "@/lib/posts";

type Params = { slug: string };

export const dynamicParams = false;
export const revalidate = 3600;

export function generateStaticParams(): Params[] {
  return getAllAuthors().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const author = getAuthor(slug);
  if (!author) return {};
  const title = `${author.name}, ${author.role}`;
  return {
    title: { absolute: `${author.name} | PM Interview Prep` },
    description: author.shortBio,
    alternates: { canonical: author.url },
    openGraph: { type: "profile", url: author.url, title, description: author.shortBio },
  };
}

export default async function AuthorPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const author = getAuthor(slug);
  if (!author) notFound();
  const posts = getPostsByAuthor(author.slug);

  return (
    <div className="mx-auto max-w-6xl px-5 pt-14 pb-10">
      <JsonLd
        data={[
          profilePageLd(author.slug, author.url),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: author.name, path: author.url },
          ]),
        ]}
      />
      <Reveal>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <AuthorAvatar author={author} className="h-24 w-24 text-3xl" />
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-accent-deep uppercase">Author</p>
            <h1 className="display mt-2 text-5xl font-semibold">{author.name}</h1>
            <p className="mt-2 text-lg text-ink-soft">{author.role}</p>
          </div>
        </div>
        <div className="mt-8 max-w-3xl space-y-4 font-serif text-xl leading-relaxed text-ink-soft">
          {author.bio.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        {author.sameAs.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-3 text-sm font-semibold">
            {author.sameAs.map((url) => (
              <li key={url}>
                <a
                  href={url}
                  rel="me noopener"
                  target="_blank"
                  className="inline-block rounded-full border-2 border-ink/15 bg-card px-4 py-2 hover:border-ink"
                >
                  {url.includes("linkedin.com") ? "LinkedIn" : new URL(url).hostname.replace(/^www\./, "")} →
                </a>
              </li>
            ))}
          </ul>
        )}
      </Reveal>

      {posts.length > 0 && (
        <section className="mt-16">
          <h2 className="display text-3xl font-semibold">
            {posts.length} {posts.length === 1 ? "guide" : "guides"} by {author.name.split(" ")[0]}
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
    </div>
  );
}
