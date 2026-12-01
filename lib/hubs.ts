import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import { isPracticeTarget } from "./site";

const HUBS_DIR = path.join(process.cwd(), "content", "hubs");

/**
 * Pillars from the keyword strategy. `pm` is served by the main prep guide post;
 * every other pillar is a hub page at `/<slug>` once `content/hubs/<slug>.mdx` exists.
 */
export const PILLARS = {
  pm: { label: "PM interviews", navLabel: "PM interview guide", slug: null, guidePost: "how-to-prepare-for-pm-interviews" },
  "product-sense": { label: "Product sense", navLabel: "Product sense", slug: "product-sense-interview" },
  analytical: { label: "Metrics & analytics", navLabel: "Metrics & root cause", slug: "pm-metrics-interview" },
  strategy: { label: "Strategy", navLabel: "Strategy & pricing", slug: "product-strategy-interview" },
  estimation: { label: "Estimation", navLabel: "Estimation", slug: "pm-estimation-questions" },
  behavioral: { label: "Behavioral", navLabel: "Behavioral", slug: "pm-behavioral-interview" },
  technical: { label: "Technical & AI", navLabel: "Technical & AI PM", slug: "technical-pm-interview" },
  companies: { label: "Company loops", navLabel: "Google, Meta, Amazon", slug: "faang-pm-interview" },
  "ai-practice": { label: "AI & practice", navLabel: "AI practice", slug: "ai-pm-mock-interview" },
} as const satisfies Record<string, { label: string; navLabel: string; slug: string | null; guidePost?: string }>;

export type Pillar = keyof typeof PILLARS;

export const PILLAR_KEYS = Object.keys(PILLARS) as [Pillar, ...Pillar[]];

/** Accepts the pillar key, its label ("Math & data") or its hub slug. */
export function normalizePillar(value: unknown): unknown {
  if (typeof value !== "string") return value;
  const v = value.trim().toLowerCase();
  for (const [key, p] of Object.entries(PILLARS)) {
    if (v === key || v === p.label.toLowerCase() || v === p.slug) return key;
  }
  return value;
}

const hubSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  seoTitle: z.string().max(60).optional(),
  updated: z.coerce.date().optional(),
  practiceCase: z
    .string()
    .refine(isPracticeTarget, "practiceCase must be a ToughTongue run ID or a full URL")
    .optional(),
});

export type Hub = z.infer<typeof hubSchema> & {
  pillar: Pillar;
  slug: string;
  label: string;
  navLabel: string;
  content: string;
};

let cache: Hub[] | null = null;

export function getAllHubs(): Hub[] {
  if (cache) return cache;
  const hubs: Hub[] = [];
  for (const [pillar, p] of Object.entries(PILLARS) as [Pillar, (typeof PILLARS)[Pillar]][]) {
    if (!p.slug) continue;
    const file = path.join(HUBS_DIR, `${p.slug}.mdx`);
    if (!fs.existsSync(file)) continue;
    const { data, content } = matter(fs.readFileSync(file, "utf8"));
    const parsed = hubSchema.safeParse(data);
    if (!parsed.success) {
      throw new Error(`Invalid frontmatter in content/hubs/${p.slug}.mdx:\n${z.prettifyError(parsed.error)}`);
    }
    hubs.push({
      ...parsed.data,
      pillar,
      slug: p.slug,
      label: p.label,
      navLabel: p.navLabel,
      content,
    });
  }
  cache = hubs;
  return hubs;
}

export function getHub(slug: string): Hub | undefined {
  return getAllHubs().find((h) => h.slug === slug);
}

export function getHubForPillar(pillar: Pillar | undefined): Hub | undefined {
  return pillar ? getAllHubs().find((h) => h.pillar === pillar) : undefined;
}
