export type Rating = "Strong" | "Mixed" | "Limited";

export type RubricKey = "realism" | "feedback" | "coverage" | "access" | "cost";

export type Tool = {
  slug: string;
  name: string;
  url: string;
  pricingUrl?: string;
  /** Short category label, e.g. "Peer practice platform". */
  type: string;
  category: "ai" | "peer" | "course" | "coaching" | "drills" | "free";
  founded?: string;
  madeBy?: string;
  /** Two or three sentences: what it is. */
  summary: string;
  features: string[];
  pricing: { plan: string; price: string; note?: string }[];
  /** Short line for tables, e.g. "From $29/month". */
  priceFrom: string;
  freeTier: string;
  /** Which parts of the PM loop it covers. */
  formats: {
    productSense: boolean;
    analytical: boolean;
    behavioral: boolean;
    companyLoops: boolean;
  };
  /** How you practise: "Live with peers", "AI voice", "Video lessons"… */
  mode: string;
  feedback: string;
  /** How data and visuals reach you during an interview, if the tool runs interviews. Falls back to a category default. */
  exhibits?: string;
  /** Whether you can bring your own question or job description (e.g. via MCP). */
  byoCase?: string;
  claims?: string[];
  pros: string[];
  cons: string[];
  bestFor: string;
  skipIf: string;
  rubric: Record<RubricKey, Rating>;
  sentiment: { text: string; url: string }[];
  sources: { label: string; url: string }[];
  ours?: boolean;
};
