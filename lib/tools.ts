import type { Tool } from "./tool-types";

/**
 * Every PM interview prep tool we review. Facts were checked on CHECKED (lib/comparisons.ts)
 * against the vendor's own pages unless a source says otherwise. Ratings are our read of the
 * published features, pricing and public reviews, not hands-on scores.
 *
 * To update: re-check the pricing URL, change the figures, bump CHECKED.
 */
export const CATEGORY_LABELS = {
  ai: "AI interviewers",
  course: "Courses and video programs",
  peer: "Question banks and peer practice",
  drills: "Drills and skill builders",
  coaching: "Human coaching and books",
} as const;

export const TOOLS: Tool[] = [
  {
    slug: "tough-tongue-ai",
    name: "Tough Tongue AI",
    url: "https://www.toughtongueai.com/pm-interview/",
    pricingUrl: "https://www.toughtongueai.com/pricing/",
    type: "AI voice PM interviewer and free course",
    category: "ai",
    madeBy: "Tough Tongue AI (publisher of this site), founded by an ex-Google PM",
    mode: "AI voice interviewer in the browser or inside Google Meet, plus free video lessons",
    summary:
      "An AI voice interviewer that runs PM rounds out loud: one follow-up per turn, data on a live board that you have to ask for, a curveball and a trade-off call, then a written report with a hire band. The course around it (lessons, drills, 17 mock rounds, company-style rooms) is free; voice time uses plan minutes.",
    features: [
      "Voice AI interviewer that asks one follow-up per turn and never hints",
      "Live board: data sheets revealed one cut at a time in metrics and root cause rounds",
      "Build your own interview from a job description in Claude, ChatGPT, Cursor or Codex through the Tough Tongue MCP connector",
      "17 mock rounds of about 30 minutes, plus 48 single questions",
      "Coach lessons with a live board and six-minute drills, one per question type",
      "Google, Meta, Amazon and AI lab-style rooms, and a Full Loop with four interviewers",
      "A 20-minute Diagnostic that scores five PM signals",
      "Joins Google Meet on paid plans",
    ],
    pricing: [
      { plan: "Free", price: "$0", note: "25 minutes of voice interviews; all lessons free" },
      { plan: "Starter", price: "$20/month", note: "150 minutes, includes Google Meet" },
      { plan: "Pro", price: "$99/month", note: "900 minutes" },
    ],
    priceFrom: "Free; from $20/month",
    freeTier: "25 free minutes and every lesson video",
    formats: { productSense: true, analytical: true, behavioral: true, companyLoops: true },
    exhibits: "A live board: data sheets, notes and math, updated as you talk",
    byoCase: "Yes: a job description or any question, from Claude, ChatGPT, Cursor or Codex via MCP",
    feedback: "Weighted 1–10 rubric, a hire band and the transcript lines that decided it",
    claims: ["Built by an ex-Google PM"],
    pros: [
      "Full PM rounds out loud, any time, with real follow-up pressure",
      "The only tool we reviewed that builds an interview from your own job description in Claude or ChatGPT (MCP)",
      "Analytical rounds hold the data back, so you practise asking for the right cut",
      "Report quotes the line that moved your score, not a generic grade",
      "Course and lessons are free",
    ],
    cons: [
      "Minute-based pricing: heavy users need the Pro plan",
      "Company rooms are styled after reported rounds, not official question banks",
      "No independent user reviews yet",
    ],
    bestFor: "Running full PM rounds out loud with follow-ups and a scored report, as often as you want.",
    skipIf: "You only want to read sample answers and frameworks.",
    rubric: { realism: "Strong", feedback: "Strong", coverage: "Strong", access: "Strong", cost: "Strong" },
    sentiment: [],
    sources: [
      { label: "PM interview page and pricing FAQ", url: "https://www.toughtongueai.com/pm-interview/" },
      { label: "MCP connector", url: "https://app.toughtongueai.com/mcp/" },
    ],
    ours: true,
  },
  {
    slug: "exponent",
    name: "Exponent (now Aced)",
    url: "https://www.aced.io",
    pricingUrl: "https://www.aced.io/upgrade",
    type: "PM course, peer mocks, AI mocks and coaching",
    category: "course",
    madeBy: "Exponent Labs, LLC. Exponent now trades as Aced; tryexponent.com redirects to aced.io",
    mode: "Video lessons, live peer mocks, AI mock interviews (Expert plan), paid coaches",
    summary:
      "The best-known PM interview course. A membership covers a 53-video PM course, a 3,000+ question database, company guides and peer mocks (the former Pramp); the top Expert plan adds AI mock interviews and an AI coach. 1:1 coaching is sold separately.",
    features: [
      "PM Interview Prep course: 7 sections, 53 videos, about 25 hours",
      "3,000+ question database with company guides and interview reports",
      "Peer mock interviews: 5 a month free, unlimited on Pro",
      "AI mock interviews, AI feedback and an AI coach on the Expert plan",
      "Separate Google and Meta PM courses",
      "1:1 coaching marketplace, priced per coach",
    ],
    pricing: [
      { plan: "Basic", price: "$0", note: "Sample lessons, 5 peer mocks a month" },
      { plan: "Pro", price: "$79/month, or $12/month billed annually", note: "Course, question bank, unlimited peer mocks" },
      { plan: "Expert", price: "$99/month, or $20/month billed annually", note: "Adds AI mocks and the AI coach" },
      { plan: "Coaching", price: "Varies by coach", note: "Not listed on the pricing page" },
    ],
    priceFrom: "Free; from $12/month billed annually",
    freeTier: "Sample lessons and 5 peer mocks a month",
    formats: { productSense: true, analytical: true, behavioral: true, companyLoops: true },
    exhibits: "Not described for AI mocks; peers may share a screen",
    feedback: "Peer notes; rubric-scored AI feedback on the Expert plan; coaches",
    claims: ["3,000+ interview questions"],
    pros: [
      "Most complete PM course and question bank for the price on an annual plan",
      "Free peer mocks every month",
      "Up-to-date AI PM material",
      "Company-specific Google and Meta courses",
    ],
    cons: [
      "AI mocks only on the top tier",
      "Peer quality and no-shows are uneven, per Blind threads",
      "Some users find the course close to Exponent's free YouTube mocks",
      "Coaching prices aren't published",
    ],
    bestFor: "Self-directed candidates who want one subscription with a course, a question bank and free peers.",
    skipIf: "You need realistic follow-up mocks every day without scheduling a partner.",
    rubric: { realism: "Mixed", feedback: "Mixed", coverage: "Strong", access: "Mixed", cost: "Strong" },
    sentiment: [
      {
        text: "Trustpilot reviewers (4.2 from 9 reviews) praise the study structure and peer mocks; one complains about an auto-renewal charge.",
        url: "https://www.trustpilot.com/review/tryexponent.com",
      },
      {
        text: "Blind users call the peer pool uneven and say the course overlaps with free YouTube mocks.",
        url: "https://www.teamblind.com/post/is-exponent-worth-it-for-pm-interview-prep-6zzizrsn",
      },
    ],
    sources: [
      { label: "Pricing", url: "https://www.aced.io/upgrade" },
      { label: "PM course", url: "https://www.aced.io/courses/pm" },
      { label: "Peer practice", url: "https://www.aced.io/practice" },
      { label: "Exponent is becoming Aced", url: "https://www.aced.io/blog/exponent-is-becoming-aced" },
    ],
  },
  {
    slug: "hellopm",
    name: "HelloPM",
    url: "https://hellopm.co",
    pricingUrl: "https://hellopm.co",
    type: "Live AI product management cohort (India)",
    category: "course",
    madeBy: "HelloPM; the site says 50 cohorts over 5 years",
    mode: "Live weekend classes in IST, recordings, mentor 1:1s and mocks",
    summary:
      "A 15-week live AI Product Management Program run on weekends, aimed mostly at career switchers in India. It teaches PM and AI PM skills, then helps with the job search: resume, mocks, referrals and two years of support.",
    features: [
      "15-week live cohort: two 2-hour sessions each weekend",
      "Eight AI modules (LLMs, RAG, agents, MCP, evals) and a two-week buildathon",
      "Interview module with a question bank, plus 1:1 calls and mocks with mentors",
      "Job board, alumni referrals and weekly office hours",
      "Self-paced Fast Track (about 40 days)",
      "Two years of support after the program",
    ],
    pricing: [
      { plan: "India", price: "₹75,000", note: "Including GST; no-cost EMI up to 9 months" },
      { plan: "International", price: "$1,000", note: "Tax included" },
      { plan: "Refund", price: "Full", note: "Within 10 days of the cohort start" },
    ],
    priceFrom: "₹75,000 / $1,000",
    freeTier: "Free resources only; the program is paid",
    formats: { productSense: true, analytical: true, behavioral: true, companyLoops: false },
    feedback: "Mentors in 1:1 calls, mocks and assignments",
    pros: ["Live mentors and a cohort to learn with", "Strong AI PM curriculum", "Long support window and referrals", "EMI options in India"],
    cons: [
      "Most expensive course here per learner",
      "Fixed weekend schedule in IST",
      "One Reddit reviewer calls it repetitive for the price",
      "Not built for on-demand interview reps",
    ],
    bestFor: "India-based career switchers who want a guided cohort and job-search support.",
    skipIf: "You already know PM and just need interview reps before a date.",
    rubric: { realism: "Mixed", feedback: "Strong", coverage: "Mixed", access: "Limited", cost: "Limited" },
    sentiment: [
      {
        text: "A Reddit user calls the paid course overrated and repetitive, with free content nearly as good.",
        url: "https://www.reddit.com/r/ProductManagement_IN/comments/1ro9rs9/hello_pm_any_better_than_this",
      },
    ],
    sources: [{ label: "Program page and pricing", url: "https://hellopm.co" }],
  },
  {
    slug: "product-alliance",
    name: "Product Alliance",
    url: "https://www.productalliance.com",
    pricingUrl: "https://www.productalliance.com/courses",
    type: "Company-specific PM video courses",
    category: "course",
    madeBy: "Courses taught by the authors of Swipe to Unlock and other PM books",
    mode: "Self-paced video lessons and recorded mock interviews",
    summary:
      "A library of self-paced video courses: a general PM interview course plus flagship courses for specific companies, with annotated mock-interview videos and recent question lists. No live practice and no AI interviewer.",
    features: [
      "Hacking the PM Interview and Advanced PM Skills courses",
      "Flagship courses for Google, Meta, Apple, Amazon, Microsoft, Uber, TikTok, Anthropic and OpenAI",
      "800+ recent interview questions",
      "Annotated recorded mock interviews",
      "Lifetime access option",
      "Free 32-minute masterclass",
    ],
    pricing: [
      { plan: "Single course", price: "$529" },
      { plan: "Lifetime All Access", price: "$579", note: "Shown as a discount from $999" },
    ],
    priceFrom: "$529",
    freeTier: "A free masterclass",
    formats: { productSense: true, analytical: true, behavioral: true, companyLoops: true },
    exhibits: "In recorded sample mocks only",
    feedback: "None on your own answers; you compare with annotated sample mocks",
    pros: ["Deepest company-specific material we found", "One-time lifetime payment", "Annotated mock walkthroughs"],
    cons: ["No practice or feedback on your own answers", "High upfront cost", "Some reviewers say free YouTube mocks give similar value"],
    bestFor: "Candidates with a specific big-tech loop scheduled who want company playbooks.",
    skipIf: "You need to practise out loud and get feedback.",
    rubric: { realism: "Limited", feedback: "Limited", coverage: "Strong", access: "Strong", cost: "Limited" },
    sentiment: [
      {
        text: "Blind users found the annotated mocks helpful; one says it offers little beyond free YouTube.",
        url: "https://www.teamblind.com/post/product-alliance-reviews-Av5WJivH",
      },
    ],
    sources: [
      { label: "Courses and pricing", url: "https://www.productalliance.com/courses" },
      { label: "Home", url: "https://www.productalliance.com" },
    ],
  },
  {
    slug: "igotanoffer",
    name: "IGotAnOffer",
    url: "https://igotanoffer.com",
    pricingUrl: "https://igotanoffer.com/en/interview-coaching/role/product-manager",
    type: "PM coaching marketplace",
    category: "coaching",
    founded: "2018",
    madeBy: "Founded by Maxime Serrano and Clement Minaudier",
    mode: "1-hour video sessions with vetted PMs and PM managers",
    summary:
      "A marketplace where you buy credits and book 1-hour mock interviews or coaching with PMs from big tech. Coach profiles show ratings, rebook rates and offer rates, and the first session with a coach is refundable.",
    features: [
      "Vetted coaches from Meta, Amazon, Google, OpenAI and others",
      "Filter coaches by company",
      "Ratings, client counts and offer rates on every profile",
      "Separate technical PM and AI PM coaching",
      "Risk-free first session with a coach",
      "Free PM interview guides",
    ],
    pricing: [
      { plan: "Credit", price: "$40–$50 per credit", note: "Cheaper in bulk; credits expire after 12 months" },
      { plan: "1-hour session", price: "2–5 credits", note: "About $80–$250, set by each coach" },
    ],
    priceFrom: "About $80/hour",
    freeTier: "Free guides only",
    formats: { productSense: true, analytical: true, behavioral: true, companyLoops: true },
    feedback: "Live and written feedback from an experienced PM",
    pros: ["Real ex-big-tech interviewers", "Coach outcome data is visible", "Risk-free first session", "No subscription"],
    cons: ["Expensive at volume", "Must be scheduled", "Quality varies by coach"],
    bestFor: "Final-round polish with someone who has interviewed at your target company.",
    skipIf: "You need dozens of cheap reps.",
    rubric: { realism: "Strong", feedback: "Strong", coverage: "Strong", access: "Limited", cost: "Limited" },
    sentiment: [
      {
        text: "Trustpilot reviewers (4.4 from 14 reviews) praise the coaches; one complained about the switch to credits, later refunded.",
        url: "https://www.trustpilot.com/review/igotanoffer.com",
      },
    ],
    sources: [
      { label: "PM coach directory and pricing FAQ", url: "https://igotanoffer.com/en/interview-coaching/role/product-manager" },
      { label: "Trustpilot reviews", url: "https://www.trustpilot.com/review/igotanoffer.com" },
    ],
  },
  {
    slug: "rocketblocks",
    name: "RocketBlocks",
    url: "https://www.rocketblocks.me",
    pricingUrl: "https://www.rocketblocks.me/product-management.php",
    type: "Skill drills, AI voice cases and coaching",
    category: "drills",
    madeBy: "12 MC Ventures, LLC",
    mode: "Text drills with expert answers, AI voice cases, peers and coaches",
    summary:
      "A subscription library of short drills (product sense, strategy, root cause, estimation, technical fluency) with expert sample answers and AI feedback, plus company sprints. Its AI voice interviewer runs full cases, mostly consulting-style.",
    features: [
      "350+ tech and PM drills with expert answers",
      "Company sprints for Amazon, Google, Microsoft and Meta",
      "Free PM video miniseries with 19 mock interviews",
      "AI voice interviewer for full cases",
      "Peer partners and coaching",
    ],
    pricing: [
      { plan: "Base track", price: "$35/month" },
      { plan: "Mega", price: "$55/month", note: "Covers PM, PMM and BizOps plus behavioral" },
      { plan: "Coaching", price: "From $110/hour" },
    ],
    priceFrom: "$35/month; 7-day trial",
    freeTier: "7-day trial and a free PM video series",
    formats: { productSense: true, analytical: true, behavioral: true, companyLoops: true },
    exhibits: "Charts in drills; not described for the AI interviewer",
    feedback: "Expert answers and AI notes on drills",
    pros: ["Cheap, focused reps on component skills", "Strong metrics and estimation drills", "On-demand AI voice cases"],
    cons: ["Drills can't critique a whole answer", "PM track is secondary to consulting", "Very few public reviews"],
    bestFor: "Building metrics and estimation speed between full mocks.",
    skipIf: "You want full PM mocks with follow-ups and scored feedback.",
    rubric: { realism: "Mixed", feedback: "Mixed", coverage: "Mixed", access: "Strong", cost: "Strong" },
    sentiment: [],
    sources: [
      { label: "PM prep page", url: "https://www.rocketblocks.me/product-management.php" },
      { label: "FAQ", url: "https://www.rocketblocks.me/faq.php" },
    ],
  },
  {
    slug: "final-round-ai",
    name: "Final Round AI",
    url: "https://www.finalroundai.com",
    pricingUrl: "https://www.finalroundai.com/pricing",
    type: "AI practice interviews and a live interview copilot",
    category: "ai",
    mode: "Desktop app, AI voice practice for any role",
    summary:
      "A desktop app for any role. It runs AI practice interviews built from your job description and resume, but its main paid feature is a live copilot that suggests answers during real interviews. PM is covered through a generic Product Case scenario.",
    features: [
      "Voice practice interviews with follow-up questions",
      "Goals built from the job description and your resume",
      "Eight scenarios, including Product Case and Behavioral",
      "Debrief that flags weak moments",
      "Live interview copilot (Pro)",
    ],
    pricing: [
      { plan: "Free", price: "$0", note: "Setup and job description parsing; no practice sessions listed" },
      { plan: "Pro", price: "From $25/month", note: "Billing basis unclear; reviewers report annual upfront charges" },
    ],
    priceFrom: "From $25/month (advertised)",
    freeTier: "Setup only",
    formats: { productSense: true, analytical: false, behavioral: true, companyLoops: false },
    byoCase: "Job description and resume upload (no MCP)",
    feedback: "AI debrief of answers and weak spots",
    pros: ["On-demand voice practice", "Tailored to a job description", "Asks follow-ups"],
    cons: [
      "Not PM-specific: no metrics, root cause or company loops",
      "Trustpilot 2.8 with repeated billing and refund complaints",
      "Its main product is a live in-interview assistant, which many employers treat as cheating",
    ],
    bestFor: "Generalists who want voice reps tied to one job description.",
    skipIf: "You want PM-specific depth, or you're wary of opaque billing.",
    rubric: { realism: "Mixed", feedback: "Mixed", coverage: "Limited", access: "Strong", cost: "Mixed" },
    sentiment: [
      {
        text: "Trustpilot reviewers (2.8 from 280 reviews) repeatedly report monthly prices billed annually and refused refunds.",
        url: "https://www.trustpilot.com/review/finalroundai.com",
      },
    ],
    sources: [
      { label: "Pricing", url: "https://www.finalroundai.com/pricing" },
      { label: "AI mock interview", url: "https://www.finalroundai.com/ai-mock-interview" },
    ],
  },
  {
    slug: "product-management-exercises",
    name: "Product Management Exercises",
    url: "https://www.productmanagementexercises.com",
    pricingUrl: "https://www.productmanagementexercises.com/pricing",
    type: "PM question bank, course and peer mocks",
    category: "peer",
    madeBy: "Created by Bijan Shahrokhi, a former Head of Product",
    mode: "Text Q&A community, video course, peer mocks and coaches",
    summary:
      "A community question bank of 3,000+ PM questions with member and expert answers, plus a long video course, peer mock matching, weekly office hours and paid coaching. It now sells AI PM courses too.",
    features: [
      "3,000+ vetted PM questions with community answers",
      "150+ company-specific practice plans",
      "Peer mock interview matching",
      "Weekly office hours with an expert PM",
      "AI PM courses with certificates",
    ],
    pricing: [
      { plan: "Free", price: "$0", note: "30+ questions and 2 hours of course" },
      { plan: "Interview Prep", price: "$149/year" },
      { plan: "Interview Prep + AI-native PM", price: "$499/year" },
      { plan: "Lite", price: "$139 one-time", note: "Questions only" },
    ],
    priceFrom: "Free; $149/year",
    freeTier: "30+ questions and 2 hours of course",
    formats: { productSense: true, analytical: true, behavioral: true, companyLoops: true },
    feedback: "Community comments, peers and paid coaches",
    pros: ["Large real-question bank", "Cheap annual price", "Free peer matching"],
    cons: ["No AI interviewer", "Peer quality varies", "Main plans billed annually only"],
    bestFor: "Budget candidates who learn from many written answers and peer reps.",
    skipIf: "You want realistic solo mocks on demand.",
    rubric: { realism: "Mixed", feedback: "Mixed", coverage: "Strong", access: "Mixed", cost: "Strong" },
    sentiment: [],
    sources: [{ label: "Pricing", url: "https://www.productmanagementexercises.com/pricing" }],
  },
  {
    slug: "lewis-lin",
    name: "Lewis C. Lin (Decode and Conquer)",
    url: "https://www.lewis-lin.com",
    pricingUrl: "https://www.impactinterview.com/interview-coaching/product-manager",
    type: "PM interview books and 1:1 coaching",
    category: "coaching",
    madeBy: "Lewis C. Lin, author of Decode and Conquer; coaching through Impact Interview",
    mode: "Books and human coaches",
    summary:
      "Lewis C. Lin wrote Decode and Conquer, which introduced the CIRCLES method; the 5th edition is a rewrite for the AI era. His Impact Interview firm sells mock-interview coaching with certified coaches or with Lin himself.",
    features: [
      "Decode and Conquer, 5th edition: CIRCLES and AARM frameworks",
      "Other books on PM interviews and interview math",
      "Certified Coach package: diagnostic mock, written notes, full rehearsal",
      "One-hour sessions with Lin, including salary negotiation",
    ],
    pricing: [
      { plan: "Certified Coach", price: "$449", note: "3 hours over 2 sessions" },
      { plan: "Lewis Lin coaching", price: "$295/hour" },
      { plan: "Books", price: "Varies by retailer" },
    ],
    priceFrom: "A book; coaching from $295",
    freeTier: "Newsletter and free lessons",
    formats: { productSense: true, analytical: true, behavioral: true, companyLoops: false },
    feedback: "Live coach feedback and written notes",
    pros: ["The canonical frameworks", "Inexpensive book", "Direct access to the author"],
    cons: ["Coaching is very expensive at volume", "No on-demand practice", "Frameworks are so common that interviewers hear them recited"],
    bestFor: "Learning the frameworks first, plus one high-stakes coaching session.",
    skipIf: "You already know CIRCLES and need repetitions.",
    rubric: { realism: "Strong", feedback: "Strong", coverage: "Mixed", access: "Limited", cost: "Limited" },
    sentiment: [],
    sources: [
      { label: "Decode and Conquer, 5th edition", url: "https://www.lewis-lin.com/decode-and-conquer" },
      { label: "Impact Interview PM coaching", url: "https://www.impactinterview.com/interview-coaching/product-manager" },
    ],
  },
  {
    slug: "pramp",
    name: "Pramp (now Aced Practice)",
    url: "https://www.pramp.com",
    pricingUrl: "https://www.aced.io/upgrade",
    type: "Free peer-to-peer mock interviews",
    category: "peer",
    madeBy: "Part of Exponent Labs (Aced); new sessions run on Aced Practice since July 2024",
    mode: "Live video with another candidate; you swap roles halfway",
    summary:
      "Pairs two candidates for an hour-long video mock and has them swap interviewer and candidate. It is free with monthly credits; paid Aced members get unlimited sessions and AI grading of the transcript.",
    features: [
      "Product Management and Behavioral tracks",
      "PM sessions at fixed times (2 AM, 8 AM, 12 PM and 6 PM Pacific)",
      "Matching by availability and goals",
      "AI transcript grading for paid members (early access)",
    ],
    pricing: [
      { plan: "Free", price: "$0", note: "5 peer mocks a month" },
      { plan: "Unlimited", price: "Aced Pro, from $12/month billed annually" },
    ],
    priceFrom: "Free",
    freeTier: "5 peer mocks a month",
    formats: { productSense: true, analytical: true, behavioral: true, companyLoops: false },
    feedback: "Peer notes; AI rubric scores for paid members",
    pros: ["Free", "A real person on the other side", "Swapping roles teaches you to judge answers"],
    cons: ["Fixed time slots", "Peer quality and no-shows vary", "Your interviewer isn't an expert, so follow-ups are shallow"],
    bestFor: "Free practice in front of another person.",
    skipIf: "You need expert follow-ups or 2am reps on demand.",
    rubric: { realism: "Mixed", feedback: "Mixed", coverage: "Mixed", access: "Mixed", cost: "Strong" },
    sentiment: [],
    sources: [
      { label: "Pramp", url: "https://www.pramp.com" },
      { label: "Aced Practice", url: "https://www.aced.io/practice" },
    ],
  },
];

