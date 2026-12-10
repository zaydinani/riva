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

All values live in **one file**, `apps/web/src/brand.config.ts`: identity (name, wordmark, logo line, shoreline paths), colours, fonts (the `next/font` calls), shape (radius 0, 1px border, the one shadow, focus ring), contact placeholders, time zone and currency. `brandCssVariables()` turns it into CSS custom properties written on `<html>` by the layout (`--color-<name>` plus `--color-<name>-rgb` for transparency, `--font-display`, `--font-text`, `--radius`, `--border-width`, `--shadow-raised`, `--focus-ring-*`, `--shoreline-stroke`); SCSS helpers read only those. Components never contain a raw colour, font name, px radius or hard-coded text. `npm run check:brand` enforces it.

Extra colours added in step 2 (not in the original moodboard): `placeholder` `#ebe9e4` + `placeholderText` `#4f4d48` (photo placeholders, from the design), `overlay` `#141e2a` (hero video tint, from the design), `danger` `#a3261b` and `success` `#2f6b47` (form messages). A unit test checks every text colour reaches 4.5:1 on `page` and `surface`.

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
**Footer (approved design):** wide shoreline · logo + promise · Explore · Agency · Contact (three offices, WhatsApp, email, hours, Instagram · Facebook · LinkedIn) · © · legal · language. No newsletter in the footer (home section 11).

## 4. Pages and sections (approved design, 2026-12-06)

The approved design is the canvas reviewed with the owner on 2026-12-06. Section lists are in `roadmap/03-site-map-and-pages.md` §3; summary:

- **Home (12):** video hero "Homes across _Morocco_" (stats, featured card, search) · Who we are · Why people choose Riva (dark) · Three ways to find a _home_ · Chosen this month (selector + floor plans) · Just listed banner · Stay in three _cities_ · Testimonials · FAQ · Two doors · Newsletter · Footer.
- **Properties:** title follows the filters · All / Buy / Rent / Short stay tabs (All first, default) · city buttons · type buttons on top (All types, Apartment, Villa, Riad, Penthouse, Townhouse) · side filters (price with histogram, bedrooms, bathrooms, living area, features, listed, hide under offer) · removable chips · sort · **2 large cards per row** · grid / map view (price pins on a real map, list, selected card) · no-results state. No save hearts, no "Save this search" and no "New homes like these, _first_" strip (favourites removed, owner 2026-12-01 and 2026-12-06).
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

**SCSS:** mobile first, breakpoints 640 / 768 / 1024 / 1280, logical properties (RTL), ~250 lines max per file, no `!important`, no IDs, nesting max 3 levels, camelCase class names. Animations only on transform / opacity (the individual `translate` / `scale` properties count) and off under `prefers-reduced-motion`. Use the motion tokens (`--ease-spring`, `--duration-reveal`, `--hover-lift`, `--hover-zoom`, `--press-scale`, `--nudge`) and mixins (`hover-raise`, `media-zoom`, `underline-grow`, `press`, `nudge-on-hover`, `accent-line`, `icon-card`, `icon-pop`, `link-motion`); `MotionObserver` reveals content on scroll, so new sections get it for free.

**Accessibility:** semantic HTML, one H1 per page, skip link, visible focus ring, 44px tap targets, real alt text. Every state designed: default, hover, focus, loading (skeletons), empty, error, success, sold / rented.

**Data:** components never import JSON. A typed repository in `src/lib/data` reads a demo source now; `DATA_SOURCE=demo|api` switches to the backend later. Text lives in `content/<locale>` (typed JSON validated with zod at build) and UI strings in `messages/<locale>.json`. Money = whole numbers in MAD. Dates in `Africa/Casablanca`.

**Forms:** one zod schema shared client + server, honeypot + timing check, consent checkbox, success → `/thank-you`. In v1 they post to a stub that logs; the Express API sends them later.

**Definition of done for every page**

1. `npm run check` (TypeScript, ESLint, Prettier, brand check) passes.
2. Vitest unit tests for its components and logic (filters, price formatting, form schemas…).
3. Playwright e2e for its main flow (e.g. filter → open listing → request a viewing).
4. axe: 0 serious or critical issues.
5. Checked at 360, 768 and 1440 px, LTR and RTL.
6. Lighthouse mobile (`npm run lighthouse`): Performance / Accessibility / Best Practices 95+, SEO 100 (Home performance is below 95 for now, accepted by the owner; see `PROGRESS.md`).
7. SEO: title, description, canonical, hreflang, Open Graph, JSON-LD.

