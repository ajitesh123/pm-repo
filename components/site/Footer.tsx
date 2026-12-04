import Link from "next/link";
import { practiceLink, site } from "@/lib/site";
import { getAllPosts, getAllTags } from "@/lib/posts";
import { PILLARS, getAllHubs } from "@/lib/hubs";
import { COMPARISONS } from "@/lib/comparisons";
import { TOOLS } from "@/lib/tools";
import { ALL_PARTNERS } from "@/lib/partners";
import { LogoMark } from "./Logo";

type FooterLink = { href: string; label: string; external?: boolean };

function Column({ title, links, more }: { title: string; links: FooterLink[]; more?: FooterLink }) {
  return (
    <div>
      <h3 className="text-xs font-semibold tracking-[0.14em] text-ink uppercase">{title}</h3>
      <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
        {links.map((l) => (
          <li key={l.href}>
            {l.external ? (
              <a href={l.href} rel="noopener" className="hover:text-accent-deep">
                {l.label}
              </a>
            ) : (
              <Link href={l.href} className="hover:text-accent-deep">
                {l.label}
              </Link>
            )}
          </li>
        ))}
        {more && (
          <li>
            <Link href={more.href} className="font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4">
              {more.label}
            </Link>
          </li>
        )}
      </ul>
    </div>
  );
}

export function Footer() {
  const tags = getAllTags().slice(0, 12);
  const hubs = getAllHubs();
  const posts = getAllPosts();

  const guides: FooterLink[] = [
    { href: "/pm-interview-questions", label: "PM interview question bank" },
    { href: `/blog/${PILLARS.pm.guidePost}`, label: "How to prepare for PM interviews" },
    ...hubs.map((h) => ({ href: `/${h.slug}`, label: h.title })),
    ...posts
      .filter((p) => p.company?.length === 1 && p.slug !== PILLARS.pm.guidePost)
      .slice(0, 4)
      .map((p) => ({ href: `/blog/${p.slug}`, label: p.title })),
  ].slice(0, 8);

  const cases: FooterLink[] = posts
    .filter((p) => !guides.some((g) => g.href === `/blog/${p.slug}`))
    .slice(0, 6)
    .map((p) => ({ href: `/blog/${p.slug}`, label: p.title }));

  const compare: FooterLink[] = [
    ...COMPARISONS.slice(0, 4).map((c) => ({ href: `/compare/${c.slug}`, label: c.shortTitle ?? c.title })),
    ...TOOLS.filter((t) => !t.ours)
      .slice(0, 4)
      .map((t) => ({ href: `/compare/reviews/${t.slug}`, label: `${t.name} review` })),
  ];

  const partners: FooterLink[] = ALL_PARTNERS.map((p) => ({
    href: p.kind === "practice" ? "/partners#practice-partner" : `/partners/${p.slug}`,
    label: p.name,
  }));

  const company: FooterLink[] = [
    { href: site.publisher.url, label: "About Tough Tongue AI", external: true },
    { href: practiceLink("footer"), label: "AI mock PM interviews", external: true },
    { href: "/editorial-policy", label: "Editorial policy" },
    { href: "/terms", label: "Terms of use" },
    { href: "/privacy", label: "Privacy policy" },
    { href: "/feed.xml", label: "RSS feed" },
  ];

  return (
    <footer className="mt-24 border-t-2 border-ink bg-paper-deep/70">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col gap-6 border-b border-ink/10 py-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-md">
            <div className="flex items-center gap-2.5">
              <LogoMark />
              <span className="display text-xl font-semibold">PM Interview Prep</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Question guides, worked answers and honest tool comparisons for product manager interviews. Published
              by{" "}
              <a href={site.publisher.url} className="underline underline-offset-2 hover:text-accent-deep">
                Tough Tongue AI
              </a>
              .
            </p>
          </div>
          <a
            href={practiceLink("footer", "band")}
            className="inline-flex w-fit items-center gap-2 rounded-full border-2 border-ink bg-accent px-6 py-3 font-semibold text-white shadow-[var(--shadow-pop)] transition hover:-translate-y-0.5"
          >
            Practise an interview free →
          </a>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 md:grid-cols-3 lg:grid-cols-5">
          <Column title="Guides" links={guides} />
          <Column title="Worked answers" links={cases} more={{ href: "/blog", label: "All posts" }} />
          <Column title="Compare" links={compare} more={{ href: "/compare", label: "All comparisons" }} />
          <Column title="Partners" links={partners} more={{ href: "/partners", label: "Become a partner" }} />
          <Column title="Company" links={company} />
        </nav>

        {tags.length > 0 && (
          <div className="border-t border-ink/10 py-8">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-ink uppercase">Topics</h3>
            <ul className="mt-4 flex flex-wrap gap-2 text-sm">
              {tags.map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/blog/tag/${t.slug}`}
                    className="inline-block rounded-full border border-ink/15 bg-card px-3 py-1 hover:border-ink"
                  >
                    {t.tag}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-col gap-3 border-t border-ink/10 py-6 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.publisher.name}. Google, Meta, Amazon and other company names are trademarks of their owners; this
            site is not affiliated with them.
          </p>
          <ul className="flex gap-4">
            <li>
              <Link href="/terms" className="hover:text-ink">
                Terms
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-ink">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/sitemap.xml" className="hover:text-ink">
                Sitemap
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