export function getTool(slug: string): Tool | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

/** Same category first, then the rest; never the tool itself. */
export function alternativesFor(tool: Tool, limit = 6): Tool[] {
  const others = TOOLS.filter((t) => t.slug !== tool.slug);
  return [...others.filter((t) => t.category === tool.category), ...others.filter((t) => t.category !== tool.category)].slice(0, limit);
}

/** The standard FAQ every review page answers. */
export function reviewFaq(t: Tool): { q: string; a: string }[] {
  const alts = alternativesFor(t, 3).map((a) => a.name);
  return [
    { q: `Is ${t.name} worth it?`, a: `${t.name} is worth it if you want ${t.bestFor.charAt(0).toLowerCase()}${t.bestFor.slice(1)} Skip it if ${t.skipIf.charAt(0).toLowerCase()}${t.skipIf.slice(1)}` },
    { q: `How much does ${t.name} cost?`, a: `${t.pricing.map((p) => `${p.plan}: ${p.price}${p.note ? ` (${p.note})` : ""}`).join("; ")}. Prices change, so check ${t.name}'s site before you buy.` },
    { q: `Is ${t.name} free?`, a: `Free option: ${t.freeTier}.` },
    {
      q: `Does ${t.name} run mock PM interviews with follow-ups?`,
      a:
        t.category === "ai"
          ? `Yes. ${t.name} runs AI mock interviews by voice. ${t.feedback}.`
          : t.category === "coaching"
            ? `Yes, with a human coach you book in advance. ${t.feedback}.`
            : t.category === "peer"
              ? `With other candidates or community members, not an expert interviewer. ${t.feedback}.`
              : `Not as its core product. ${t.name} is mainly for learning; pair it with an AI interviewer, peers or a coach for live reps.`,
    },
    { q: `What are the best ${t.name} alternatives?`, a: `The closest alternatives are ${alts.join(", ")}. Each is reviewed on the same rubric on this site.` },
  ];
}
