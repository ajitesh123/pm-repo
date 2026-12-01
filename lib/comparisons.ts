/**
 * Head-to-head comparisons at /compare/<slug>. Tool facts live in lib/tools.ts and are
 * pulled into every page, so a price changed there updates every comparison.
 *
 * Every comparison has the same parts: short answer, "choose X if", at a glance,
 * 2–3 written sections, features, pricing, pros and cons, rubric, how to choose,
 * alternatives, FAQ and sources. Only the written parts live here.
 */
import type { RubricKey } from "./tool-types";

/** Date vendor facts were last checked (YYYY-MM-DD). */
export const CHECKED = "2026-12-01";

export function checkedLabel(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

export const RUBRIC: { key: RubricKey; label: string; body: string }[] = [
  { key: "realism", label: "Interview realism", body: "Does it feel like a PM interviewer: follow-ups, held-back data, a curveball?" },
  { key: "feedback", label: "Feedback quality", body: "Specific notes on your own answer you can act on, not a generic score or a sample answer." },
  { key: "coverage", label: "Coverage", body: "Product sense, metrics, root cause, A/B tests, strategy, estimation, technical, behavioral and company loops." },
  { key: "access", label: "On-demand access", body: "Can you practise at 2am the night before your onsite, without booking anyone?" },
  { key: "cost", label: "Cost to reach 30 mocks", body: "What it costs to do the 20–40 full mock interviews most offer-holders do." },
];

export type Comparison = {
  slug: string;
  title: string;
  shortTitle?: string;
  seoTitle?: string;
  description: string;
  checked: string;
  eyebrow: string;
  /** Tool slugs from lib/tools.ts, in column order. */
  tools: string[];
  verdict: string;
  choose: { tool: string; when: string }[];
  sections: { id: string; heading: string; body: string[] }[];
  howToChoose: string[];
  faq: { q: string; a: string }[];
};

export const COMPARISONS: Comparison[] = [
  {
    slug: "tough-tongue-ai-vs-exponent",
    title: "Tough Tongue AI vs Exponent (Aced): Which Is Better for PM Interview Prep?",
    shortTitle: "Tough Tongue AI vs Exponent",
    seoTitle: "Tough Tongue AI vs Exponent (Aced) for PM Interviews",
    description:
      "Tough Tongue AI vs Exponent, now Aced, for product manager interview prep: course vs AI interviewer, pricing, feedback and how to use them together.",
    checked: CHECKED,
    eyebrow: "Head to head",
    tools: ["tough-tongue-ai", "exponent"],
    verdict:
      "Exponent (now Aced) is the stronger library: a 53-video PM course, 3,000+ questions and free peer mocks. Tough Tongue AI is the stronger interviewer: one follow-up per turn, data you have to ask for, a curveball and a report with a hire band, any time you want it. Many candidates learn on one and rehearse on the other.",
    choose: [
      { tool: "exponent", when: "if you're new to PM interviews and want a long course, a big question bank and peers." },
      { tool: "tough-tongue-ai", when: "if you know the frameworks and need realistic follow-up pressure and a scored report tonight." },
    ],
    sections: [
      {
        id: "the-difference",
        heading: "The real difference: a library vs an interviewer",
        body: [
          "Exponent rebranded as Aced (tryexponent.com now redirects to aced.io). Its core is still the course: seven sections and about 25 hours of video, a question database of 3,000+ with company guides, and peer mocks run on what used to be Pramp. The top Expert plan adds AI mock interviews and an AI coach.",
          "Tough Tongue AI is built the other way round. The lessons are free; the product is the interview. Ben, the voice interviewer, asks one question per turn, doesn't hint or praise, stops long answers, and in metrics and root cause rounds keeps the data sheet until you ask for a specific cut. Halfway through a constraint changes, and you have to make a trade-off call.",
        ],
      },
      {
        id: "only-one-does",
        heading: "What only Tough Tongue AI does",
        body: [
          "Tough Tongue AI is ours, so weigh this accordingly, but it is checkable. You can connect it to Claude, ChatGPT, Cursor or Codex through MCP, drop in the job description for the role you're interviewing for, and get a voice interview with its own follow-ups, curveball and weighted rubric. We didn't find a way to build your own interview on Aced.",
          "The report scores five or six skills from 1 to 10 with fixed weights, places you in a band from No hire to Strong hire, and quotes the transcript line that decided it.",
        ],
      },
      {
        id: "cost",
        heading: "What each costs to reach 30 mock interviews",
        body: [
          "On Aced, Pro is $79 a month or $12 a month billed annually, with unlimited peer mocks; Expert, with AI mocks, is $99 a month or $20 a month billed annually. If you have reliable partners, the annual Pro plan is the cheapest way to 30 peer mocks.",
          "Tough Tongue AI charges by minutes: 25 free, then $20 a month for 150 minutes or $99 for 900. Thirty 30-minute rounds is 900 minutes, one month of Pro, with no partner to schedule.",
        ],
      },
    ],
    howToChoose: [
      "Never done a PM interview? Spend a week or two on a course, Aced's or Tough Tongue AI's free lessons.",
      "Then run the Diagnostic to find the question type that costs you the most points.",
      "Put that type into full rounds with follow-ups, AI or peers, and redo the lowest-scoring ones.",
      "Book a human coach who has interviewed at your target company for the last week.",
    ],
    faq: [
      { q: "Is Exponent the same as Aced?", a: "Yes. Exponent is becoming Aced; tryexponent.com redirects to aced.io and the footer still names Exponent Labs, LLC. Pramp's peer mocks also run on Aced Practice now." },
      { q: "Does Exponent have an AI mock interviewer?", a: "Yes, on the Expert plan ($99 a month, or $20 a month billed annually). Its site doesn't say whether the AI shows data or visuals during the interview." },
      { q: "Which is cheaper for PM interview prep?", a: "For a long prep with peers, Aced Pro on an annual plan. For on-demand mocks with an interviewer, Tough Tongue AI: 25 free minutes, then from $20 a month." },
      { q: "Can I use both?", a: "Yes. A common pattern is Aced's course and question bank for learning, and Tough Tongue AI rounds for follow-up pressure and a scored report between peer sessions." },
    ],
  },
  {
    slug: "tough-tongue-ai-vs-hellopm",
    title: "Tough Tongue AI vs HelloPM: Cohort Course or On-Demand Interview Practice?",
    shortTitle: "Tough Tongue AI vs HelloPM",
    seoTitle: "Tough Tongue AI vs HelloPM (2026): PM Interview Prep",
    description:
      "Tough Tongue AI vs HelloPM for product manager interviews in India and beyond: a live 15-week cohort against an AI interviewer, compared on cost, format and feedback.",
    checked: CHECKED,
    eyebrow: "Head to head",
    tools: ["tough-tongue-ai", "hellopm"],
    verdict:
      "HelloPM is a career-switch program: 15 weeks of live weekend classes, mentors and job-search help for ₹75,000. Tough Tongue AI is interview practice: full PM rounds by voice whenever you want, with a scored report. If you need to become a PM, the cohort helps; if you have interviews coming, you need reps.",
    choose: [
      { tool: "hellopm", when: "if you're switching into PM, want a cohort and mentors, and have 15 weeks." },
      { tool: "tough-tongue-ai", when: "if you have interviews in the next few weeks and need many realistic rounds." },
    ],
    sections: [
      {
        id: "format",
        heading: "A program vs a practice room",
        body: [
          "HelloPM's AI Product Management Program runs two 2-hour sessions every weekend for 15 weeks, in IST, with eight AI modules, a buildathon, an interview module, mentor 1:1s and mocks, referrals and two years of support. It is priced at ₹75,000 in India or $1,000 internationally, with a full refund within 10 days of the start.",
          "Tough Tongue AI has no schedule. You pick a question type or a company-style room and the interviewer starts in the browser, or joins your Google Meet. Each round takes about 30 minutes and ends with a written report.",
        ],
      },
      {
        id: "practice-volume",
        heading: "Mock volume and feedback",
        body: [
          "Mentor mocks are valuable, but they are booked around two people's calendars. Most offer-holders run 20 to 40 full mocks; doing that with mentors alone is hard inside a cohort.",
          "Tough Tongue AI reports quote what you said and where it cost you, so you can redo the same round the same night. Pairing a cohort with AI rounds between mentor sessions is a sensible mix.",
        ],
      },
    ],
    howToChoose: [
      "Switching careers with no PM experience: a cohort or course first.",
      "Interviews already scheduled: put your time into full rounds out loud.",
      "Either way, finish with one or two mocks with someone who has interviewed at your target company.",
    ],
    faq: [
      { q: "How much does HelloPM cost?", a: "₹75,000 including GST in India, with no-cost EMI up to 9 months, or $1,000 internationally. Refund within 10 days of the cohort start." },
      { q: "Does HelloPM have an AI interviewer?", a: "Not that we found. HelloPM teaches AI as a subject; its mocks are with mentors." },
      { q: "Is Tough Tongue AI useful for Indian PM interviews?", a: "Yes. The question types (product sense, metrics, root cause, estimation, behavioral) are the same, and you can build an interview from any job description through MCP." },
    ],
  },
  {
    slug: "exponent-vs-hellopm",
    title: "Exponent (Aced) vs HelloPM: Which PM Course Should You Pick?",
    shortTitle: "Exponent vs HelloPM",
    seoTitle: "Exponent (Aced) vs HelloPM (2026): PM Course Compared",
    description:
      "Exponent, now Aced, vs HelloPM: a self-paced PM interview course against a live AI PM cohort, compared on price, format, coverage and who each suits.",
    checked: CHECKED,
    eyebrow: "Head to head",
    tools: ["exponent", "hellopm"],
    verdict:
      "Aced is a self-paced interview prep subscription from $12 a month billed annually. HelloPM is a 15-week live program for ₹75,000 that teaches the job as well as the interview. Pick Aced if you can study alone; HelloPM if you need structure, mentors and placement help.",
    choose: [
      { tool: "exponent", when: "if you're disciplined, on a budget and mainly need interview prep." },
      { tool: "hellopm", when: "if you're switching careers in India and want live classes and mentors." },
    ],
    sections: [
      {
        id: "cost",
        heading: "A large price gap",
        body: [
          "A year of Aced Pro billed annually costs well under a tenth of HelloPM's fee. HelloPM's price includes mentors, mocks, a buildathon and two years of support; Aced's includes a course, a question bank and peer mocks.",
        ],
      },
      {
        id: "gaps",
        heading: "What both leave to you",
        body: [
          "Neither gives you an interviewer on demand unless you pay for Aced's Expert tier. Most candidates add an AI interviewer or peers for volume between lessons.",
        ],
      },
    ],
    howToChoose: [
      "Interviews within a month: Aced or free lessons, then full rounds.",
      "Six months out and switching careers: a cohort can help.",
    ],
    faq: [
      { q: "Is HelloPM worth it?", a: "It can be for career switchers who want a guided cohort and job-search support. One Reddit reviewer found it repetitive for the price, so use the 10-day refund window to judge." },
      { q: "Is Exponent free?", a: "Aced's Basic tier is free with sample lessons and 5 peer mocks a month. The full course is on Pro." },
    ],
  },
  {
    slug: "exponent-vs-product-alliance",
    title: "Exponent (Aced) vs Product Alliance: Subscription or Company Playbooks?",
    shortTitle: "Exponent vs Product Alliance",
    seoTitle: "Exponent (Aced) vs Product Alliance (2026)",
    description:
      "Exponent, now Aced, vs Product Alliance for PM interviews: pricing, company-specific courses, practice and feedback compared.",
    checked: CHECKED,
    eyebrow: "Head to head",
    tools: ["exponent", "product-alliance"],
    verdict:
      "Product Alliance has the deepest company-specific playbooks (Google, Meta, Amazon, OpenAI, Anthropic and more) for a one-time fee. Aced is cheaper, broader and includes peer mocks. Neither gives you a demanding interviewer on demand at its base price.",
    choose: [
      { tool: "product-alliance", when: "if you have a specific big-tech loop scheduled and want its playbook." },
      { tool: "exponent", when: "if you want a broad course plus peer practice on a budget." },
    ],
    sections: [
      {
        id: "content",
        heading: "Company depth vs breadth",
        body: [
          "Product Alliance sells flagship courses for Google, Meta, Apple, Amazon, Microsoft, Uber, TikTok, Anthropic and OpenAI, with 800+ recent questions and annotated recorded mocks. A single course is $529; lifetime access to all of them is $579.",
          "Aced covers the same question types with a 53-video course, 3,000+ questions and Google and Meta courses, from $12 a month billed annually.",
        ],
      },
      {
        id: "practice",
        heading: "Practice is the gap",
        body: [
          "Product Alliance has no live practice: you compare yourself with sample mocks. Aced has peers, and AI mocks on its Expert plan. Either way, plan for full rounds out loud with feedback.",
        ],
      },
    ],
    howToChoose: [
      "Pick the content source that matches your loop, then spend most of your time practising.",
      "Use company-style rooms or a coach from that company in the final week.",
    ],
    faq: [
      { q: "Is Product Alliance worth $579?", a: "For candidates with a specific loop and money to spend, reviewers find the company deep dives useful. Some say free YouTube mocks give similar value." },
      { q: "Does Product Alliance include mock interviews?", a: "Recorded sample mocks, yes. Practice on your own answers, no." },
    ],
  },
  {
    slug: "exponent-vs-igotanoffer",
    title: "Exponent (Aced) vs IGotAnOffer: Course or Coaches?",
    shortTitle: "Exponent vs IGotAnOffer",
    seoTitle: "Exponent (Aced) vs IGotAnOffer for PM Interviews",
    description:
      "Exponent, now Aced, vs IGotAnOffer for PM interviews: a course and peer platform against a marketplace of ex-big-tech PM coaches, compared on cost and feedback.",
    checked: CHECKED,
    eyebrow: "Head to head",
    tools: ["exponent", "igotanoffer"],
    verdict:
      "Aced is where you learn and get cheap volume; IGotAnOffer is where you buy an hour with someone who has interviewed at your target company. Use the first early and the second late.",
    choose: [
      { tool: "exponent", when: "if you're early in prep and need a course and lots of practice." },
      { tool: "igotanoffer", when: "if your onsite is close and you want expert feedback from an ex-interviewer." },
    ],
    sections: [
      {
        id: "cost",
        heading: "What 30 mocks would cost",
        body: [
          "IGotAnOffer sessions cost 2 to 5 credits at $40 to $50 each, roughly $80 to $250 an hour. Thirty sessions would be thousands of dollars. Aced's peer mocks are unlimited on Pro.",
        ],
      },
      {
        id: "quality",
        heading: "Feedback quality",
        body: [
          "A coach who has sat on a Meta or Google panel can tell you how your answer would land in the debrief. Peers can't. That is worth paying for once or twice, not thirty times.",
        ],
      },
    ],
    howToChoose: [
      "Get to 15–20 full mocks with peers or an AI interviewer first.",
      "Then book one or two coach sessions with someone from your target company.",
    ],
    faq: [
      { q: "How much does IGotAnOffer cost for PM coaching?", a: "Credits cost $40 to $50 each, cheaper in bulk, and each coach charges 2 to 5 credits for a 1-hour session. The first session with a coach is refundable." },
      { q: "Does Exponent have coaches?", a: "Yes, Aced has a coaching marketplace, but prices aren't published on its pricing page." },
    ],
  },
  {
    slug: "tough-tongue-ai-vs-final-round-ai",
    title: "Tough Tongue AI vs Final Round AI: Which AI Is Better for PM Mock Interviews?",
    shortTitle: "Tough Tongue AI vs Final Round AI",
    seoTitle: "Tough Tongue AI vs Final Round AI for PM Interviews",
    description:
      "Two AI interviewers compared for product manager interviews: PM depth, data during the interview, feedback, pricing and billing.",
    checked: CHECKED,
    eyebrow: "Head to head",
    tools: ["tough-tongue-ai", "final-round-ai"],
    verdict:
      "Final Round AI is a general interview app whose main product is a live copilot for real interviews; PM is a generic Product Case scenario. Tough Tongue AI is built for PM rounds: metrics and root cause data you have to ask for, curveballs, company-style rooms and a hire-band report.",
    choose: [
      { tool: "tough-tongue-ai", when: "if you're preparing for PM interviews specifically." },
      { tool: "final-round-ai", when: "if you want generic voice reps across several roles from one job description." },
    ],
    sections: [
      {
        id: "pm-depth",
        heading: "PM depth",
        body: [
          "Final Round AI offers eight practice scenarios, including Product Case and Behavioral, built from your job description and resume. We found no metrics, root cause, A/B test or company-loop rounds.",
          "Tough Tongue AI has 17 PM rounds, 48 single questions, Google, Meta, Amazon and AI lab-style rooms, and a Full Loop with four interviewers.",
        ],
      },
      {
        id: "billing",
        heading: "Pricing and billing",
        body: [
          "Final Round AI advertises Pro from $25 a month; Trustpilot reviewers (2.8 from 280 reviews) repeatedly report being billed a year upfront and refused refunds. Tough Tongue AI is $20 a month for 150 minutes or $99 for 900, after 25 free minutes.",
        ],
      },
    ],
    howToChoose: [
      "Try both free tiers with the same question and compare the follow-ups, not the voice.",
      "Avoid any tool whose main use is answering for you in a live interview; employers increasingly screen for it.",
    ],
    faq: [
      { q: "Is Final Round AI good for PM interviews?", a: "It gives generic voice practice from a job description. It doesn't run PM-specific analytical rounds or company loops." },
      { q: "Is using an interview copilot allowed?", a: "Most employers treat live AI assistance during an interview as cheating. Practise with AI; answer on your own." },
    ],
  },
];

export function getComparison(slug: string): Comparison | undefined {
  return COMPARISONS.find((c) => c.slug === slug);
}

export function comparisonsFor(toolSlug: string): Comparison[] {
  return COMPARISONS.filter((c) => c.tools.includes(toolSlug));
}
