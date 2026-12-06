# Riva — project bible

Everything needed to understand and continue this project without any other source. The four planning files in `roadmap/` are the confirmed inputs; this file summarises them and adds the build rules. When the two disagree, the newest decision in `docs/DECISIONS.md` wins.

## 1. Client brief

- **Riva** ("shore") is a fictional small real estate agency, founded in Tangier in 2017, now with an office in each of **Tangier, Marrakech and Casablanca**. Built as a reusable template (case study, Pack P3).
- **Positioning:** small agency, premium presentation. Trusted, refined, local. The site never calls itself "luxury".
- **Business:** sales (~55 %: apartments, villas, penthouses, riads, townhouses), short stays (~30 %), long-term rentals (~15 %), plus two lead sources: "Find me a home" (buyers and tenants describe what they need) and "List your property" (owners send their home). **No land.**
- **Team (placeholders):** Yasmine El Amrani (founder, sales — Tangier, Casablanca), Omar Benali (sales — Marrakech), Salma Idrissi (short stays — all cities), Karim Tahiri (rentals — Casablanca).
- **Hours (template):** Mon–Fri 9:30–19:00, Sat 10:00–14:00, Sunday viewings by appointment.
- **Visitors:** local first-time buyer, upmarket buyer, Moroccan buyer living abroad (MRE), foreign tenant, short-stay guest, owner. Details in `roadmap/01-client-persona-and-brief.md`.
- **Goals:** viewing requests, stay requests, property requests, owner submissions, WhatsApp conversations with the listing reference; look high-end on a phone at first glance.
- **Honesty rules:** true statuses only (available / under offer / sold / rented), no fake urgency, prices always visible (MAD only, or "price on request"), fees shown upfront, demo content flagged `placeholder: true`.

## 2. Brand

All values live in **one file**, `apps/web/src/brand.config.ts` (created in step 2). It generates CSS custom properties; components never contain a raw colour, font name, px radius or hard-coded text. `npm run check:brand` enforces it.

| Token             | Value     | Use                                      |
| ----------------- | --------- | ---------------------------------------- |
| `page`            | `#ffffff` | Background                               |
| `surface`         | `#f7f7f5` | Soft bands, panels                       |
| `text`            | `#141414` | Body and headings                        |
| `muted`           | `#62605b` | Secondary text                           |
| `border`          | `#e8e6e1` | 1px lines                                |
| `accent`          | `#1c2b3a` | Midnight: buttons, links, italic keyword |
| `accentHover`     | `#2c4157` | Hover / pressed                          |
| `onAccent`        | `#ffffff` | Text on Midnight                         |
| `statusAvailable` | `#1c2b3a` | Available                                |
| `statusOffer`     | `#8a5a00` | Under offer                              |
| `statusClosed`    | `#8a3b2e` | Sold / rented / booked                   |

- **Light theme only.** No dark mode, no theme toggle, no `data-theme`.
- **Type:** Newsreader (headings, listing titles), Manrope (body, UI, numbers with tabular figures), Noto Naskh Arabic + Noto Sans Arabic on `/ar` only. Self-hosted with `next/font`.
- **Every H1/H2 has exactly one italic word in Midnight** (white italic on Midnight bands).
- **Shape:** radius 0 everywhere, 1px lines instead of shadows (one soft shadow for raised states). **No arch, no curved frames.**
- **Motif:** the shoreline line (wave → Tangier rooftops → wave), 1.5px Midnight: hero bottom edge, section dividers, no-results, 404, footer, logo.
- **Photos:** bright daylight, white walls, terraces, sea and city; no people in property photos; listing cards 4:3 (3:2 on Properties), gallery 3:2, hero 16:9 full-bleed, portraits 1:1.
- **Voice:** calm, precise, numbers over adjectives, buttons are verbs. **Banned words:** luxury, luxurious, dream home, exclusive, stunning, breathtaking, once-in-a-lifetime, hurry, don't miss out, unbeatable, revolutionary, seamless, unlock.

## 3. Site map

All routes under `/[locale]` (`/en`, `/fr`, `/ar` with RTL). Slugs in English in every language.

