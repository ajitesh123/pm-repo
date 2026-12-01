<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Landing page and mascot

- Keep the headline “Crack your product manager interviews.” Both supporting
  sentences use the same 18px size. Keep both hero buttons in the first screen
  on phones and desktop.
- The mascot is Ben, a doodle owl PM interviewer (`components/mascot/PmOwl.tsx`)
  with round spectacles, a PM lanyard and a sticky note. The header, favicon and
  OG image use his head only.
- One gesture at a time: the right ear tuft flicks, settles, then the beak opens
  once. Keep the body, lanyard and note still. Annotations don't bob.
- Keep the SVG and CSS animation lightweight. Respect reduced motion, the shared
  pause control (`MascotMotion`) and offscreen pausing. Do not replace it with a video.
- The accent is indigo (#5b5bd6) to set the PM site apart from the orange MBB site.

## Content rules

- Facts about other tools live only in `lib/tools.ts` and `lib/comparisons.ts`,
  checked against vendor pages on `CHECKED`. Exponent now trades as Aced and
  Pramp runs on Aced Practice; keep the "exponent" slugs for search.
- Company rooms and examples are "styled after rounds candidates report"; never
  claim affiliation with Google, Meta, Amazon or any AI lab.