**Git:** a branch per feature (`chore/setup`, `feat/home`, `feat/properties`…), conventional commits, small commits. **No AI or assistant names anywhere** (commits, code, comments, docs). Docs (`PROGRESS`, `DECISIONS`, `CHANGELOG`, this file when relevant) are updated in the same commit as the work.

## 6. Repository layout

```
riva/
  apps/web/            Next.js front end
    src/brand.config.ts  the one brand file (+ CSS variable output, font classes)
    src/app/[locale]/  root layout (lang, dir, fonts, brand variables, client translations);
                       (home)/ = home page (header over the hero), (site)/ = other pages + /kit;
                       both group layouts render SiteFrame and call setRequestLocale
    src/app/           sitemap.ts, robots.ts, icon.tsx, apple-icon.tsx
    src/i18n/          routing (en/fr/ar, always prefixed), request config, navigation, typed keys
    src/messages/      en.json, fr.json, ar.json (UI text; same keys in all three)
    src/styles/        _tokens.scss (spacing, type scale, layout, motion), globals.scss,
                       abstracts/ (variables, functions, mixins: `@use 'abstracts' as *;`)
    src/proxy.ts       next-intl locale redirects
    src/lib/env.ts     zod-validated environment
    src/config/navigation.ts  header, menu, footer and legal link lists
    src/components/layout/    SkipLink, Header (+ HeaderNavLink), MobileMenu, LanguageSwitcher,
                       Footer, WhatsAppButton, CookieBanner
    src/lib/contact/whatsapp.ts  wa.me links; src/lib/consent/consent.ts  cookie answer
    src/components/sections/  home sections, SectionIntro, PropertyCard; Properties: ListingsHeader,
                       ListingFilters, ListingsToolbar, ListingResults, ListingCard, ListingMap;
                       Property page: ListingGallery, ListingSummary, PropertyBlock, ListingAbout,
                       ListingAmenities, ListingFloorPlans, ListingLocation, AdvisorCard,
                       ViewingRequest, BrochureRequest, StayBooking, StayCalendar, BookingCard,
                       HouseRules, CancellationPolicy, SimilarHomes; Find me a home: HomeRequestIntro; List your property:
                       OwnerHero, OwnerIntent, OwnerHowItWorks, OwnerBenefits, OwnerQuote,
                       OwnerValuation, OwnerFaq; Cities: CityHero, CityNumbers, CityGoodFor,
                       CityHomes, CityTravel, CityAdvisors; About: AboutHero, AboutStory,
                       AboutRules, AboutProcess, AboutTeam, TeamCard, AboutTimeline,
                       AboutOffices, OfficeCard; Contact: ContactHero, ContactOffices,
                       ContactMessage; FAQ: FaqHero, FaqGroup, FaqCta; Legal: LegalDocument,
                       LegalSections; ThankYou; NotFoundView
    src/lib/booking/   stay dates, viewing slots, useShopToday (pure rules shared by browser and server)
    src/config/        listingIcons.ts (icons per offer, type, feature, fact), map.ts (tiles, bounds)
    src/content/       demo listings, advisors, agency, owner and city numbers (read only through lib/data)
    src/lib/data/      listings repository + zod schemas (demo today, API later); vocabulary.ts and
                       listingQuery.ts (URL filters) have no zod, so the browser can use them
    src/lib/forms/     server actions (newsletter, property requests, home request, valuation), their rules and states
    src/lib/owners/    owner intent values (sell, rent, stay)
    src/lib/seo/       canonical/hreflang alternates, JSON-LD builders
    src/i18n/clientMessages.ts  translation namespaces sent to the browser
    tests/unit/        Vitest (brand, messages, routing, env)
    tests/e2e/         Playwright + axe (languages, RTL, fonts)
    tests/mocks/       stand-ins for Next-only modules (next/font) in unit tests
  apps/api/            backend placeholder (README only)
  docs/                PROJECT, PROGRESS, DECISIONS
  roadmap/             confirmed planning files (updated 2026-12-06 to the approved design)
  scripts/check-brand.mjs
```

