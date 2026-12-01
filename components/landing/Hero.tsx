import { PmOwl } from "@/components/mascot/PmOwl";
import { MascotMotionToggle } from "@/components/mascot/MascotMotion";
import { CtaButton } from "@/components/site/CtaButton";

export function Hero({ practiceHref, secondaryHref }: { practiceHref: string; secondaryHref: string }) {
  return (
    <section className="relative overflow-hidden">
      <div className="graph-paper absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_40%,black_20%,transparent_70%)]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-5 pt-8 pb-10 md:grid-cols-[1.15fr_1fr] md:gap-10 md:pt-10 md:pb-12">
        <div>
          <p className="font-mono text-xs font-semibold tracking-[0.16em] text-accent-deep uppercase">
            PM interview coaching, built by an ex-Google PM
          </p>
          <h1 className="display mt-4 text-[2.2rem] leading-[1.05] font-semibold text-ink sm:text-[2.7rem] md:text-[3.35rem]">
            Crack your <span className="hand-underline">product manager interviews</span>
            <span className="text-accent">.</span>
          </h1>
          <div className="mt-5 max-w-xl space-y-1 text-lg leading-snug text-ink-soft">
            <p>Practice with an interviewer that follows up, one question at a time.</p>
            <p>Answer out loud, get a report with a hire band, and run it again.</p>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <CtaButton href={practiceHref}>Start a free mock interview</CtaButton>
            <CtaButton href={secondaryHref} variant="ghost">
              How to prepare for PM interviews
            </CtaButton>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-soft">
            {["25 free minutes", "All lesson videos free", "Product sense to behavioral"].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rotate-45 bg-accent" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-mascot-scene relative mx-auto w-full max-w-[420px]">
          <div className="relative mx-auto h-[232px] w-full md:h-[368px]">
            <div className="absolute inset-x-12 bottom-4 h-32 rounded-[50%] bg-butter-soft/60 blur-2xl" />
            <div className="hero-doodle-note absolute top-9 left-0 hidden -rotate-6 lg:block" aria-hidden="true">
              <span>Who is the user?</span>
              <svg viewBox="0 0 72 46" className="mt-1 ml-7 h-10 w-16" fill="none">
                <path d="M4 3q45-2 55 33m-10-4 12 6 2-13" />
              </svg>
            </div>
            <div className="hero-doodle-note absolute top-40 -right-1 hidden rotate-6 lg:block" aria-hidden="true">
              <span>North star?</span>
              <svg viewBox="0 0 86 18" className="h-4 w-20" fill="none">
                <path d="M3 9q35-7 79-3M8 15q26-5 54-5" />
              </svg>
            </div>
            <div className="hero-doodle-note absolute bottom-11 -left-1 hidden -rotate-3 lg:block" aria-hidden="true">
              <span className="text-[16px]">ship small, or wait?</span>
            </div>
            <PmOwl
              title="Ben the owl, your bespectacled PM interviewer with a lanyard and a sticky note"
              className="relative mx-auto h-full w-auto"
            />
          </div>
          <div className="mascot-speech relative mx-auto mt-1 w-fit max-w-[310px] border-2 border-ink bg-card px-5 py-3 text-center text-[15px] leading-snug text-ink shadow-[3px_4px_0_0_#14213d]">
            <p>“Feed impressions fell 8%.</p>
            <p className="font-semibold">Where would you start?”</p>
          </div>
          <div className="mt-1 text-center">
            <MascotMotionToggle />
          </div>
        </div>
      </div>
    </section>
  );
}
