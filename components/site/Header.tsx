import Link from "next/link";
import { PILLARS, getAllHubs } from "@/lib/hubs";
import { practiceLink, site } from "@/lib/site";
import { LogoMark } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { NavLink } from "./NavLink";

const PRIMARY = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/pm-interview-questions", label: "Question bank" },
  { href: "/blog", label: "Guides & answers" },
  { href: "/compare", label: "Compare tools" },
  { href: "/partners", label: "Partners" },
];

export function Header() {
  const hubs = getAllHubs();
  const guides = [
    { href: `/blog/${PILLARS.pm.guidePost}`, label: "PM interview guide" },
    ...hubs.map((h) => ({ href: `/${h.slug}`, label: h.navLabel })),
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5">
        <Link href="/" className="flex items-center gap-2.5" aria-label={`${site.name} home`}>
          <LogoMark />
          <span className="display text-lg font-semibold whitespace-nowrap text-ink">
            PM<span className="text-accent">.</span>interviews
          </span>
        </Link>
        <nav className="flex items-center gap-1 text-sm font-medium text-ink-soft lg:gap-2" aria-label="Main">
          <div className="group relative hidden md:block">
            <button
              type="button"
              aria-haspopup="true"
              className="rounded-full px-3 py-2 hover:text-ink group-focus-within:text-ink"
            >
              Guides <span aria-hidden>▾</span>
            </button>
            <ul className="invisible absolute top-full left-0 z-50 mt-1 min-w-48 rounded-2xl border-2 border-ink/10 bg-card p-2 opacity-0 shadow-[var(--shadow-card)] transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              {guides.map((g) => (
                <li key={g.href}>
                  <Link href={g.href} className="block rounded-xl px-3 py-2 hover:bg-paper hover:text-ink">
                    {g.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <NavLink href="/pm-interview-questions" className="hidden rounded-full px-3 py-2 whitespace-nowrap hover:text-ink md:inline">
            Question bank
          </NavLink>
          <NavLink href="/blog" className="hidden rounded-full px-3 py-2 hover:text-ink md:inline">
            Blog
          </NavLink>
          <NavLink href="/compare" className="hidden rounded-full px-3 py-2 hover:text-ink md:inline">
            Compare
          </NavLink>
          <NavLink href="/partners" className="hidden rounded-full px-3 py-2 hover:text-ink md:inline">
            Partners
          </NavLink>
          <a
            href={practiceLink("header")}
            className="ml-1 rounded-full border-2 border-ink bg-ink px-4 py-2 font-semibold whitespace-nowrap text-paper transition hover:border-accent hover:bg-accent"
          >
            <span className="lg:hidden">Practice</span>
            <span className="hidden lg:inline">Practice an interview</span>
          </a>
          <MobileMenu primary={PRIMARY} guides={guides} />
        </nav>
      </div>
    </header>
  );
}