**SCSS helpers** (`src/styles/abstracts`): `color(name, $alpha?)`, `space(step)` (1 step = 4px: 0–6, 8, 10, 12, 14, 16, 20, 24, 34), `text-size(2xs…5xl)`, `font(display|text)`, `radius()`, `line($color)`, `shadow()`, `z(layer)`, `rem(px)`; mixins `mq(sm|md|lg|xl)` (640/768/1024/1280), `mq-down`, `on-hover` (put `&:hover` inside), `motion-safe`, `reduced-motion`, `focus-ring`, `touch-target` (44px, uses `::after`), `visually-hidden`, `container($width)`, `eyebrow`, `heading($size)`, `numbers`. Unknown names stop the build with a Sass error.

**Component kit** (step 3; every component has `Name.tsx`, `Name.module.scss`, `Name.test.tsx`, `index.ts`; all of them shown on the hidden page `/[locale]/kit`, noindex):

- `components/ui`: `Button` (primary, outline, inverse, outlineInverse, text; md/lg; icons; loading; renders a locale-aware link with `href`, external/tel/mailto links stay plain, web links open in a new tab), `Tag` + `StatusTag` (available, under offer, sold, rented, booked; solid over photos), `Eyebrow` (dash), `Heading` (h1–h4/p, sizes 5xl–xl, inverse; `emphasis` for `t.rich(..., { em: emphasis })`), `Logo`, `Shoreline` (full, divider, flat, broken; draws in with a transform-only mask; echo wave), `Icon` (lucide, 1.5 stroke, `mirrorInRtl`, decorative unless labelled), `VisuallyHidden`, `SegmentedControl` (buttons with `aria-pressed` or links with `aria-current`; icons, counts; wraps with clean lines on phones), `FilterChip` + `RemovableChip`, `Switch` (role switch, controlled or not), `Accordion` (native details/summary, exclusive), `Tabs` (ARIA tabs, arrow keys follow the reading direction), `Breadcrumbs`, `Skeleton` (ratio or lines), `EmptyState` (flat shoreline, dashed frame), `Alert` (info, success = status, error = alert), `Price` (MAD, per month / per night, from, on request), `ImagePlaceholder` (brand ratios + caption).
- `components/forms`: `Field` (label, hint, error, optional mark, `aria-describedby`), `TextField`, `TextAreaField`, `SelectField` (native), `Checkbox` (square), `RadioGroup` (fieldset + legend; radios stay round).
- `lib/format`: `formatMoney` (whole MAD, "1,650,000 MAD" / "1 650 000 MAD" / Arabic abbreviation on /ar), `formatNumber`, `formatArea` ("128 m²"), `formatDate` (long, medium, short, month) and `formatTime`, always in Africa/Casablanca; Arabic uses `ar-MA` with Western digits.
- Shared UI text in messages: `common`, `status`, `price`, `modes`, `propertyTypes`, `cities`, `units` (ICU plurals, with the full Arabic plural forms), and `kit` (kit page only).
- Tests render translated components with `tests/utils/renderWithIntl.tsx`; there is no user-event package, so interactions use `fireEvent`.

**Layout** (step 4, moved into `SiteFrame` in step 5): every page renders skip link → `Header` → `<main id="main">` (pages go inside) → `Footer` → floating `WhatsAppButton` → `CookieBanner`. Header: full bar from 1280px, logo · WhatsApp · menu below; `variant="overlay"` for the home hero. The mobile menu is a modal `<dialog>`. Language links keep the path. The cookie answer is stored in localStorage (`riva:consent:v1`); measurement, if ever added, must check `readConsent() === 'accepted'`.

**Properties** (step 5): every filter lives in the URL (`lib/data/listingQuery.ts`: `mode`, `city`, `type`, `minPrice`, `maxPrice`, `beds`, `baths`, `minArea`, `maxArea`, `features`, `listed`, `hideOffer`, `sort`, `view`, `page`; defaults left out, fixed order, lenient reading). The page renders one empty GET `<form id="listing-filters">` (`ListingFilterForm`); inputs anywhere on the page join it with `form="listing-filters"`. With JavaScript a change listener (250 ms) replaces the URL without scrolling; without it the "Show N homes" button submits the form. `searchListings(query)` in `lib/data/listings.ts` filters (sold and rented homes never listed; a price on request never matches a price range), counts each offer tab, gives the prices for the histogram (without the price filter) and pages by 10 ("Show more homes" adds a page). Map view: Leaflet + OpenStreetMap tiles, loaded only in map view (`next/dynamic`, no SSR); pins are buttons. Only `/properties` with an offer and/or a city is indexed; any other filter, sort, view or page is `noindex, follow` with the canonical on the offer + city page. Form controls: `ChoiceTile`, `FilterField`, `PriceRange`, `ListingFilterForm` (`components/forms`); `FilterPanel` (side column from 1024px, bottom sheet below) in `components/ui`.

