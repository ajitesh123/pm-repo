# PM Interview Prep

An independent product manager interview coaching site published by [Tough Tongue AI](https://www.toughtongueai.com), the PM sister of the MBB Case Interviews site. It has a doodle landing page with an animated owl mascot (Ben, the PM interviewer), question-type guides, worked answers, honest comparisons of PM prep tools (Exponent/Aced, HelloPM, Product Alliance, IGotAnOffer and more) and a partners section for MBA programs and schools.

Calls to action carry UTM parameters (`utm_source=pm-interview-prep`). Post calls to action open the post's specific Tough Tongue AI round (`practiceCase`) or, without one, the [PM course](https://app.toughtongueai.com/collections/6777ff4b305e81f4d9832fee); the landing page, header and footer go to <https://www.toughtongueai.com/pm-interview/>. The final call to action opens the 20-minute Diagnostic.

Built with Next.js 16 (App Router, TypeScript), Tailwind CSS v4, Motion, `next-mdx-remote` and Vercel Analytics. Pages are generated statically and revalidated hourly (ISR), so scheduled posts go live without a redeploy. Set `NEXT_PUBLIC_SITE_URL` to the production domain.

## Local development

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # checks internal links, then builds (also type-checks)
npm run check:links
```

## Question bank

`/pm-interview-questions` is a server-rendered, paginated bank built from `content/question-bank.json`. Search by question, company, topic or source. `/pm-interview-questions/lewis-lin` is the Lewis Lin collection. Each question has a readable `/pm-interview-questions/<question-wording>-q-<stable-id>` URL, canonical metadata, sitemap entry and source attribution. Original ID-only URLs and outdated wording redirect permanently to the current canonical URL. Links in search results, related questions and the JSON API use the same URL helper.

Every detail page links to Tough Tongue AI MCP setup and the `pm-scenario-builder` skill. Its copyable creation brief includes the exact question, type-specific authoring guidance, a worked solution, candidate-led follow-ups, a weighted rubric and MCP creation/verification steps. Defaults are personal, private and recording off. Copying the prompt does not create a scenario; the connected assistant creates it and returns the practice link. Existing practice-round links remain explicit when they cover the question type rather than the exact question.

Each record has `id`, `q`, `type`, optional `company`, `tags`, Tough Tongue AI `run` ID and worked `answer` path. `source: "lewis-lin"` marks imported records. `lewisLin` retains source rows, original type labels, reported companies and interview types; it also attaches to our existing questions when a source submission overlaps. The UI calls these community-reported questions, not questions authored or verified by Lewis Lin or the named companies.

To refresh the collection, use a complete authorized CSV export or a Google Sheets API JSON snapshot with a `values` array and optional `retrievedOn` (YYYY-MM-DD), then run:

```bash
npm run import:questions -- path/to/export.csv
```

Re-running replaces imported rows and rebuilds provenance without changing our questions, answer links or practice IDs. Exact normalized duplicates merge; distinct question wording stays separate. Company aliases and question families are normalized. Candidate notes, timestamps and job-title free text are not published. Four reviewed note cells that contain only misplaced question prompts are recovered via `scripts/lewis-lin-corrections.json`; each correction requires a matching source row and original question. Missing or incomplete questions are recorded in `content/lewis-lin-import-report.json`; explicit prompts entered into the wrong column are repaired and listed in that report. Empty inputs fail; a source shrinking by over 10% requires review and the explicit `--allow-smaller` flag.

`/api/questions` offers bounded JSON retrieval with `q`, `type`, `company`, `source=lewis-lin`, `tag`, `offset` and `limit` (1–100, default 50). Follow `next` for the next page. Responses retain source attribution and row URLs. `/llms.txt` documents this endpoint. The site does not invent model answers or claim semantic/vector search.

Validate with `npm run test:questions`, `npm run typecheck` and `npm run build`.

## Adding a blog post

Add a file at `content/posts/<slug>.mdx`. The file name becomes the URL (`/blog/<slug>`). Then commit and push.

```mdx
---
title: "Root Cause Interview Example: Reddit Traffic Dropped 10%"   # the H1
seoTitle: "Root Cause PM Interview Example"         # optional <title>, max 60 characters
description: "120–160 character meta description."   # the build warns outside 120–160
date: 2026-12-01            # future-dated posts stay hidden until that date (UTC), then go live automatically
updated: 2026-12-03         # optional, shown as "Updated"
author: "Ajitesh Abhishek"  # optional (this is the default): a name or slug from content/authors/
reviewedBy: "ajitesh-abhishek"   # optional: shows "Reviewed by" and adds reviewedBy JSON-LD
practiceCase: "https://app.toughtongueai.com/run/6ae785cf15fb46c3b6c09287"   # optional: run URL or 24-character run ID
pillar: analytical          # optional: pm, product-sense, analytical, strategy, estimation, behavioral, technical, companies, ai-practice
company: [google, meta]    # optional: google, meta, amazon, microsoft, apple, openai (adds `about` entities to JSON-LD)
questionType: "Root cause"  # optional, free text
tags: ["Root Cause", "Metrics"]   # each tag gets a page at /blog/tag/<tag>
keywords: ["root cause PM interview", "PM metrics interview"]
featured: false             # optional: pin to the top of /blog
draft: false                # optional: hide in production
cover: /images/cover.png    # optional: otherwise an OG image is generated
faq:                        # optional, see below
  - q: "How long should a root cause answer take?"
    a: "About 15 to 20 minutes…"
---

Your post in Markdown…
```

The build checks the frontmatter and fails with a clear message if a field is missing or wrong. It also fails if a post links to `/blog/<slug>`, `/authors/<slug>` or a hub page that does not exist, and warns about links to posts that are scheduled but not yet live. Files that start with `_` are ignored, so you can keep drafts as `_draft.mdx`. The table of contents, reading time, sitemap entry, RSS item, tag pages, OpenGraph image, canonical URL, author box and `BlogPosting` JSON-LD (with a `Person` author) are all generated automatically.

**Calls to action.** With `practiceCase` set, the inline, end-of-post and sidebar calls to action all open that ToughTongue AI case, tagged `utm_source=pm-interview-prep&utm_campaign=blog-<slug>&utm_content=<placement>`. Without it they open the PM course. Override a single block with `<PracticeCTA case="<run URL or ID>" />`, or force a generic destination with `to="collection"` or `to="practice"` (the PM interview page).

**Pillars.** `pillar` sets the breadcrumb (Home › hub › post) and lists the post on its hub page. The `pm` pillar points at the main prep guide post.

### Components you can use in posts (no imports needed)

| Component | Use |
| --- | --- |
| `<Callout type="tip\|insight\|warning\|mistake" title="…">…</Callout>` | Highlighted note |
| `<Framework title="…" caption="…" tree={{ label, note?, children: [...] }} />` | Animated issue tree |
| `<Exhibit number={1} title="…" bars={[{ label, value, highlight? }]} unit="%" question="…" insight="…" />` | Chart exhibit with a reveal of the "so what" |
| `<Exhibit title="…" columns={[...]} rows={[[...]]} />` | Table exhibit |
| `<CaseMath prompt="…" steps={[{ label, calc }]} answer="…" />` | Step-by-step math with reveal buttons |
| `<Transcript title="…"><Interviewer>…</Interviewer><Candidate>…</Candidate></Transcript>` | Interview dialogue |
| `<Compare columns={[{ title, tag?, points: [...] }]} />` | Side-by-side comparison (for example Google vs Meta vs Amazon) |
| `<Steps><Step title="…">…</Step></Steps>` | Numbered steps |
| `<KeyTakeaways items={["…", "…"]} />` | Summary box |
| `<PracticeCTA variant="inline\|banner" title="…" body="…" button="…" />` | ToughTongue AI call to action for the post's `practiceCase` (tagged with UTM `utm_campaign=blog-<slug>`) |
| `<PracticeCTA case="…" … />` | Same call to action, linked to a different case (run URL or ID) |
| `<BarChart number={1} title="…" bars={[{ label, value, highlight?, note? }]} prefix="€" unit="M" takeaway="…" />` | Vertical column chart |
| `<Waterfall number={2} title="…" steps={[{ label, value, total? }]} prefix="€" decimals={2} takeaway="…" />` | Waterfall (bridge) chart |
| `<DataTable number={3} title="…" columns={[...]} rows={[[...]]} highlight={[0]} totalRow takeaway="…" />` | Data table exhibit |
| `<Matrix number={4} title="…" xLabel="…" yLabel="…" quadrants={[...]} items={[{ label, x, y, highlight? }]} takeaway="…" />` | 2x2 matrix |
| `<PromptCard title="…" step="Paste into a new chat" prompt="…" />` | Prompt with a copy button; pass a template literal to keep line breaks |
| `<PracticeCTA to="collection" … />` | Same call to action, but links to the ToughTongue AI PM course |

Every post also ends with a ToughTongue AI banner automatically and has a call to action in the sidebar.

### Exhibit toolkit

Posts never use external images. Every chart is HTML, CSS and Motion, animates when it scrolls into view, and stays still for readers who prefer reduced motion. The four exhibit components below share the same frame: an "Exhibit N" label, a title, an optional subtitle, an optional yellow "So what" line (`takeaway`) and an optional `source`. Label invented case data as illustrative in the subtitle, and make sure every number in an exhibit also appears in the text.

**Bar chart.** One bar per category. `highlight` colours a bar in the accent colour, and `note` adds a small second line under the label.

```mdx
<BarChart
  number={1}
  title="Revenue growth by channel, last year"
  subtitle="Illustrative practice data, annual growth in %"
  unit="%"
  bars={[
    { label: "Grocery", value: 1, note: "€100M revenue" },
    { label: "Online", value: 28, highlight: true, note: "€30M" },
  ]}
  takeaway="Online grows 28% while grocery is flat."
/>
```

**Waterfall.** Steps without `total` are changes from the running sum (negative values go down). A step with `total: true` is drawn from zero and resets the sum, so use it for the starting value and the result.

```mdx
<Waterfall
  number={2}
  title="Unit economics per litre"
  prefix="€"
  decimals={2}
  steps={[
    { label: "Shelf price", value: 2.0, total: true },
    { label: "Retailer margin", value: -0.7 },
    { label: "Production", value: -0.9 },
    { label: "Contribution", value: 0.4, total: true },
  ]}
/>
```

**Data table.** Columns whose cells all look like numbers (`€40M`, `12%`, `-3.0`) are right-aligned automatically; pass `{ label, align }` to override. `highlight` takes zero-based row indexes and `totalRow` makes the last row bold.

```mdx
<DataTable
  number={3}
  title="Momentum case by channel"
  columns={["Channel", "Today", "Year 3"]}
  rows={[
    ["Online", "€30M", "€63M"],
    ["Total", "€200M", "€250M"],
  ]}
  highlight={[0]}
  totalRow
/>
```

**2x2 matrix.** `x` and `y` run from 0 to 100 (bottom-left is 0, 0). Quadrant names go in reading order: top-left, top-right, bottom-left, bottom-right. Keep points away from the corners so they don't cover the quadrant names.

```mdx
<Matrix
  number={4}
  title="Ideas: impact vs ease"
  xLabel="Ease of execution"
  yLabel="Revenue impact"
  quadrants={["Big bets", "Do first", "Avoid", "Quick wins"]}
  items={[
    { label: "Online subscription (+€15M)", x: 78, y: 60, highlight: true },
    { label: "Grocery promotions (+€3M)", x: 80, y: 22 },
  ]}
/>
```

Posts can also list FAQs in frontmatter (`q`/`a` or `question`/`answer` keys). They render as a "Frequently asked questions" section at the end of the post, appear in the table of contents and are added as `FAQPage` JSON-LD:

```yaml
faq:
  - q: "How long is a product sense round?"
    a: "Most run about 30 to 45 minutes…"
```

## Authors

Each author is a JSON file in `content/authors/<slug>.json` (name, role, shortBio, bio paragraphs, optional `image`, `sameAs` profile URLs). Each one gets a page at `/authors/<slug>` with `ProfilePage` and `Person` JSON-LD, and posts show an author box. The old byline "ToughTongue AI Team" resolves to the default author, Ajitesh Abhishek.

## Pillar hubs

Hub pages live at the site root, for example `/product-sense-interview`. A hub appears (page, header "Guides" menu, footer, sitemap, `llms.txt`) as soon as its file exists at `content/hubs/<slug>.mdx`:

```mdx
---
title: "Product Sense Interview: The 2026 Guide"
seoTitle: "Product Sense Interview Guide (2026)"   # optional, max 60 characters
description: "120–160 character meta description."
updated: 2026-12-03                           # optional, also used as the sitemap lastmod
practiceCase: "https://app.toughtongueai.com/run/6ae784f8e530882fff00f165"   # optional
---

Hub body in MDX (same components as posts). Every post with the matching `pillar` is listed below the body automatically.
```

Hub slugs: `product-sense-interview`, `pm-metrics-interview`, `product-strategy-interview`, `pm-estimation-questions`, `pm-behavioral-interview`, `technical-pm-interview`, `faang-pm-interview`, `ai-pm-mock-interview` (see `lib/hubs.ts`).

## Scheduled publishing

Every page, the sitemap, `/feed.xml` and `/llms.txt` revalidate at most once an hour, and new post URLs render on demand. A Vercel Cron (`vercel.json`) calls `/api/cron/publish` daily at 19:05 UTC (00:35 IST), which purges the cache so the day's post, the homepage cards, tag pages and the sitemap update at once. That route needs `CRON_SECRET`; if `DEPLOY_HOOK_URL` is also set, it triggers a full rebuild as well.

## Configuration

| Env var | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public URL of the site without a trailing slash, for example `https://www.mbbcaseinterviews.com`. Used for canonical URLs, `sitemap.xml`, `robots.txt`, OpenGraph and JSON-LD. If it is unset, the build falls back to Vercel's production URL, and then to `https://www.mbbcaseinterviews.com`. |
| `CRON_SECRET` | Required for the daily publish cron. Any random string of 16+ characters; Vercel sends it as `Authorization: Bearer …` on cron calls. Without it the cron returns 500 and pages still refresh hourly. |
| `DEPLOY_HOOK_URL` | Optional. A Vercel Deploy Hook URL; the daily cron also triggers a full rebuild. |
| `GOOGLE_SITE_VERIFICATION` | Optional. The `content` value of Search Console's HTML-tag verification. |
| `BING_SITE_VERIFICATION` | Optional. The `msvalidate.01` value from Bing Webmaster Tools. |

Preview and development deployments (`VERCEL_ENV` other than `production`) render `noindex, nofollow`.

Other settings, such as the site name, the call-to-action URL and the keywords, are in `lib/site.ts`.

## Deploying to Vercel

The app is at the root of this repo, so it deploys as a normal Vercel project:

1. In Vercel, go to **Add New… → Project**, then import `ajitesh123/mbb-case-interviews`.
2. Leave **Root Directory** empty and keep the **Next.js** framework preset. Keep the default build command, output directory and install command.
3. Under **Environment Variables**, add `NEXT_PUBLIC_SITE_URL` with your final domain (for example `https://www.mbb-example.com`) for Production.
4. Deploy. Then go to **Settings → Domains** and add the mbb-* domain.
5. If you change the domain later, update `NEXT_PUBLIC_SITE_URL` and redeploy, because canonical URLs and the sitemap are generated at build time.
6. Turn on **Analytics** in the project, so Vercel Analytics starts collecting data.
7. Add `CRON_SECRET` (Production) so the daily publish cron in `vercel.json` can run. Check it under **Settings → Cron Jobs**.
8. Pick www or apex as the canonical host, match it in `NEXT_PUBLIC_SITE_URL`, and set the other domain to redirect to it under **Settings → Domains**.
9. Verify the site in Google Search Console and Bing Webmaster Tools (set the verification env vars, redeploy), then submit `https://<domain>/sitemap.xml`.
