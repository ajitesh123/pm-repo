/**
 * MBA programs, schools and student clubs we work with on PM recruiting. Each one gets a page at /partners/<slug>.
 *
 * Logos: we draw a monogram crest from `monogram` and `color` instead of using a
 * school logo, because school marks usually can't be licensed by a student club.
 * Once a club sends an approved logo file, drop it in /public/partners/ and set `logo`.
 */
export type Partner = {
  slug: string;
  name: string;
  shortName: string;
  monogram: string;
  /** Crest fill colour. */
  color: string;
  kind: "practice" | "mba" | "undergrad" | "school";
  region: string;
  /** One line under the name. */
  role: string;
  summary: string;
  /** What members get. */
  perks: string[];
  /** What the club gives back. */
  asks: string[];
  /** Optional approved logo at /public/partners/<file>. */
  logo?: string;
  website?: string;
  /** Short title of the extra local page, if any. */
  extra?: { title: string; points: string[] };
};

export const PRACTICE_PARTNER: Partner = {
  slug: "tough-tongue-ai",
  name: "Tough Tongue AI",
  shortName: "Tough Tongue AI",
  monogram: "TT",
  color: "#5b5bd6",
  kind: "practice",
  region: "Global",
  role: "Practice partner: the AI PM interviewer and the PM course",
  summary:
    "Tough Tongue AI runs the live practice behind every guide on this site. Each worked answer ends with the same question as a mock interview: the AI interviewer asks one follow-up at a time, holds the data until you ask, throws a curveball and writes a report with a hire band.",
  perks: [
    "25 free minutes and every lesson video, for every visitor",
    "The matching round, live, at the end of every worked answer",
    "Build your own interview from a job description through MCP",
  ],
  asks: ["Nothing. It appears in our comparisons on the same rubric as every other tool."],
  website: "https://www.toughtongueai.com",
};

const SCHOOL_PERKS = [
  "A program page with a students' practice link",
  "Mock PM rounds built around the companies your students recruit for",
  "Free or discounted AI practice for students",
];

export const CLUB_PARTNERS: Partner[] = [
  {
    slug: "kellogg-school-of-management",
    name: "Kellogg School of Management",
    shortName: "Kellogg",
    monogram: "KSM",
    color: "#4e2a84",
    kind: "mba",
    region: "Evanston, US",
    role: "MBA program",
    summary:
      "Kellogg sends a large share of its class into product management at big tech and startups. Students get PM mock rounds, company-style rooms and AI practice between peer sessions with second-years, timed to the fall recruiting calendar.",
    perks: SCHOOL_PERKS,
    asks: ["A link from the program's PM recruiting resources", "Feedback on new rounds before they publish"],
    extra: {
      title: "MBA PM recruiting: how the timeline works",
      points: [
        "Summer internship applications open early in the first year, so start mocks before winter break.",
        "First rounds are usually product sense and behavioral; analytical and strategy rounds come in the final loop.",
        "Use second-years for company context and AI rounds for volume.",
      ],
    },
  },
  {
    slug: "wharton-school",
    name: "The Wharton School",
    shortName: "Wharton",
    monogram: "WH",
    color: "#011f5b",
    kind: "mba",
    region: "Philadelphia, US",
    role: "MBA program",
    summary:
      "Wharton MBAs recruit for PM roles at big tech, fintech and AI companies. Students get the same mock rounds and AI practice, with extra strategy, pricing and estimation rounds that suit candidates coming from finance and consulting.",
    perks: SCHOOL_PERKS,
    asks: ["A link from the program's tech recruiting resources", "Feedback on new rounds before they publish"],
  },
  {
    slug: "smu-cox-school-of-business",
    name: "SMU Cox School of Business",
    shortName: "SMU Cox",
    monogram: "SMU",
    color: "#c8102e",
    kind: "school",
    region: "Dallas, US",
    role: "MBA program",
    summary:
      "SMU Cox students use AI practice to get more full mock interviews in before PM and product-adjacent interviews. Students get the PM question library, worked answers and a program practice link that fits around class schedules.",
    perks: SCHOOL_PERKS,
    asks: ["A link from the career centre's tech and product resources", "Feedback on new rounds before they publish"],
  },
  {
    slug: "mesa-school-of-business",
    name: "Mesa School of Business",
    shortName: "Mesa",
    monogram: "MESA",
    color: "#1d4ed8",
    kind: "school",
    region: "India",
    role: "Business school",
    summary:
      "Mesa School of Business students practise product thinking out loud with the AI interviewer: who the user is, what to build first, how to measure it and when to ship. The same skills PM interviews test.",
    perks: SCHOOL_PERKS,
    asks: ["A link from the school's resources page", "Feedback on new rounds before they publish"],
  },
  {
    slug: "iit-kanpur",
    name: "IIT Kanpur",
    shortName: "IIT Kanpur",
    monogram: "IITK",
    color: "#0f6e6e",
    kind: "undergrad",
    region: "Kanpur, India",
    role: "Undergraduate campus",
    summary:
      "IIT Kanpur students interview for associate PM roles in campus placements, where several companies interview within a few days. Students get AI practice plus a guide to the Indian APM placement timeline.",
    perks: SCHOOL_PERKS,
    asks: ["A link from the student placement or product club resources", "Feedback on new rounds before they publish"],
    extra: {
      title: "APM placements in India: how the timeline works",
      points: [
        "Shortlists usually come from your CV and an aptitude or product test, weeks before Day 1.",
        "Interviews run back to back, often a product sense round, a guesstimate and an HR round.",
        "Answers are shorter than in MBA loops, so drill structure and estimation until they are automatic.",
      ],
    },
  },
];

export const ALL_PARTNERS = [PRACTICE_PARTNER, ...CLUB_PARTNERS];

export function getPartner(slug: string): Partner | undefined {
  return CLUB_PARTNERS.find((p) => p.slug === slug);
}
