import { Reveal } from "@/components/site/Reveal";
import { practiceLink } from "@/lib/site";

const ROOMS = [
  {
    name: "Google-style",
    body: "Design parking features for Maps, measure Calendar, then diagnose a metric.",
    run: "6ae78557e530882fff00f175",
  },
  {
    name: "Meta-style",
    body: "Design a volunteering product, judge an experiment whose headline hides a problem, then a drive question.",
    run: "6ae7857de530882fff00f17c",
  },
  {
    name: "Amazon-style",
    body: "Two real stories dug deep, then a product problem worked backwards from the customer, press release first.",
    run: "6ae785b815fb46c3b6c09286",
  },
  {
    name: "AI lab-style",
    body: "Fix an assistant that is confident but wrong, then decide whether to keep funding a GenAI bet without traction.",
    run: "6ae785db15fb46c3b6c09288",
  },
];

export function CompanyRooms() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-12" aria-labelledby="company-rooms">
      <Reveal>
        <div className="rounded-[32px] border-2 border-ink bg-card p-6 shadow-[var(--shadow-pop)] md:p-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-accent-deep uppercase">Interview date set?</p>
              <h2 id="company-rooms" className="display mt-2 max-w-2xl text-3xl font-semibold sm:text-4xl">
                Rehearse the loop, in company-style rooms.
              </h2>
            </div>
            <a
              href={practiceLink("landing", "full-loop", "6ae78586622e61dd05f1b261")}
              className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition hover:bg-accent"
            >
              Run the Full Loop: four interviewers, one sitting →
            </a>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ROOMS.map((r) => (
              <li key={r.name}>
                <a
                  href={practiceLink("landing", `room-${r.name.toLowerCase().replace(/[^a-z]+/g, "-")}`, r.run)}
                  className="graph-paper group flex h-full flex-col rounded-2xl border-2 border-ink/10 bg-paper p-4 transition hover:-translate-y-1 hover:border-ink"
                >
                  <span className="display text-xl font-semibold">{r.name} room</span>
                  <span className="mt-2 text-[14px] leading-relaxed text-ink-soft">{r.body}</span>
                  <span className="mt-auto pt-3 text-sm font-semibold text-accent-deep">Enter the room →</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-xs text-muted">
            Styled after rounds candidates report, with made-up numbers. Not affiliated with or endorsed by any company.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
