import Link from "next/link";
import { formatDate, type Post } from "@/lib/posts";

const ACCENTS = ["bg-accent-soft", "bg-sage-soft", "bg-butter-soft"];

export function PostCard({ post, index = 0, large = false }: { post: Post; index?: number; large?: boolean }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`group flex h-full flex-col rounded-3xl border-2 border-ink/10 bg-card p-6 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-ink ${large ? "md:p-10" : ""}`}
    >
      <div className={`mb-6 flex items-center justify-between rounded-2xl ${ACCENTS[index % ACCENTS.length]} px-4 py-3`}>
        <span className="font-mono text-[11px] font-semibold tracking-wider text-ink uppercase">{post.tags[0] ?? "Guide"}</span>
        <span className="font-mono text-[11px] text-ink-soft">{post.readingMinutes} min read</span>
      </div>
      <h3
        className={`display font-semibold text-ink transition-colors group-hover:text-accent-deep ${large ? "text-3xl md:text-[2.6rem] md:leading-[1.1]" : "text-2xl leading-snug"}`}
      >
        {post.title}
      </h3>
      <p className={`mt-3 text-ink-soft ${large ? "text-lg" : "text-[15px]"} line-clamp-3`}>{post.description}</p>
      <div className="mt-auto flex items-center justify-between pt-6 text-sm text-muted">
        <time dateTime={post.date.toISOString()}>{formatDate(post.date)}</time>
        <span className="font-semibold text-ink transition-transform group-hover:translate-x-1">Read →</span>
      </div>
    </Link>
  );
}
