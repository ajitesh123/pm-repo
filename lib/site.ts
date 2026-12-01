function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");
  // Vercel sets this for production deployments; useful before a custom domain is attached.
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const site = {
  name: "PM Interview Prep",
  shortName: "PM Prep",
  tagline: "Practice product manager interviews with an AI interviewer that follows up.",
  description:
    "PM interview prep from an ex-Google PM: product sense, metrics, root cause, A/B tests, strategy, estimation and behavioral guides, worked answers and AI mock PM interviews with live boards and a written report.",
  url: resolveSiteUrl(),
  locale: "en_US",
  publisher: {
    name: "Tough Tongue AI",
    url: "https://www.toughtongueai.com",
    sameAs: ["https://www.linkedin.com/company/tough-tongue-ai"],
  },
  /** Landing page, header and footer calls to action. */
  practiceUrl: "https://www.toughtongueai.com/pm-interview/",
  /** Post calls to action when the post has no `practiceCase`. */
  collectionUrl: "https://app.toughtongueai.com/collections/6777ff4b305e81f4d9832fee",
  /** The 20-minute Diagnostic round that scores five PM signals. */
  diagnosticUrl: "https://app.toughtongueai.com/run/6ae78511e530882fff00f16a",
  /** Connect Claude, ChatGPT, Cursor or Codex to Tough Tongue AI. */
  mcpUrl: "https://app.toughtongueai.com/mcp/",
  runUrlBase: "https://app.toughtongueai.com/run/",
  keywords: [
    "PM interview prep",
    "product manager interview",
    "PM mock interview",
    "AI PM mock interview",
    "product sense interview",
    "PM metrics interview",
    "Google PM interview",
    "Meta PM interview",
  ],
} as const;

export function absoluteUrl(path = "/"): string {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}

const RUN_ID = /^[a-f0-9]{24}$/i;

/** True when `value` is a ToughTongue run ID or an absolute http(s) URL. */
export function isPracticeTarget(value: string): boolean {
  return RUN_ID.test(value) || /^https?:\/\//.test(value);
}

/** Accepts a ToughTongue run ID (24 hex chars) or a full URL. */
export function resolvePracticeUrl(target?: string): string | undefined {
  if (!target) return undefined;
  return RUN_ID.test(target) ? `${site.runUrlBase}${target}` : target;
}

/** `base` may be a ToughTongue run ID or a full URL; defaults to the PM interview page. */
export function practiceLink(campaign: string, content?: string, base?: string): string {
  const url = new URL(resolvePracticeUrl(base) ?? site.practiceUrl);
  url.searchParams.set("utm_source", "pm-interview-prep");
  url.searchParams.set("utm_medium", "referral");
  url.searchParams.set("utm_campaign", campaign);
  if (content) url.searchParams.set("utm_content", content);
  return url.toString();
}

export function collectionLink(campaign: string, content?: string): string {
  return practiceLink(campaign, content, site.collectionUrl);
}

export function diagnosticLink(campaign: string, content?: string): string {
  return practiceLink(campaign, content, site.diagnosticUrl);
}

export function mcpLink(campaign: string, content?: string): string {
  return practiceLink(campaign, content, site.mcpUrl);
}
