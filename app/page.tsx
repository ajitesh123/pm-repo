import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/landing/Hero";
import { QuestionTypes } from "@/components/landing/QuestionTypes";
import { CompanyRooms } from "@/components/landing/CompanyRooms";
import { PrepPath } from "@/components/landing/PrepPath";
import { StartHere } from "@/components/landing/StartHere";
import { PartnerStrip } from "@/components/landing/PartnerStrip";
import { CaseTimeline } from "@/components/landing/CaseTimeline";
import { Differentiators } from "@/components/differentiators/Differentiators";
import { InterviewPreview } from "@/components/landing/InterviewPreview";
import { PostCard } from "@/components/blog/PostCard";
import { PmOwl } from "@/components/mascot/PmOwl";
import { MascotMotionProvider } from "@/components/mascot/MascotMotion";
import { PeekingMascot } from "@/components/mascot/PeekingMascot";
import { CtaButton } from "@/components/site/CtaButton";
import { Reveal } from "@/components/site/Reveal";
import { JsonLd, faqLd } from "@/lib/jsonld";
import { getAllPosts } from "@/lib/posts";
import { diagnosticLink, practiceLink, site } from "@/lib/site";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "PM Interview Prep: AI Mock Product Manager Interviews" },
  description:
    "Prepare for product manager interviews with an AI interviewer that follows up. Product sense, metrics, root cause, strategy, estimation and behavioral rounds with a written report.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "PM Interview Prep: AI Mock Product Manager Interviews",
    description: site.tagline,
    url: "/",
  },
};

const FEATURES = [
  {
    title: "One follow-up at a time",
    body: "Ben asks one question per turn. He doesn't teach, hint or praise, and he stops long answers, like a real interviewer.",
    visual: (
      <div className="flex flex-col gap-1.5 font-mono text-[11px]">
        <span className="w-fit rounded-full border-2 border-ink bg-card px-3 py-1">Why that user?</span>
        <span className="ml-6 w-fit rounded-full bg-ink px-3 py-1 text-paper">…and why now?</span>
      </div>
    ),
  },
  {
    title: "Data held until you ask",
    body: "In metrics and root cause rounds he holds the data sheet and gives one cut at a time. The order of your questions is your answer.",
    visual: (
      <div className="flex h-14 items-end gap-2">
        {[30, 22, 76, 28].map((h, i) => (
          <span key={i} className={`w-6 rounded-t-md ${i === 2 ? "bg-accent" : "bg-ink/20"}`} style={{ height: `${h}%` }} />
        ))}
      </div>
    ),
  },
  {
    title: "A curveball, then a trade-off",
    body: "Halfway through, a constraint changes. Then you choose: ship small next month, or wait for the full launch.",
    visual: <p className="font-mono text-sm text-ink">“Legal just blocked the <span className="text-accent-deep">mood data</span>.”</p>,
  },
  {
    title: "A report with a hire band",
    body: "Five or six skills scored 1 to 10 with fixed weights, a band from No hire to Strong hire, and the lines that decided it.",
    visual: (
      <div className="flex flex-wrap gap-2 font-mono text-xs">
        <span className="rounded-md bg-sage-soft px-2 py-1">Users 8/10</span>
        <span className="rounded-md bg-butter-soft px-2 py-1">Metrics 7/10</span>
        <span className="rounded-md bg-accent-soft px-2 py-1">Lean hire</span>
      </div>
    ),
  },
];

const FAQS = [
  {
    q: "What questions are asked in a PM interview?",
    a: "Most product manager loops mix product sense or design, analytical questions (measure success, or find why a metric dropped), experimentation, strategy and pricing, estimation, technical and behavioral questions. AI companies and many big tech teams now add an AI product sense round.",
  },
  {
    q: "How do I practise PM interviews by myself?",
    a: "Pick one question type, answer out loud against a timer, and have something push back. Follow-ups are the hard part, so a sample answer alone won't prepare you. An AI interviewer that holds the data and asks one follow-up per turn is one option; a peer with a question bank is another.",
  },
  {
    q: "Is an AI mock PM interview good enough?",
    a: "It is good for repetitions, follow-up pressure and reports that quote what you actually said. It is weaker at a target company's private rubric and debrief. A sensible mix is AI rounds for volume, then one or two sessions with someone close to the company before the onsite.",
  },
  {
    q: "What makes Tough Tongue AI different from Exponent or HelloPM?",
    a: "Courses and peer platforms teach the method and find you partners. Tough Tongue AI runs the interview itself by voice, any time: one follow-up per turn, data on a live board that you have to ask for, a curveball, and a report with a hire band. You can also build your own interview from a job description in Claude, ChatGPT, Cursor or Codex through MCP. See our comparisons for a side-by-side.",
  },
  {
    q: "How much does it cost?",
    a: "The course and all lesson videos are free. Voice interviews use plan minutes: new accounts get 25 free minutes, and the Starter plan is $20 a month for 150 minutes.",
  },
];