```
/                         Home
/properties               All listings (?mode=all|buy|rent|stay &city= &view=grid|map + filters)
/properties/[slug]        Property page: sale, rent or stay variant
/find-a-home              Find me a home (3-step request)
/list-your-property       Sell or rent out + free valuation form
/cities/[slug]            Tangier, Marrakech, Casablanca
/about  /contact  /faq
/legal/privacy  /legal/terms  /legal/stay-terms  /legal/cookies  /legal/accessibility  /legal/notice  /legal/data-request
/thank-you                Shared success page (?form=viewing|stay|request|owner|contact)
404
```

**Header:** logo · Buy · Rent · Short stays · About · Contact · EN/FR/AR · List your property · Talk to an advisor. Mobile: logo · WhatsApp · menu. Floating WhatsApp button everywhere (pre-filled reference on property pages).
**Footer:** shoreline · promise · Explore · Agency · Contact (three offices) · Newsletter · socials · legal · language · ©.

## 4. Pages and sections (approved design, 2026-12-06)

The approved design is the canvas reviewed with the owner on 2026-12-06. Section lists are in `roadmap/03-site-map-and-pages.md` §3; summary:

- **Home (12):** video hero "Homes across _Morocco_" (stats, featured card, search) · Who we are · Why people choose Riva (dark) · Three ways to find a _home_ · Chosen this month (selector + floor plans) · Just listed banner · Stay in three _cities_ · Testimonials · FAQ · Two doors · Newsletter · Footer.
- **Properties:** title follows the filters · All / Buy / Rent / Short stay tabs (All first, default) · city buttons · type buttons on top (All types, Apartment, Villa, Riad, Penthouse, Townhouse) · side filters (price with histogram, bedrooms, bathrooms, living area, features, listed, hide under offer) · removable chips · sort · **2 large cards per row** · grid / map view (price pins, list, selected card) · no-results state · "New homes like these, _first_" strip.
- **Property page:** gallery, title + price, facts bar with icons, about, grouped features, floor plans, location + distances, sticky request card, similar homes. Variants: sale (price per m², viewing day/time), rent (deposit, charges, minimum lease, available from), **stay** (calendar with booked days, guests, nights × price + cleaning, house rules, cancellation, "Request to book").
- **Find me a home:** intro + how it works · 3-step form (what → where and budget → contact) → summary.
- **List your property:** hero + stats · Sell / Rent out / Short stays switch (5 steps + fee) · what you get · owner quote · valuation form · owner FAQ.
- **City page:** hero "Living in _<city>_" · numbers · what it is good for · homes in the city · getting around · the city's advisor.
- **About:** hero (rectangular photo) · numbers · story · rules (midnight) · process tabs · team · timeline · offices · two doors.
- **Contact:** "Talk to a _person_" · WhatsApp / call / email · three office cards · message form + train times between cities.
- **FAQ:** Buying · Renting · Short stays · Owners; FAQPage JSON-LD.
- **Legal:** numbered sections, contents list, "replace before going live" notice.
- **Thank you · 404** ("This page has _moved_").

## 5. Build rules

**Stack:** Node 22+, Next.js 16 App Router, React 19, TypeScript strict (no `any`), SCSS Modules + CSS custom properties, next-intl, zod v4, clsx, lucide-react. No Tailwind, no CSS-in-JS, no UI kits, no jQuery. **No new dependency without asking the owner.**

**Components**

- Everything is a component, one folder each: `Name/Name.tsx`, `Name.module.scss`, `Name.test.tsx` (+ `index.ts`).
- Folders: `components/ui`, `components/layout`, `components/sections`, `components/forms`.
- Server components by default; `"use client"` only on the smallest piece that needs it.

**SCSS:** mobile first, breakpoints 640 / 768 / 1024 / 1280, logical properties (RTL), ~250 lines max per file, no `!important`, no IDs, nesting max 3 levels, camelCase class names. Animations only on transform / opacity and off under `prefers-reduced-motion`.

**Accessibility:** semantic HTML, one H1 per page, skip link, visible focus ring, 44px tap targets, real alt text. Every state designed: default, hover, focus, loading (skeletons), empty, error, success, sold / rented.

