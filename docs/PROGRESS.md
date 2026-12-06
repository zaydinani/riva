# Progress

Live checklist. Updated after every step, in the same commit as the work.
**If you are picking this project up: read "Next action" first.**

## Next action

Step 3 is done and waiting for the owner's review. Once approved, start **step 4** on a new branch `feat/layout` (from `main` after merging `feat/component-kit`):

1. `components/layout`: `SkipLink`, `Header` (logo, Buy · Rent · Short stays · About · Contact, EN/FR/AR switch, "List your property", "Talk to an advisor"; light version for inner pages and transparent version over the home hero), `MobileMenu` (drawer with focus trap, Escape, scroll lock, `aria-expanded`), `LanguageSwitcher` (keeps the current path, `hreflang` on links), `Footer` (full shoreline, promise, Explore / Agency / Contact with the three offices, newsletter form, socials, legal links, language, ©), `WhatsAppButton` (floating, pre-filled message, reference on property pages later), `CookieBanner` (only essential cookies until analytics are chosen; accept / refuse, remembered), `Container`/`Section` helpers if needed.
2. Wire them into `app/[locale]/layout.tsx` (one `<main id="main">` per page), keep the kit page working.
3. Navigation links in messages (`nav`, `footer`); contact details from `brand.config.ts`.
4. Tests: unit for each component (menu open/close and focus return, language links keep the path, skip link target), e2e: keyboard path through the header, mobile menu at 360px, language switch keeps the page, axe on every locale; check 360 / 768 / 1440 in LTR and RTL.
5. Ask the owner before adding any package. Update this file, `DECISIONS.md` and `CHANGELOG.md` in the same commit.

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
- [x] **Step 3 — Shared component kit** (branch `feat/component-kit`, 2026-12-06)
  - 21 UI components (20 folders) in `components/ui` and 6 form components in `components/forms`, each with styles, tests and an index (list in `docs/PROJECT.md` §6)
  - `lib/format`: money (whole MAD), numbers, m², dates and times in Africa/Casablanca
  - Shared UI text in EN/FR/AR (statuses, prices, modes, property types, cities, ICU plurals incl. Arabic forms)
  - Hidden `/[locale]/kit` page (noindex) showing every component and state
  - Found and fixed while testing: segmented counts read "Buy9" (space added), `aria-label` on a plain loading `<div>` (axe), segmented control cut off at 360px (now wraps)
  - Results: `npm run check` ✅ · `npm test` 106/106 ✅ · `npm run e2e` 22/22 ✅ (axe 0 serious on the kit in en/fr/ar, no sideways scroll at 360/768/1440 in each) · checked by eye at 360 (ar), 768 (fr), 1440 (en)
- [ ] **Step 4 — Header, footer, layout** ← next (skip link, WhatsApp button, language switch, mobile menu, cookie banner)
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

- A stray empty folder tree `C:\c\Users\…\kit` was created by a mistyped path during step 3 (outside the project, three copies of the kit page files). Safe to delete by hand: `Remove-Item -Recurse C:\c`.

- `npm install` prints an ESLint 9 "no longer supported" notice. ESLint 10 is not used yet because `eslint-config-next` plugins have not been confirmed on it.