export default function HomePage() {
  const allPosts = getAllPosts();
  const posts = [...allPosts.filter((p) => p.featured), ...allPosts.filter((p) => !p.featured)].slice(0, 3);
  const guide = allPosts.find((p) => p.slug === "how-to-prepare-for-pm-interviews");

  return (
    <MascotMotionProvider>
      <JsonLd data={faqLd(FAQS)} />
      <Hero practiceHref={practiceLink("landing", "hero")} secondaryHref={guide ? `/blog/${guide.slug}` : "/blog"} />

      <StartHere />

      <Differentiators variant="full" />

      <QuestionTypes />

      <CaseTimeline />

      <section id="interview-preview" className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-24 lg:grid-cols-[0.78fr_1.22fr] lg:gap-12">
        <Reveal>
          <h2 className="display text-4xl font-semibold sm:text-5xl">
            An interviewer at 2am, the night before your onsite.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            Practice partners cancel. Coaches cost $150 an hour. Ben, your AI PM interviewer, is ready whenever you are,
            in the browser or inside your Google Meet.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            Ask for the data you need and watch it land on the board. Get a follow-up that tests your reasoning, then a
            report that says what to say next time.
          </p>
          <div className="mt-8">
            <CtaButton href={practiceLink("landing", "preview", "6ae785cf15fb46c3b6c09287")}>Try this root cause round</CtaButton>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <InterviewPreview />
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.06}>
              <div className="flex h-full flex-col rounded-3xl border-2 border-ink/10 bg-card p-6 shadow-[var(--shadow-card)]">
                <div className="graph-paper flex h-24 items-center justify-center rounded-2xl border border-ink/10 bg-paper px-4">
                  {f.visual}
                </div>
                <h3 className="display mt-5 text-xl font-semibold">{f.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{f.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <PrepPath />

      <CompanyRooms />

      <PartnerStrip />

      <section className="mx-auto max-w-3xl px-5 py-12">
        <Reveal>
          <h2 className="display text-center text-4xl font-semibold">Questions candidates ask</h2>
        </Reveal>
        <div className="mt-10 divide-y divide-ink/10 rounded-3xl border-2 border-ink/10 bg-card">
          {FAQS.map((f) => (
            <details key={f.q} className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">
                {f.q}
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-ink/15 transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 leading-relaxed text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="final-cta" className="mx-auto max-w-6xl px-5 pt-16">
        <Reveal>
          <div className="relative overflow-hidden rounded-[36px] border-2 border-ink bg-accent px-8 py-12 text-white shadow-[8px_8px_0_0_#14213d] md:flex md:items-end md:gap-8 md:px-14 md:py-14">
            <div className="max-w-xl">
              <h2 className="display text-4xl leading-tight font-semibold sm:text-5xl">
                Find out where you stand in 20 minutes.
              </h2>
              <p className="mt-4 text-lg text-white/90">
                Run the Diagnostic tonight. The report scores five PM signals and picks your first lesson.
              </p>
              <a
                href={diagnosticLink("landing", "final-cta")}
                className="mt-8 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-paper px-6 py-3.5 font-semibold text-ink shadow-[4px_4px_0_0_#14213d] transition hover:-translate-y-0.5"
              >
                Start the free Diagnostic →
              </a>
            </div>
            <PmOwl className="mx-auto mt-8 h-64 w-44 shrink-0 md:mt-0 md:h-72 md:w-48" />
          </div>
        </Reveal>
      </section>

      {posts.length > 0 && (
        <section id="top-posts" className="mx-auto max-w-6xl px-5 pt-24">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-accent-deep uppercase">From the blog</p>
              <h2 className="display mt-3 text-4xl font-semibold sm:text-5xl">Start with these three reads.</h2>
            </div>
            <Link href="/blog" className="font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4">
              Read the blog →
            </Link>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {posts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.08}>
                <PostCard post={post} index={i} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <PeekingMascot href={practiceLink("landing", "peeking-owl")} hideFromId="final-cta" hideWhileVisibleId="interview-preview" />
    </MascotMotionProvider>
  );
}
