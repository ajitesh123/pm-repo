import { getAllPosts, getPost } from "@/lib/posts";
import { ogSize, renderOgImage } from "@/lib/og";

export const alt = "PM interview guide";
export const size = ogSize;
export const contentType = "image/png";
export const revalidate = 3600;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  return renderOgImage({
    eyebrow: post?.tags[0] ? `PM playbook · ${post.tags[0]}` : "PM playbook",
    title: post?.title ?? "PM Interview Prep",
    footer: post ? `${post.readingMinutes} min read · PM Interview Prep` : "PM Interview Prep",
  });
}
