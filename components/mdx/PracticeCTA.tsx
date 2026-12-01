import { collectionLink, practiceLink } from "@/lib/site";
import { LogoMark } from "@/components/site/Logo";

type Props = {
  campaign: string;
  /** The post's `practiceCase` frontmatter (run ID or URL). */
  practiceCase?: string;
  /** Per-block override, for example `<PracticeCTA case="6aff3d93bd1c0dc3ae6d1623" />`. */
  case?: string;
  variant?: "inline" | "banner" | "sidebar";
  title?: string;
  body?: string;
  button?: string;
  placement?: string;
  /**
   * Forces a generic destination instead of the post's `practiceCase`: "collection" is the
   * ToughTongue AI PM course, "practice" the PM interview page. With neither `to` nor a
   * case, the link falls back to the collection.
   */
  to?: "practice" | "collection";
};

const DEFAULTS = {
  title: "Practise this question out loud",
  body: "Reading a sample answer is step one. ToughTongue AI runs a live mock PM interview with you: it asks one follow-up at a time, holds the data until you ask, throws a curveball and writes a report with a hire band.",
  button: "Start a free mock interview",
};

export function PracticeCTA({
  campaign,
  practiceCase,
  case: caseOverride,
  variant = "inline",
  title,
  body,
  button,
  placement = "inline",
  to,
}: Props) {
  const target = caseOverride ?? (to ? undefined : practiceCase);
  const href = target
    ? practiceLink(campaign, placement, target)
    : to === "practice"
      ? practiceLink(campaign, placement)
      : collectionLink(campaign, placement);
  const t = title ?? DEFAULTS.title;
  const b = body ?? DEFAULTS.body;
  const label = button ?? DEFAULTS.button;

  if (variant === "sidebar") {
    return (
      <div className="rounded-2xl border-2 border-ink bg-accent-soft p-4 shadow-[4px_4px_0_0_#14213d]">
        <p className="display text-lg leading-snug font-semibold text-ink">{t}</p>
        <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">{b}</p>
        <a
          href={href}
          className="mt-3 inline-flex rounded-full bg-ink px-4 py-2 text-[13px] font-semibold text-paper transition hover:bg-accent"
        >
          {label} →
        </a>
      </div>
    );
  }

  if (variant === "banner") {
    return (
      <aside className="not-prose my-14 overflow-hidden rounded-[28px] border-2 border-ink bg-ink text-paper shadow-[6px_6px_0_0_#5b5bd6] md:-mx-10">
        <div className="grid gap-6 p-7 md:grid-cols-[1fr_auto] md:items-center md:p-9">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-butter uppercase">
              AI PM mock interviews · ToughTongue AI
            </p>
            <p className="display mt-2 text-3xl leading-tight font-semibold">{t}</p>
            <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-paper/75">{b}</p>
          </div>
          <a
            href={href}
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-paper bg-accent px-6 py-3.5 font-semibold text-white transition hover:-translate-y-0.5"
          >
            {label} →
          </a>
        </div>
      </aside>
    );
  }

  return (
    <aside className="not-prose my-10 flex flex-col gap-4 rounded-2xl border-2 border-dashed border-accent bg-card p-5 sm:flex-row sm:items-center">
      <LogoMark className="h-11 w-11 shrink-0" />
      <div className="flex-1">
        <p className="text-[16px] font-semibold text-ink">{t}</p>
        <p className="mt-1 text-[14px] leading-relaxed text-ink-soft">{b}</p>
      </div>
      <a
        href={href}
        className="inline-flex shrink-0 items-center justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-accent-deep"
      >
        {label} →
      </a>
    </aside>
  );
}
