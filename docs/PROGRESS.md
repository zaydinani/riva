# Progress

Live checklist. Updated after every step, in the same commit as the work.
**If you are picking this project up: read "Next action" first.**

## Next action

Step 1 is done and waiting for the owner's review. Once approved, start **step 2** on a new branch `feat/brand-i18n`:

1. Create `apps/web/src/brand.config.ts` (identity, logo + shoreline SVG paths, light colour tokens from `docs/PROJECT.md` §2, fonts, radius 0, border, shadow, contact placeholders) and generate CSS custom properties from it.
2. Add `src/styles/` (tokens output, abstracts: `color()`, `space()`, `font()`, breakpoints 640/768/1024/1280, `mq()`, `reduced-motion`, `on-hover`, `touch-target`, `focus-ring`).
3. Fonts with `next/font/google` (self-hosted at build): Newsreader, Manrope; Noto Naskh Arabic + Noto Sans Arabic loaded only on `/ar`.
4. next-intl: locales `en` (default), `fr`, `ar` (RTL, `dir="rtl"`), `src/i18n/`, `messages/{en,fr,ar}.json`, `[locale]` layout replacing the temporary `src/app/layout.tsx` and `page.tsx`, proxy for locale routing.
5. Ask the owner before adding any package not already in `apps/web/package.json`.
6. Tests: brand config → CSS variables, locale routing + `dir` attribute (e2e), keep `npm run check`, `npm test`, `npm run e2e` green. Update this file, `DECISIONS.md` and `CHANGELOG.md` in the same commit.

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
- [ ] **Step 2 — Brand config, tokens, SCSS helpers, fonts, i18n** ← next
- [ ] **Step 3 — Shared component kit** (buttons, tags, cards, inputs, segmented control, tiles, switch, accordion, shoreline, skeletons, empty state, breadcrumbs…)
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
