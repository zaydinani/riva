# Progress

Live checklist. Updated after every step, in the same commit as the work.
**If you are picking this project up: read "Next action" first.**

## Next action

Step 2 is done and waiting for the owner's review. Once approved, start **step 3** on a new branch `feat/component-kit` (from `main` after merging `feat/brand-i18n`):

1. Build the shared kit in `apps/web/src/components/ui` (one folder each: `Name.tsx`, `Name.module.scss`, `Name.test.tsx`, `index.ts`): Button (dark / outline / white, link or button, loading), Tag + StatusTag (available / under offer / sold / rented), Eyebrow, Heading (one italic keyword via rich text), Shoreline (full, divider, flat, broken; drawn in on load with motion), Logo, Icon (lucide-react wrapper with RTL mirroring), Input / Select / Textarea / Checkbox / Radio with label, hint and error, SegmentedControl (All / Buy / Rent / Short stay), FilterChip, Switch, Accordion, Tabs, Breadcrumbs, Skeleton, EmptyState, Price (MAD formatting), ImagePlaceholder (ratio + caption).
2. Add `lib/format` (money in MAD, dates in Africa/Casablanca, numbers per locale) with unit tests.
3. A hidden `/[locale]/kit` page (noindex) showing every component and state, checked at 360 / 768 / 1440 px in LTR and RTL, axe 0 serious.
4. Ask the owner before adding any package not already in `apps/web/package.json`.
5. Keep `npm run check`, `npm test`, `npm run e2e` green; update this file, `DECISIONS.md` and `CHANGELOG.md` in the same commit.

## Steps

- [x] **Step 1 — Repo + workspaces setup** (branch `chore/setup`, 2026-12-06)
  - npm workspaces (`apps/*`), `apps/web` Next.js 16.5 + React 19.3 + TypeScript 5.9 strict, `apps/api` placeholder README
  - ESLint (Next flat config + no `any`), Prettier, `.editorconfig`, `.gitattributes`, `.gitignore`, `.nvmrc`
  - `.env.example` + zod validation (`src/lib/env.ts`, 6 unit tests)
  - Scripts: `dev`, `build`, `start`, `check`, `check:brand`, `format`, `test`, `e2e`
  - Brand check script (`scripts/check-brand.mjs`)
  - Vitest (jsdom) and Playwright (production build on :3100) + axe smoke test
  - Planning files copied to `roadmap/` and updated to the approved design (three cities, no neighbourhoods, no arch, no land)
  - Docs: README, PROJECT, PROGRESS, DECISIONS, CHANGELOG
  - Results: `npm run check` ✅ · `npm test` 6/6 ✅ · `npm run e2e` 1/1 ✅ (axe 0 serious)
- [x] **Step 2 — Brand config, tokens, SCSS helpers, fonts, i18n** (branch `feat/brand-i18n`, 2026-12-06)
  - `src/brand.config.ts`: identity, logo line + shoreline paths, light colours (+ placeholder, overlay, danger, success), fonts, shape, contact placeholders, time zone, currency; `brandCssVariables()` and `fontClassNames()`
  - `src/styles`: `_tokens.scss` (spacing, type scale, layout, motion), `globals.scss` (reset, focus ring, selection, Arabic line height, reduced motion), abstracts (functions + mixins)
  - Fonts self-hosted with `next/font`: Newsreader (normal + italic) and Manrope preloaded (3 files); Noto Naskh Arabic + Noto Sans Arabic only on `/ar`, not preloaded
  - next-intl: `/en`, `/fr`, `/ar` (always prefixed, `/` follows the browser language, else English), `dir="rtl"` on `/ar`, typed message keys, `proxy.ts`
  - Temporary home page showing the heading style, italic keyword and shoreline (replaced by Home in step 5)
  - Results: `npm run check` ✅ · `npm test` 32/32 ✅ · `npm run e2e` 7/7 ✅ (axe 0 serious on en/fr/ar) · checked by eye at 360 and 1440 px in LTR and RTL
- [ ] **Step 3 — Shared component kit** ← next (buttons, tags, cards, inputs, segmented control, tiles, switch, accordion, shoreline, skeletons, empty state, breadcrumbs…)
- [ ] **Step 4 — Header, footer, layout** (skip link, WhatsApp button, language switch, mobile menu, cookie banner)
- [ ] **Step 5 — Pages, one at a time**, each with the full definition of done (`docs/PROJECT.md` §5)
  - [ ] Home
  - [ ] Properties (all / buy / rent / short stay, filters, grid + map)
  - [ ] Property page (sale / rent / stay)
  - [ ] Find me a home
  - [ ] List your property
  - [ ] Cities (`/cities/[slug]`)
  - [ ] About
  - [ ] Contact
  - [ ] FAQ
  - [ ] Legal pages
  - [ ] Thank you
  - [ ] 404
- [ ] Backend (`apps/api`) — after the front end

## Open questions

- GitHub: create a private repo and push at the end of each step? (Not done yet; everything is local.)
- Lighthouse: keep running it by hand, or approve `@lhci/cli` to script it?
- The design canvas still shows a Land type button and an arch in the home newsletter heading; both are **not** built (decided 2026-12-06). Update the canvas if it is used again.
- Real content still needed before going live: see `docs/PROJECT.md` §9.

## Known issues

- `npm install` prints an ESLint 9 "no longer supported" notice. ESLint 10 is not used yet because `eslint-config-next` plugins have not been confirmed on it.
