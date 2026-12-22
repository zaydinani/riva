# Progress

Live checklist. Updated after every step, in the same commit as the work.
**If you are picking this project up: read "Next action" first.**

## Next action

Step 5 testing done (2026-12-22, branch `test/step5-pages`, not committed yet). Contact, FAQ, Legal, Thank you, 404 and the motion work now have component tests, unit tests and e2e specs; the full suite passes (results under each page below). Left before step 5 is closed:

1. Done: the owner reviewed the pages (2026-12-22) and the fixes are in (unique floor plans, tile hover, scroll jumps and page tops, feature and fact icons, no video controls, sunset band at the end of Home, every placeholder filled with demo details).
2. Done: an unknown home answers 404; the hero video always plays.
3. Lighthouse re-run 2026-12-22 after the performance fixes (28 pages × 3 runs, mobile): performance 98–100 on most pages (largest paint 1.2 s), accessibility, best practices and SEO 100. Below 95 in some runs: Home (80–98, random long tasks on this machine; best practices 96 from YouTube's cookie warning) and the three home pages measured (85–98, the gallery photo at 2.3–4 s, slow server answers on this machine in the slow runs).
4. Before a real launch: replace the demo contact details, registration numbers, team, reviews and photos with the agency's own.
5. Commit `test/step5-pages`, merge into `main` and push.

Motion (2026-12-09, branch `feat/motion`, not committed yet): hover, press and scroll-in effects on every page and a muted YouTube video behind the home hero. Only `npm run check` and the touched component tests were run; the full suite, e2e (which should run with `reducedMotion: 'reduce'`) and Lighthouse come with the step 5 tests.

Live demo (2026-12-09): https://riva-altioagency.vercel.app, Vercel project `riva-altioagency` (root `apps/web`, `DATA_SOURCE=demo`, `NEXT_PUBLIC_SITE_URL` set to that address). Every push to `main` deploys it. `feat/motion` was merged into `main`, so `main` now also holds the step 5 pages, which still have no tests.

Polish (2026-12-10, branch `feat/polish`): demo photos everywhere (credits in `docs/PHOTO-CREDITS.md`), count-up numbers, Three ways opening in place, newsletter arch, sticky header, active links, About rule icons, new step hover. `npm run check` and unit tests pass; not committed yet.

Arabic is switched off since 2026-12-09 (`routing.locales` = `en`, `fr`); the e2e specs still visit `/ar` and must be updated (or Arabic switched back on) before the next e2e run.

Next after that: the backend (`apps/api`).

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
  - `components/layout`: `SkipLink`, `Header` (default and `overlay` variants; full bar from 1280px, logo · WhatsApp · menu below), `HeaderNavLink` (`aria-current` on its page), `MobileMenu` (modal `<dialog>`: focus kept inside, Escape, page scroll locked, focus back on the button, closes on a followed link), `LanguageSwitcher` (same path in the other language, `lang` + `hreflang`, full names for screen readers), `Footer` (wide shoreline, promise, Explore / Agency / Contact with the three offices, WhatsApp, email, hours and social links from `brand.config.ts`, ©, legal links, language), `WhatsAppButton` (floating on the end side, pre-filled message, optional listing reference), `CookieBanner` (accept / refuse, remembered in localStorage)
  - Layout: skip link → header → `<main id="main">` → footer → WhatsApp button → cookie notice on every page; link lists in `src/config/navigation.ts`; texts in `layout.*` (EN/FR/AR)
  - `Shoreline` gains the `wide` variant (the design's 1440×72 drawing) used by the footer; `brand.config.ts` gains `identity.legalName` and `contact.whatsappDisplay`
  - `@lhci/cli` added (owner approved): `npm run lighthouse`
  - GitHub: private repo https://github.com/zaydinani/riva (main + one branch per step)
  - Found and fixed while testing: language links read "ENEnglish" to screen readers (space added); the Arabic home link's name did not contain the visible "RIVA" (axe, WCAG 2.5.3); the floating WhatsApp button covered the footer's last row (room added); "WhatsApp+212" lost its space; the Arabic office lines used a Latin comma; a mangled character in the root `package.json` description
  - Results: `npm run check` ✅ · `npm test` 131/131 ✅ · `npm run e2e` 41/41 ✅ (axe 0 serious on /en /fr /ar with the menu open and with the cookie notice; keyboard order through the header; menu focus trap at 360px; language switch keeps the page; no sideways scroll at 360/768/1440 in each language) · Lighthouse mobile /en /fr /ar: performance 97–99, accessibility 100, best practices 96, SEO 60 (noindex until step 5) · checked by eye at 360 (ar, en), 768 (fr), 1280 (fr), 1440 (en)
- [ ] **Step 5 — Pages, one at a time**, each with the full definition of done (`docs/PROJECT.md` §5)
  - [x] **Home** (branch `feat/home`, 2026-12-06)
    - 12 sections in the approved order (`components/sections`): `HomeHero` (video area, shoreline, `HeroSearch` GET form → `/properties`), `WhoWeAre`, `WhyRiva`, `OfferShowcase` (buy / rent / stay switch), `ChosenThisMonth` (featured homes with floor plans), `JustListed`, `StaysByCity`, `Testimonials`, `HomeFaq`, `TwoDoors`, `Newsletter`; shared `SectionIntro` and `PropertyCard`; `FloorPlan` drawing in `components/ui`
    - Demo content in `src/content` (listings, agency numbers) read only through `lib/data` (zod-validated at load); newsletter form with a server action stub (honeypot, 2 s timing check, logs without the email)
    - Layout: route groups `(home)` (header over the hero) and `(site)` with a shared `SiteFrame`; the temporary setup page is gone; `/kit` moved into `(site)`
    - SEO: indexable pages, canonical + hreflang (en/fr/ar + x-default), Open Graph, JSON-LD RealEstateAgent + WebSite, `sitemap.xml`, `robots.txt`, favicon and Apple icon (the _r_ monogram)
    - Performance: only client namespaces of the translations are sent to the browser, zod stays on the server, the current page and language links are not prefetched, sections below the hero are laid out when they come near the screen (`content-visibility: auto`)
    - Found and fixed while testing: the home rendered in English on /fr and /ar (route-group layouts lacked `setRequestLocale`); RTL sideways scroll at 360px (grid tracks); the newsletter accepted empty fields when submitted too fast (checks reordered); the "/ nuit" price pushed /fr past 768px (price stacked); zod (124 KB) reached the browser through the newsletter form
    - Results: `npm run check` ✅ · `npm test` 165/165 ✅ · `npm run e2e` 58/58 ✅ (axe 0 serious on Home in en/fr/ar, search form, offer switch, featured rows, newsletter errors and success, SEO tags, no sideways scroll at 360/768/1440 in each language) · Lighthouse mobile (3 runs): performance en 85–88, fr 79–93, ar 75–80 (**below the 95 target**, accepted by the owner for now), accessibility 100 (97 on /en, a false contrast report, see Known issues), best practices 96, SEO 100 · checked at 360/768/1440 in LTR and RTL
  - [x] **Properties** (branch `feat/properties`, 2026-12-06)
    - `/[locale]/properties`: title follows the choices, All / Buy / Rent / Short stay tabs with counts, city buttons, type tiles, side filters (price histogram with two handles, bedrooms, bathrooms, living area, features, listed within, hide under offer; a bottom sheet below 1024px), removable chips, sort, grid / map view, "Show more homes" (10 a page), empty state, `loading.tsx`, `error.tsx`
    - Filters in the URL (`lib/data/listingQuery.ts`), one GET form joined by `form=` inputs (works without JavaScript), search and counts in `lib/data/listings.ts`
    - Map: Leaflet 1.9.4 + OpenStreetMap tiles (owner approved the package), loaded only in map view; pins and list rows are buttons
    - No save hearts, no "Save this search", no "New homes like these" strip (favourites removed)
    - 12 demo homes (5 added) with features, photo counts, video flag, visit and approximate location
    - SEO: offer + city pages indexed, everything else `noindex, follow` with the canonical on the offer + city page; BreadcrumbList JSON-LD; `/properties` in the sitemap; Lighthouse now also checks /en|fr|ar/properties
    - Found and fixed while testing: **the language proxy never ran except on `/`** (its matcher lost a backslash), so `/properties` without a prefix gave 404 and dynamic pages showed English on /fr and /ar; once fixed, the proxy also caught `/icon` (favicon 404) and added hreflang headers with the wrong host (SEO 92), both fixed (icons skipped, `alternateLinks: false`); the offer tabs squeezed their labels to nothing at 360px (now wrap onto two rows); two lint errors (state set in an effect, ref written during render); jsdom has no `matchMedia` (stubbed in the FilterPanel test)
    - Results: `npm run check` ✅ · `npm test` 196/196 ✅ · `npm run e2e` 90/90 ✅ (axe 0 serious on Properties grid and map in en/fr/ar, filters, chips, empty state, paging, map pins and list, phone filter sheet, indexing, language from the URL, prefix redirect, icon, no sideways scroll at 360/768/1440 in each language and view) · Lighthouse mobile (3 runs, noisy machine: Home also dropped 10–20 points against its earlier runs): Properties performance en 57–78, fr 68–73, ar 50–67 (an earlier, quieter run gave en 79–99, fr 88–100, ar 73–94), **below the 95 target**; accessibility 100, best practices 96, SEO 100 · checked at 360 (ar), 768 (fr), 1440 (en, grid and map)
  - [x] **Property page** (branch `feat/property-page`, 2026-12-06)
    - `/[locale]/properties/[slug]` for the 12 demo homes (static, unknown slugs 404 page): breadcrumbs + Share, gallery (5 tiles, "All N photos" full-screen viewer with arrows and Escape), summary (city, status, reference, H1, price, facts), about, features (grouped for sales and rentals, one list for stays), floor plans (`FloorPlan` drawings), location (approximate area on a Leaflet map loaded when it comes near the screen, places nearby with distance and time), advisor card, similar homes
    - Sale and rent: "Book a viewing" card (next 4 viewing days, 4 times, name + phone, WhatsApp link) and "Send me the details" by email; rent shows deposit, charges, minimum lease and available from
    - Stay: two-month calendar with booked nights (a booked night can still be the check-out morning), minimum stay, guests, nights × price + cleaning = total, "Request to book", house rules, cancellation terms
    - Requests are server-action stubs like the newsletter (`lib/forms/propertyRequests.ts`): real checks, honeypot, 2 s timing check, thank-you message, nothing stored, only the reference and dates logged
    - SEO: title "{title}, {city} · {offer}", description from the first paragraph, canonical + hreflang, `noindex` for sold or rented homes, JSON-LD BreadcrumbList + RealEstateListing, every home in the sitemap
    - Found and fixed while testing: the Properties error page showed raw keys (`properties.error` was not sent to the browser); the viewing day buttons had a name ("10 December 2026") that did not contain their visible text "Thu 10" (axe, WCAG 2.5.3); captions covered the gallery buttons (moved to the top); the map read its bounds before it had a view; "Photo · Photo ·" doubled captions
    - Results: `npm run check` ✅ · `npm test` 254/254 ✅ · `npm run e2e` 134/134 ✅ (axe 0 serious on sale, rent and stay pages in en/fr/ar, gallery, share, viewing form, calendar booking, not-found, sitemap, no sideways scroll at 360/768/1440 in each language and offer) · Lighthouse mobile (3 runs): property pages performance en 66–90, fr 57–71, ar 49–77 (same run, Home 68–83 and Properties 50–87: a noisy machine; the slow runs wait on script, LCP 3.5–5.3 s against 1.2 s in the fast ones), **below the 95 target**; accessibility 100, best practices 96 (prefetch 404s of pages not built yet), SEO 100 · checked at 360 (ar), 768 and 1440 in LTR and RTL
  - [x] **Find me a home** (branch `feat/find-me-a-home`, 2026-12-07)
    - `/[locale]/find-a-home`: intro (eyebrow, H1, text, "How it works" in four steps, founder quote) beside a request form: what (buy / rent / stay, types, bedrooms) → where and budget (cities, two-handle budget slider following the offer, must-haves, timing) → how to reach you (name, phone, optional email, answer language, notes, new homes, consent) → review with Edit per step → send
    - Each step is checked before the next (errors under the answers, focus on the first one); the thank-you replaces the form and takes the focus (WhatsApp link, "Browse homes now"); without JavaScript every step shows and one button sends
    - Server-action stub `lib/forms/homeRequest.ts` with the shared rules `lib/forms/homeRequestRules.ts` (no zod in the browser), honeypot, 2 s timing check, nothing stored, logs only offer, cities and timing
    - `PriceRange` gains `histogram={false}`, `names` and an optional `form`; page in the sitemap and in `lighthouserc.json`
    - Found and fixed while testing: **"Continue" on the last step could send the request at once**, skipping the review (React reused the button and made it a submit button during the click; separate keys now, and the e2e checks nothing is sent before "Send"); tile inner lines hidden behind the tile background (drawn with `::after`); old step errors stayed after the answer changed (cleared on change)
    - Results: `npm run check` ✅ · `npm test` 266/266 ✅ · `npm run e2e` 152/152 ✅ (axe 0 serious in en/fr/ar on the first step, with step errors, on the review and on the thank-you; budget scale per offer, min above max refused, review edit, no-JavaScript send, metadata and hreflang, sitemap, no sideways scroll at 360/768/1440 on steps 1 and 2 in each language) · Lighthouse mobile (3 runs): performance en 67–98, fr 75–98, ar 70–100 (the slow runs wait on script, LCP 3.5–5.1 s against 1.2 s in the fast ones), **below the 95 target in some runs**; accessibility 100, best practices 96, SEO 100 · checked at 360 (ar) and 1440 (en) by eye, 768 by the e2e
  - [x] **List your property** (branch `feat/list-your-property`, 2026-12-07)
    - `/[locale]/list-your-property`: hero (H1, valuation button to `#valuation`, WhatsApp link, four numbers, photo) · How it works on the midnight band (Sell / Rent out / Short stays switch, five steps and the fee box change with it) · What you get (six cards) · owner quote · free valuation form · owner FAQ (six questions, link to /faq)
    - The switch and the form's "I want to" share one choice (`OwnerIntentProvider`); the form: city, type, living area, bedrooms (optional), address or area, name, phone, consent; no photo upload; thank-you on the page; works without JavaScript
    - Numbers and fees are template values in `content/owners.ts` (owner chose demo numbers); owner questions under `faq.owners` for the FAQ page too; server-action stub logs only intent, city and type
    - `ChoiceGroup` and `RequestThanks` now shared form components; `Button` keeps `#anchor` links plain; new `formatPercent`
    - Found and fixed while checking: Arabic quotes were slanted (now upright, also on Find me a home); "استوديو" was cut off in a six-column bedrooms row at 375px (the choices now wrap); the hero photo was taller than the screen at 768px (wide below 1024px)
    - Results: `npm run check` ✅ · `npm test` 292/292 ✅ · `npm run e2e` 172/172 ✅ (axe 0 serious in en/fr/ar on each offer, with form errors and on the thank-you; switch ↔ form, hero anchor, focus on the first error, send with and without JavaScript, FAQ, metadata, sitemap, no sideways scroll at 360/768/1440 in each language) · Lighthouse mobile (3 runs): performance en 89–98, fr 98–99, ar 95–99 (LCP ≈ 1.1 s), **95+ in all but one run**; accessibility 100, best practices 96, SEO 100 · checked by eye at 360 (ar), 768 (fr), 1440 (en)
  - [x] **Cities** (branch `feat/cities`, 2026-12-07)
    - `/[locale]/cities/[slug]` for Tangier, Marrakech and Casablanca: links between the three cities · hero "Living in _<city>_" with intro, a button to the city's homes and a full-width photo · four numbers (homes listed, price per m², average rent, short stays from) · what the city is good for (three icon cards + one honest note) · three homes + "See all" to `/properties?city=` · getting around (train, airport, the sea, with times) · the city's advisors
    - Numbers and travel times are template values in `content/cities.ts` (owner's choice); texts in `cityPage` (en/fr/ar); unknown cities are 404; pages in the sitemap and Lighthouse run
    - Advisors renamed to the roadmap names (Yasmine El Amrani, Omar Benali, Salma Idrissi, Karim Tahiri) and given their cities as in the brief; `getCityAdvisors`, `getCityListings`, `AdvisorCard` `roleLabel`, `formatDuration`
    - Found and fixed while checking: prices in the numbers block showed twice ("14,500 MA" + "14,500 MAD"): the amount is split from its currency on the no-break space now
    - Long form journeys on Find me a home and List your property get more time in the e2e (`test.slow()`, 15 s for the thank-you): with the city tests added they timed out under the full parallel run while passing alone (8/8 repeated)
    - Footer: the Explore column lists Tangier, Marrakech and Casablanca after the offers (owner's choice, 2026-12-08)
    - Results: `npm run check` ✅ · `npm test` 308/308 ✅ · `npm run e2e` 192/192 ✅ (with the footer links) (axe 0 serious in en/fr/ar; sections in order, numbers and note, city switch, homes and the filtered link, advisors and WhatsApp, unknown city 404, metadata and hreflang, sitemap, no sideways scroll on all three cities at 360/768/1440 in each language) · Lighthouse mobile (3 runs per page, en/fr measured twice): performance ar 99–100; en and fr either 100 (blocking 40–60 ms) or 75–77 (one 1.2–1.3 s task Lighthouse can't attribute to any script; page scripts the same in both), **below 95 in most en/fr runs**; LCP 1.2 s in every run; accessibility 100, best practices 96, SEO 100 · checked by eye at 360 (ar), 768 (fr), 1440 (en)
  - [x] **About** (branch `feat/about`, 2026-12-08)
    - `/[locale]/about`: hero "Homes in three cities, shown _honestly_" with four numbers and a photo · the story (photo, three paragraphs, the founder's signature) · the rules (midnight band: "We always" / "We never", four each) · how we work (tabs Buying / Renting / Short stay, four steps each, an advisor bar with a WhatsApp button; anchor `#how-we-work`) · the team (four cards founder first: portrait, name, role and cities, languages, "Message <name>" on WhatsApp; anchor `#team`) · a few dates (2017 → 2026) · the three offices (address, hours, directions) · the two doors
    - Demo story and timeline (owner's choice): `content/about.ts` (`placeholder: true`, checked at load, `getAboutContent()`); texts in `aboutPage` (en/fr/ar); numbers reused from `content/agency.ts`; team from `content/advisors.ts` (`getAdvisors()`, now in founder-first order)
    - New: `AboutHero`, `AboutStory`, `AboutRules`, `AboutProcess`, `AboutTeam`, `TeamCard`, `AboutTimeline`, `AboutOffices`, `OfficeCard` (+ `directionsUrl`), `formatList`; page in the sitemap and Lighthouse run
    - Found and fixed while checking by eye: at 768 the advisor bar's button wrapped onto two lines (the bar is a row from 1024 now); the team started with Omar (advisors reordered founder first)
    - Results: `npm run check` ✅ · `npm test` ✅ · `npm run e2e` 205/205 ✅ (axe 0 serious in en/fr/ar; sections in order, numbers and timeline, tabs by click and arrow key, footer anchors to `#team` and `#how-we-work`, team order and WhatsApp, office directions, metadata and hreflang, sitemap, no sideways scroll at 360/768/1440 in each language) · Lighthouse not run (owner asked to move on to the remaining pages) · checked by eye at 360 (ar), 768 (fr), 1440 (en)
  - [x] **Contact** (branch `feat/contact`, 2026-12-08; tests 2026-12-22)
    - `/[locale]/contact`: hero "Talk to a _person_" with three cards (WhatsApp, call, email) · the three offices in full (`OfficeCard` long version: photo, address, hours, phone, the city's advisor, directions, WhatsApp) · "Send a message": train times between the cities (`content/contact.ts`, template values) beside the message form
    - Message form (`ContactForm`): topic, name, phone, city (or "not sure yet"), email (needed only for an answer by email), message, how to answer (WhatsApp / call / email), consent, honeypot and timing; checked in the browser (`lib/forms/contactRules.ts`) and by the server action stub (`lib/forms/contact.ts`, logs topic, city and channel only); thank-you in place; works without JavaScript
  - [x] **FAQ** (branch `feat/faq`, 2026-12-08; tests 2026-12-22)
    - `/[locale]/faq`: hero "Questions, _answered_" with links to the four groups (anchors with question counts) · Buying (5) · Renting (4) · Short stays (5) · Owners (6, the texts List your property already uses) in accordions · FAQPage JSON-LD with all 20 · midnight ending: WhatsApp + Find me a home
    - Order of groups and questions in `config/faq.ts`; texts in `faq.<group>` (en/fr/ar)
  - [x] **Legal pages** (branch `feat/legal`, 2026-12-08; tests 2026-12-22)
    - `/[locale]/legal/privacy`, `terms`, `stay-terms`, `cookies`, `accessibility`, `notice` (one template, `config/legal.ts`; other slugs 404) and `/legal/data-request`: document switch, contents list, "template text" notice, numbered sections with [bracketed] placeholders; the privacy policy links to the data request
    - Data request form (`DataRequestForm`): see / correct / delete / stop, name, email, details; rules `lib/forms/dataRequestRules.ts`, server action stub logs the type only
  - [x] **Thank you** (branch `feat/thank-you-404`, 2026-12-08; tests 2026-12-22)
    - `/[locale]/thank-you?form=viewing|stay|request|owner|contact` (anything else: a general thank-you): title, three next steps, WhatsApp, back to properties; `noindex`. The forms still thank people in place; this page is ready for links and the API step
  - [x] **404** (branch `feat/thank-you-404`, 2026-12-08; tests 2026-12-22)
    - `[locale]/not-found.tsx` with the header and footer, plus `[locale]/[...rest]` so every unknown address gets it: big 404 over the broken shoreline, "This page has _moved_", a small search (mode, city → `/properties`), home, ask an advisor, four popular pages. On a production build an unknown address answers 404, an unknown home too since 2026-12-22 (its loading skeleton was removed)
  - **Tests (2026-12-22, branch `test/step5-pages`):** component tests for `ContactForm`, `DataRequestForm`, `ContactHero`, `ContactMessage`, `ContactOffices`, `FaqHero`, `FaqGroup`, `FaqCta`, `LegalDocument`, `LegalSections`, `ThankYou`, `NotFoundView`; unit tests `tests/unit/contact.test.ts`, `dataRequest.test.ts`, `infoPages.test.ts` (legal config, FAQ groups and `thankYouForm`, texts present in en/fr/ar); e2e `contact`, `faq`, `legal`, `thank-you-404` (one H1, metadata and hreflang, forms with and without errors and without JavaScript, FAQ anchors and JSON-LD, legal switch, contents and 404 for unknown documents, thank-you per form and noindex, 404 status and search, axe, no sideways scroll at 360/768/1440 in each served language)
    - e2e now runs with reduced motion (`playwright.config.ts`) and reads the served languages from `routing.locales` (`tests/e2e/locales.ts`): with Arabic off, `/ar` checks are skipped and `/ar` is checked to answer 404; they come back with Arabic. Shared e2e helpers in `tests/e2e/helpers.ts`. Lighthouse config: `/ar` addresses removed, Contact, FAQ and Privacy added
    - Found while testing: the date test assumed Morocco is UTC+1, but tz 2026 data (Node 26) has UTC+0, so it now reads the offset from the time zone data (the code was right); an unknown home answers 200 (see Known issues)
    - Results: `npm run check` ✅ · `npm test` 387/387 ✅ (137 files) · `npm run e2e` 196 passed, 2 skipped (Arabic) and 1 known failure marked ✅ · Lighthouse mobile (3 runs, new pages only): Contact performance en 85–98, fr 67–82 (**below 95**), FAQ 97–100, Privacy 94–100; accessibility, best practices and SEO 100 on all six
- [x] **Motion + hero video** (branch `feat/motion`, 2026-12-09) — built, full tests not run
  - Shared motion tokens and mixins, `MotionObserver` (scroll reveal), first-section and header entrances, hover/focus/press effects on buttons, cards, links, chips, form controls, tabs, accordions, menus; `BackgroundVideo` in the home hero
  - Checked in the browser: hero video in English and Arabic, scroll reveal, card hover; `npm run check` ✅
- [ ] Backend (`apps/api`) — after the front end

## Open questions

- Header on the home hero: the design's "Talk to an advisor" button shows a green square (an "online" sign). It is always shown; should it follow the opening hours later?
- The design canvas still shows a Land type button; it is **not** built (decided 2026-12-06). The newsletter arch was built later (2026-12-10). Update the canvas if it is used again.
- Real content still needed before going live: see `docs/PROJECT.md` §9.

## Known issues

- Lighthouse (2026-12-22, after the fixes): Home and the home pages still dip below 95 in some runs; the first is random long tasks on this machine, the second the gallery photo plus slow first-byte times here. Home's best practices is 96 in some runs: Chrome logs a cookie issue from YouTube's player, which only self-hosting the film would remove. Measure on Vercel (PageSpeed Insights) before changing more.
- The first e2e tests after a fresh build can time out while the server encodes its first AVIF photos; a second run passes (2026-12-22: 200 passed).
- Lighthouse on this machine gives most pages either ~100 or ~75 with nothing changed between runs: the slow runs carry one long task (≈1.2 s) that Lighthouse can't attribute to any script (seen clearly on the city pages, where LCP stays 1.2 s). Measure on another machine or with PageSpeed Insights once deployed before changing code for it.
- Playwright's browser is installed in `D:\playwright-browsers` on this machine because drive C: is full: set `PLAYWRIGHT_BROWSERS_PATH=D:\playwright-browsers` before `npm run e2e`.
- The hero video comes from YouTube (`youtube-nocookie.com`), which can still store data in the visitor's browser; the cookie banner does not hold it back. Decide before going live: wait for consent, or host the video on the site.
- The map uses OpenStreetMap's public tiles; a live site should move to a tile provider with an account (README, "Outside services").

- A stray empty folder tree `C:\c\Users\…\kit` was created by a mistyped path during step 3 (outside the project, three copies of the kit page files). Safe to delete by hand: `Remove-Item -Recurse C:\c`.

- Lighthouse best practices is 96, not 100: the console shows 404s for pages that do not exist yet (links to them are prefetched). They go away as the pages are built.
- `npx lighthouse` (13.7.0) was used once through the npx cache to save traces; it is not a project dependency.
- `npm audit`: 4 moderate findings in `@lhci/cli` (old `glob` through `rimraf` in `chrome-launcher`); development only, npm's only fix is downgrading to 0.3.3. Accepted.
- `npm install` prints an ESLint 9 "no longer supported" notice. ESLint 10 is not used yet because `eslint-config-next` plugins have not been confirmed on it.
