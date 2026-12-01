import Link from "next/link";
import type { Author } from "@/lib/authors";

function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function AuthorAvatar({ author, className = "h-14 w-14 text-lg" }: { author: Author; className?: string }) {
  if (author.image) {
    return <img src={author.image} alt="" className={`${className} shrink-0 rounded-full border-2 border-ink object-cover`} />;
  }
  return (
    <span
      aria-hidden
      className={`${className} display grid shrink-0 place-items-center rounded-full border-2 border-ink bg-butter-soft font-semibold text-ink`}
    >
      {initials(author.name)}
    </span>
  );
}

export function AuthorBox({ author, reviewer }: { author: Author; reviewer?: { name: string; url?: string } }) {
  return (
    <section
      aria-label="About the author"
      className="mt-12 flex flex-col gap-4 rounded-3xl border-2 border-ink/10 bg-card p-6 sm:flex-row sm:items-start"
    >
      <AuthorAvatar author={author} />
      <div className="flex-1">
        <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">Written by</p>
        <p className="mt-1 text-lg font-semibold text-ink">
          <Link href={author.url} rel="author" className="hover:text-accent-deep">
            {author.name}
          </Link>
        </p>
        <p className="text-sm text-ink-soft">{author.role}</p>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{author.shortBio}</p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium">
          <Link href={author.url} className="underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-deep">
            More from {author.name.split(" ")[0]}
          </Link>
          {author.sameAs.map((url) => (
            <a key={url} href={url} rel="me noopener" target="_blank" className="text-ink-soft hover:text-ink">
              {url.includes("linkedin.com") ? "LinkedIn" : new URL(url).hostname.replace(/^www\./, "")}
            </a>
          ))}
        </div>
        {reviewer && (
          <p className="mt-4 border-t border-ink/10 pt-3 text-sm text-ink-soft">
            Reviewed by{" "}
            {reviewer.url ? (
              <Link href={reviewer.url} className="font-medium text-ink hover:text-accent-deep">
                {reviewer.name}
              </Link>
            ) : (
              <span className="font-medium text-ink">{reviewer.name}</span>
            )}
          </p>
        )}
        <p className="mt-3 text-xs text-muted">
          PM Interview Prep is published by ToughTongue AI, which makes the AI interviewer linked from this guide.
        </p>
      </div>
    </section>
  );
}