**Property page** (step 5): `/[locale]/properties/[slug]`, built for every slug (`dynamicParams = false`). `getListingPage(slug)` returns the listing, its page content (`content/listingDetails.ts`: description, amenities, nearby places, `sale` / `rent` / `stay` figures) and its advisor; the data layer refuses a home without the figures its offer needs. Stays wrap the page in `StayBookingProvider` so the calendar (in the page) and the booking card (in the side column) share the chosen dates. Requests go to server actions in `lib/forms/propertyRequests.ts` (stubs: checked, logged without personal details, not stored); the rules in `lib/booking` run in the browser and again on the server. Sold and rented homes keep their page but are `noindex`; JSON-LD BreadcrumbList + RealEstateListing.

**Find me a home** (step 5): `/[locale]/find-a-home`. `HomeRequestForm` (`components/forms`, client) holds the three steps (`HomeRequestSteps.tsx`), the review (`HomeRequestReview.tsx`) and `ChoiceGroup` (fieldset of choice tiles: tiles, features, chips or steps layout) in one `<form>`; steps are hidden with `@media (scripting: enabled)`, so without JavaScript all show and a no-script button sends. "Continue" checks the current step with `checkHomeRequest(form, [step])` (`lib/forms/homeRequestRules.ts`, plain TypeScript); the server action `requestHome` (`lib/forms/homeRequest.ts`) checks everything again. The page passes the budget ends per offer (lowest and highest price on offer) and the WhatsApp link. After sending, the thank-you replaces the form and takes the focus.

**List your property** (step 5): `/[locale]/list-your-property`. The page wraps its sections in `OwnerIntentProvider`, so the How it works switch (`OwnerHowItWorks`, client) and the valuation form's "I want to" (`ValuationForm`, client) share one choice. Numbers and fees come from `getOwnerTerms()` (`content/owners.ts`, template values); fees are written with `formatPercent` and ICU plurals. The hero's button is an anchor to `#valuation`. The form is checked by `checkValuation` (`lib/forms/valuationRules.ts`) in the browser and by `requestValuation` (`lib/forms/valuation.ts`) on the server; `RequestThanks` replaces it once sent. The owner questions live in messages under `faq.owners` (`OwnerFaq`), ready for the FAQ page.

**Cities** (step 5): `/[locale]/cities/[slug]` for `tangier`, `marrakech`, `casablanca` (built ahead, any other slug is a 404; in the sitemap). Numbers, the three "good for" reasons and travel times in minutes come from `getCityFacts(city)` (`content/cities.ts`, template values, checked at load); every text is in messages under `cityPage` (shared labels, then `cityPage.cities.<slug>`: intro, photo label, reasons, honest note, travel places). Homes: `getCityListings(city)` (featured first, then newest; sold and rented left out) with a link to `/properties?city=`. Advisors: `getCityAdvisors(city)` reads each advisor's `cities` (sales → rentals → stays); the sales advisor gets the full `AdvisorCard` (new `roleLabel`) and a WhatsApp button, the others a compact line. Travel times use the new `formatDuration` (Intl units). The footer's Explore column links the three city pages after the offers (`footerCities` in `config/navigation.ts`); the header does not.

**About** (step 5): `/[locale]/about`. Hero numbers come from `getAgencyNumbers()` (the home page's); the timeline from `getAboutContent()` (`content/about.ts`, demo story, checked at load: oldest first, each event once; texts under `aboutPage.timeline.items`). `AboutProcess` uses the shared `Tabs` (client) with four steps per offer; the team is `getAdvisors()` in founder-first order, one `TeamCard` each (cities joined with `formatList`, languages named with `Intl.DisplayNames`, WhatsApp on the agency number with the person's name). Offices come from `brand.offices` through `OfficeCard` (directions = `directionsUrl(address)`, a Google Maps search). Anchors `#how-we-work` and `#team` (footer links) have `scroll-margin` for the sticky header.