**Data:** components never import JSON. A typed repository in `src/lib/data` reads a demo source now; `DATA_SOURCE=demo|api` switches to the backend later. Text lives in `content/<locale>` (typed JSON validated with zod at build) and UI strings in `messages/<locale>.json`. Money = whole numbers in MAD. Dates in `Africa/Casablanca`.

**Forms:** one zod schema shared client + server, honeypot + timing check, consent checkbox, success → `/thank-you`. In v1 they post to a stub that logs; the Express API sends them later.

**Definition of done for every page**

1. `npm run check` (TypeScript, ESLint, Prettier, brand check) passes.
2. Vitest unit tests for its components and logic (filters, price formatting, form schemas…).
3. Playwright e2e for its main flow (e.g. filter → open listing → request a viewing).
4. axe: 0 serious or critical issues.
5. Checked at 360, 768 and 1440 px, LTR and RTL.
6. Lighthouse mobile: Performance / Accessibility / Best Practices 95+, SEO 100 (run in Chrome DevTools until a Lighthouse dependency is approved).
7. SEO: title, description, canonical, hreflang, Open Graph, JSON-LD.

**Git:** a branch per feature (`chore/setup`, `feat/home`, `feat/properties`…), conventional commits, small commits. **No AI or assistant names anywhere** (commits, code, comments, docs). Docs (`PROGRESS`, `DECISIONS`, `CHANGELOG`, this file when relevant) are updated in the same commit as the work.

## 6. Repository layout

```
riva/
  apps/web/            Next.js front end
    src/app/           routes (step 2 adds /[locale])
    src/lib/env.ts     zod-validated environment
    tests/unit/        Vitest
    tests/e2e/         Playwright + axe
  apps/api/            backend placeholder (README only)
  docs/                PROJECT, PROGRESS, DECISIONS
  roadmap/             confirmed planning files (updated 2026-12-06 to the approved design)
  scripts/check-brand.mjs
```

Planned inside `apps/web/src` (steps 2–5): `brand.config.ts`, `styles/` (tokens, abstracts: functions, mixins, breakpoints), `i18n/`, `messages/`, `content/<locale>/`, `lib/data/` (repository + demo source + schemas), `lib/format/` (money, dates), `components/{ui,layout,sections,forms}/`.

## 7. Data model (front end, mirrors the future API)

- **Listing:** id, slug, ref (`RV-0412`), city (`tangier|marrakech|casablanca`), mode (`buy|rent|stay`, a home can have more than one offer), type (`apartment|villa|riad|penthouse|townhouse`), status (`available|under-offer|sold|rented`), price (MAD, whole number; per month for rent, per night for stays; or price on request), bedrooms, bathrooms, living area, plot, floor / floors, year built, condition, orientation, view, furnished, features[], amenities[], photos[] (src, alt per locale), floor plans, video, description per locale, approximate location, nearby places, advisor id, listedAt, featured, visitedBy + visitedAt; rent: deposit, charges included, minimum lease, available from; sale: syndic fees, title status; stay: max guests, beds layout, minimum nights, cleaning fee, check-in / out times, house rules, cancellation terms, booked dates.
- **City:** slug, name, intro, numbers, reasons, travel times, advisor.
- **Advisor:** id, name, role, languages, cities, WhatsApp, photo (placeholder).
- **Testimonial, FAQ item, legal document:** per locale, `placeholder: true` where invented.
- **Form payloads:** viewing, stay, property request, owner submission, contact, newsletter, data request (one zod schema each, shared with the API).

## 8. Backend plan (later, `apps/api`)

Express 5 + TypeScript, PostgreSQL (Docker Compose) + Prisma. Serves the same shapes as the demo repository. Form endpoints (email + WhatsApp link, honeypot, timing, per-IP limit). Short-stay availability and booking requests in one transaction with a price snapshot. Admin for listings, leads, stay requests, property requests and owner submissions. Later: saved searches and email alerts. The front end switches with `DATA_SOURCE=api` + `API_URL`.

## 9. Placeholders to replace before going live

Photos (Unsplash or labelled placeholders), team portraits and names, testimonials, statistics and city averages, fees (`[FEE]`, `[X]`), phone numbers, addresses, email domain, legal texts (must be written by a Moroccan lawyer, with the CNDP declaration number), trademark and domain clearance for "Riva".
