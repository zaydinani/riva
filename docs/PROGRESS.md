# Progress

Live checklist. Updated after every step, in the same commit as the work.
**If you are picking this project up: read "Next action" first.**

## Next action

Step 4 is done on branch `feat/layout` and waiting for the owner's review. Once approved, merge it into `main`, push, and start **step 5 — Home** on a new branch `feat/home`:

1. Remove the temporary setup page and the `robots: noindex` in `app/[locale]/layout.tsx` (pages become indexable; Lighthouse SEO goes from a warning to an error in `lighthouserc.json`).
2. Home uses `<Header variant="overlay" />` over the video hero (the layout renders the default header today: decide how the home page swaps it, e.g. a header prop from a route group layout), and `<Shoreline variant="wide" />` as the hero's bottom edge, as in the design.
3. Add the favicon (the _r_ monogram from `roadmap/02-mini-brand.md`); `/favicon.ico` answers 404 today.
4. Build the 12 home sections in the approved order (`docs/PROJECT.md` §4), with the full definition of done (§5): check, Vitest, e2e, axe, 360/768/1440 in LTR and RTL, `npm run lighthouse` (95+, SEO 100).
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
- [x] **Step 4 — Header, footer, layout** (branch `feat/layout`, 2026-12-06)
  - `components/layout`: `SkipLink`, `Header` (default and `overlay` variants; full bar from 1280px, logo · WhatsApp · menu below), `HeaderNavLink` (`aria-current` on its page), `MobileMenu` (modal `<dialog>`: focus kept inside, Escape, page scroll locked, focus back on the button, closes on a followed link), `LanguageSwitcher` (same path in the other language, `lang` + `hreflang`, full names for screen readers), `Footer` (wide shoreline, promise, Explore / Agency / Contact with the three offices, WhatsApp, email and hours from `brand.config.ts`, ©, legal links, language), `WhatsAppButton` (floating on the end side, pre-filled message, optional listing reference), `CookieBanner` (accept / refuse, remembered in localStorage)
  - Layout: skip link → header → `<main id="main">` → footer → WhatsApp button → cookie notice on every page; link lists in `src/config/navigation.ts`; texts in `layout.*` (EN/FR/AR)
  - `Shoreline` gains the `wide` variant (the design's 1440×72 drawing) used by the footer; `brand.config.ts` gains `identity.legalName` and `contact.whatsappDisplay`
  - `@lhci/cli` added (owner approved): `npm run lighthouse`
  - GitHub: private repo https://github.com/zaydinani/riva (main + one branch per step)
  - Found and fixed while testing: language links read "ENEnglish" to screen readers (space added); the Arabic home link's name did not contain the visible "RIVA" (axe, WCAG 2.5.3); the floating WhatsApp button covered the footer's last row (room added); "WhatsApp+212" lost its space; the Arabic office lines used a Latin comma; a mangled character in the root `package.json` description
  - Results: `npm run check` ✅ · `npm test` 131/131 ✅ · `npm run e2e` 41/41 ✅ (axe 0 serious on /en /fr /ar with the menu open and with the cookie notice; keyboard order through the header; menu focus trap at 360px; language switch keeps the page; no sideways scroll at 360/768/1440 in each language) · Lighthouse mobile /en /fr /ar: performance 97–99, accessibility 100, best practices 96, SEO 60 (noindex until step 5) · checked by eye at 360 (ar, en), 768 (fr), 1280 (fr), 1440 (en)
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

- Footer: the approved design has no newsletter form and no social links, so neither is built in the footer (the newsletter is home section 11). Should the social links appear somewhere (footer, contact page)?
- Header on the home hero: the design's "Talk to an advisor" button shows a green square (an "online" sign). It is always shown; should it follow the opening hours later?
- The design canvas still shows a Land type button and an arch in the home newsletter heading; both are **not** built (decided 2026-12-06). Update the canvas if it is used again.
- Real content still needed before going live: see `docs/PROJECT.md` §9.

## Known issues

- A stray empty folder tree `C:\c\Users\…\kit` was created by a mistyped path during step 3 (outside the project, three copies of the kit page files). Safe to delete by hand: `Remove-Item -Recurse C:\c`.

- Lighthouse best practices is 96, not 100: the console shows 404s for pages that do not exist yet (the header's links are prefetched) and for `/favicon.ico`. Both go away in step 5.
- `npm audit`: 4 moderate findings in `@lhci/cli` (old `glob` through `rimraf` in `chrome-launcher`); development only, npm's only fix is downgrading to 0.3.3. Accepted.
- `npm install` prints an ESLint 9 "no longer supported" notice. ESLint 10 is not used yet because `eslint-config-next` plugins have not been confirmed on it.