**Contact** (step 5): `/[locale]/contact`. `ContactHero` (H1 + WhatsApp / call / email cards from `brand.contact`), `ContactOffices` (`OfficeCard` long version: `photo`, children for phone and the city's sales advisor from `getCityAdvisors`, `actions` for WhatsApp), `ContactMessage` (intro and train times from `getContactContent()`, `content/contact.ts`) around `ContactForm` (client; rules in `lib/forms/contactRules.ts`, server action `lib/forms/contact.ts`).

**FAQ** (step 5): `/[locale]/faq`. Groups and question order in `config/faq.ts` (`OwnerFaq` reads the owners' list from there); texts in `faq.<group>.items.<key>`. `FaqHero` links to `#buying`, `#renting`, `#stays`, `#owners`; each `FaqGroup` is an `Accordion`; the page writes FAQPage JSON-LD (`faqJsonLd`) with every question.

**Legal** (step 5): `/[locale]/legal/[doc]` for the six documents in `config/legal.ts` (slug, message key, section keys) and `/legal/data-request`. `LegalDocument` is the frame (switch, contents, notice); `LegalSections` writes the numbered sections from `legalPage.docs.<key>.sections`. `DataRequestForm` (client; `lib/forms/dataRequestRules.ts`, `lib/forms/dataRequest.ts`).

**Thank you and 404** (step 5): `/[locale]/thank-you?form=` reads the form with `thankYouForm()` (`config/thankYou.ts`) and renders `ThankYou` (`noindex`). `[locale]/not-found.tsx` renders `NotFoundView` inside `SiteFrame`; `[locale]/[...rest]/page.tsx` calls `notFound()` for any unknown address.

**Home** (step 5): sections in `components/sections` take data as props; the page fetches through `lib/data`. Client components: `OfferShowcase`, `ChosenThisMonth`, `NewsletterForm` (and the layout's menu, language switcher, cookie notice). New client components must add their translation namespace to `clientMessagePaths`. Sections after the first and the footer use `content-visibility: auto` (`globals.scss`).

## 7. Data model (front end, mirrors the future API)

- **Listing (built today):** see `lib/data/schemas.ts`: also `features[]` (sea-view, pool, garden, terrace, parking, lift, air-con, furnished), `photoCount`, `hasVideo`, `visit {advisor, date}`, approximate `location {lat, lng}`, optional `plot`.
- **Listing (planned):** id, slug, ref (`RV-0412`), city (`tangier|marrakech|casablanca`), mode (`buy|rent|stay`, a home can have more than one offer), type (`apartment|villa|riad|penthouse|townhouse`), status (`available|under-offer|sold|rented`), price (MAD, whole number; per month for rent, per night for stays; or price on request), bedrooms, bathrooms, living area, plot, floor / floors, year built, condition, orientation, view, furnished, features[], amenities[], photos[] (src, alt per locale), floor plans, video, description per locale, approximate location, nearby places, advisor id, listedAt, featured, visitedBy + visitedAt; rent: deposit, charges included, minimum lease, available from; sale: syndic fees, title status; stay: max guests, beds layout, minimum nights, cleaning fee, check-in / out times, house rules, cancellation terms, booked dates.
- **City:** slug, name, intro, numbers, reasons, travel times, advisor.
- **Advisor:** id, name, role, languages, cities, WhatsApp, photo (placeholder).
- **Testimonial, FAQ item, legal document:** per locale, `placeholder: true` where invented.
- **Form payloads:** viewing, stay, property request, owner submission, contact, newsletter, data request (one zod schema each, shared with the API).

## 8. Backend plan (later, `apps/api`)

Express 5 + TypeScript, PostgreSQL (Docker Compose) + Prisma. Serves the same shapes as the demo repository. Form endpoints (email + WhatsApp link, honeypot, timing, per-IP limit). Short-stay availability and booking requests in one transaction with a price snapshot. Admin for listings, leads, stay requests, property requests and owner submissions. Later: saved searches and email alerts. The front end switches with `DATA_SOURCE=api` + `API_URL`.

## 9. Placeholders to replace before going live

The hero video (`config/media.ts`, a public YouTube video of Tangier), photos (openly licensed demo photos with credits in `docs/PHOTO-CREDITS.md`, CC BY and CC BY-SA ones need their credit shown if kept; replace with the agency's own), team portraits and names, testimonials, the founder quote on Find me a home, the owner quote, numbers and fees on List your property (`content/owners.ts`), statistics and city averages (`content/cities.ts`: numbers and travel times), the city texts' facts (wind, heat, traffic notes), the About story, signature and timeline (`content/about.ts`, `aboutPage`), train times (`content/contact.ts`), the FAQ answers' fees and rules, the six legal documents (`legalPage`, every [bracket]), fees (`[FEE]`, `[X]`), phone numbers, addresses, email domain, legal texts (must be written by a Moroccan lawyer, with the CNDP declaration number), trademark and domain clearance for "Riva".
