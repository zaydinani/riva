# Changelog

All notable changes, one entry per finished step. Format based on Keep a Changelog.

## [Unreleased]

### Changed

- Just listed banner: a sharp photo of a riad courtyard (5120 px) for the restored riad, loaded at full width; it was a 1024 px photo requested at a third of the screen, so it looked blurry.
- Last photo of the home page (under the newsletter): summer at Dalia beach with Gibraltar across the Strait (4096 px), instead of the misty lighthouse.
- Desktop header: the nav is centred on the page (three-column layout: logo · nav · buttons); EN / FR left the bar and stay in the mobile menu and the footer.
- Header and mobile menu: Contact removed; "Talk to an advisor" opens the same page. The footer still lists Contact.
- Hero video: "Tangier, Morocco 4K Drone Tour" (`efeXhjo4nbQ`), muted and looping.
- Newsletter arch: the sea now covers the bottom half of the sun, which dips a little and comes back to the horizon.

## [0.14.1] — 2026-12-10 — Portraits

### Added

- Portraits for the four demo advisors (About team cards) and the six home page reviews: CC0 stock photos of models from StockSnap, credited in `docs/PHOTO-CREDITS.md`. A photo can now say which part stays in view when cropped (`focus`).

## [0.14.0] — 2026-12-10 — Photos, counters and polish

`npm run check` and all 333 unit tests pass; e2e and Lighthouse were not run.

### Added

- Demo photos in every photo spot (listing cards and pages, room gallery, map cards, home hero card, three ways, city heroes, About, Who we are, Why Riva, offices, owners, newsletter): 57 openly licensed photos (CC0, public domain, CC BY, CC BY-SA) linked from Wikimedia Commons, Flickr, rawpixel and the WordPress photo directory, picked to match each spot (`config/photos.ts`); credits in `docs/PHOTO-CREDITS.md`. Team and testimonial portraits stayed placeholders (added in 0.14.1).
- Numbers count up when they scroll into view (`CountUp`): home hero, owners hero, About hero, Who we are, city "homes listed". Prices and money figures don't. Screen readers get the final number only.
- Newsletter title: a small arch between the words, in evening colours over the Strait (sky, glow, setting sun, sea), with the sun slowly rising and sinking. Four new brand colours (`horizonSky`, `horizonGlow`, `horizonSun`, `horizonSea`).
- About, "We always / We never": an icon for each line in a square that fills white and lifts its icon on hover; a tick or cross by each group title.

### Changed

- Three ways: clicking a closed offer opens it in place; the offers keep their order 01 · 02 · 03, the closed ones as strips either side.
- Header: sticky. It slides away when you start scrolling, then comes back and stays on top (Midnight bar over the home hero).
- Current page link keeps its underline, thicker and drawn in on arrival; Buy, Rent and Short stays are now marked too (they differ only by `?mode=`).
- Owners, "Five steps, one advisor": the step numbers no longer tilt on hover; the number rises a little, its line turns solid and the text slides forward. Other sections keep the tilt.

## [0.13.0] — 2026-12-09 — Motion and hero video

Built without running the test suites, like step 5; `npm run check` passes and the touched component tests pass.

### Added

- Motion across the whole site: buttons fill from the reading side and press down, cards lift with a soft shadow and zoom their photo, links grow an underline and nudge their arrow, icons hop, inputs shake when invalid, checkboxes and radios spring, tabs and accordions slide their content in, the mobile menu staggers its links, the floating WhatsApp button ripples.
- Scroll reveal (`MotionObserver`): text, cards and photos below the fold rise in as they enter the screen, one after the other; the first section of each page and the header play their own entrance.
- Hero background video (`BackgroundVideo`): a muted YouTube loop (youtube-nocookie) behind the home hero, faded in once loaded; not loaded with reduced motion or data saver. The video id lives in `config/media.ts` (template value).
- Motion tokens (`--ease-spring`, `--duration-reveal`, `--hover-lift`, `--hover-zoom`, `--press-scale`, `--nudge`…) and mixins (`hover-raise`, `media-zoom`, `underline-grow`, `press`, `nudge-on-hover`, `accent-line`, `icon-card`, `icon-pop`, `link-motion`), global keyframes in `styles/_motion.scss`.

### Changed

- Arabic is switched off for now: the site serves `/en` and `/fr` only (`/ar` gives the 404). The Arabic texts and right-to-left styles stay in the code (`contentLocales`), so adding `'ar'` back to `routing.locales` brings it back.
- `TeamCard` and `OfficeCard` wrap their photo in a frame so it can zoom inside it; the hero video caption is no longer shown (it is the iframe's title).

## [0.12.0] — 2026-12-08 — Step 5: Contact, FAQ, Legal pages, Thank you, 404

Built without running tests, at the owner's request; tests come before merging.

### Added

- Contact page (`/[locale]/contact`): "Talk to a person" with WhatsApp, call and email cards; the three offices with photo, address, hours, phone, advisor, directions and WhatsApp; a message form (topic, name, phone, city, email, message, how to answer, consent) beside the train times between the cities.
- FAQ page (`/[locale]/faq`): Buying, Renting, Short stays and Owners (20 questions) with links to each group, FAQPage JSON-LD, and a WhatsApp / Find me a home ending.
- Legal pages (`/[locale]/legal/privacy`, `terms`, `stay-terms`, `cookies`, `accessibility`, `notice`): document switch, contents, a "template text" notice and numbered sections; data request form (`/legal/data-request`).
- Thank-you page (`/[locale]/thank-you?form=…`, `noindex`) with next steps for each form.
- The site's own 404 for every unknown address and every `notFound()`, in the visitor's language, with a small search and popular links.
- New helpers `faqJsonLd`, `thankYouForm`, `findLegalDoc`; content `content/contact.ts` (`getContactContent()`).
- Texts in English, French and Arabic; the new pages in the sitemap (not the thank-you page).

### Changed

- `OfficeCard` takes an optional photo, extra details and actions (long version for Contact).
- The owners' FAQ order moved to `config/faq.ts` (shared by List your property and the FAQ).

## [0.11.0] — 2026-12-08 — Step 5: About

### Added

- About page (`/[locale]/about`): hero "Homes in three cities, shown honestly" with four numbers and a photo; the story with the founder's signature; the rules we keep (midnight band, "We always" / "We never"); how we work (Buying / Renting / Short stay tabs, four steps each, an advisor bar with WhatsApp); the team (four cards with a WhatsApp button each); a few dates (2017 → 2026); the three offices with hours and directions; the two doors.
- Demo story and timeline as template content (`content/about.ts`, checked at load, `getAboutContent()`); texts in English, French and Arabic.
- `getAdvisors()`, `formatList()`.
- Components: `AboutHero`, `AboutStory`, `AboutRules`, `AboutProcess`, `AboutTeam`, `TeamCard`, `AboutTimeline`, `AboutOffices`, `OfficeCard`.
- Page in the sitemap and in the Lighthouse run; the footer's "Meet the team" and "How we work" links land on their sections.

### Changed

- Advisors are listed founder first (Yasmine, Omar, Salma, Karim).

## [0.10.0] — 2026-12-07 — Step 5: Cities

### Added

- City pages (`/[locale]/cities/tangier`, `/marrakech`, `/casablanca`): links between the three cities, hero "Living in <city>" with an intro, a button to the city's homes and a full-width photo; four numbers; what the city is good for (three cards and one honest note); three homes and a link to all of them; getting around (train, airport, the sea); the city's advisors with a WhatsApp button.
- City numbers and travel times as template content (`content/cities.ts`, checked at load, `getCityFacts()`); texts in English, French and Arabic.
- `getCityListings()`, `getCityAdvisors()`, `formatDuration()`; `AdvisorCard` takes an optional `roleLabel`.
- Components: `CityHero`, `CityNumbers`, `CityGoodFor`, `CityHomes`, `CityTravel`, `CityAdvisors`.
- Pages in the sitemap and in the Lighthouse run.
- The footer's Explore column links the three city pages.

### Changed

- Advisors use their full roadmap names (Yasmine El Amrani, Karim Tahiri) and list the cities they work in.

## [0.9.0] — 2026-12-07 — Step 5: List your property

### Added

- List your property page (`/[locale]/list-your-property`): hero "Sell or rent out your home" with four numbers and a button to the valuation; How it works (midnight band) with a Sell / Rent out / Short stays switch that changes the five steps and the fee box; What you get (six cards); an owner's quote; the free valuation form; the owners' questions with a link to the FAQ.
- Free valuation form: I want to (follows the switch, and moves it), city, type, living area, bedrooms (optional), address or area, name, phone, consent; no photo upload. Checked in the browser and on the server; a thank-you replaces the form; works without JavaScript.
- Server-action stub (`lib/forms/valuation.ts`, rules in `lib/forms/valuationRules.ts`): honeypot, 2 s timing check, nothing stored, only the intent, city and type logged.
- Owner numbers and fees as template content (`content/owners.ts`, checked at load, `getOwnerTerms()`); fees written per language with the new `formatPercent`.
- Owner questions written once under `faq.owners`, for this page and the coming FAQ page.
- Components: `OwnerHero`, `OwnerIntent` (shared choice), `OwnerHowItWorks`, `OwnerBenefits`, `OwnerQuote`, `OwnerValuation`, `OwnerFaq` (sections); `ValuationForm`, `ChoiceGroup` and `RequestThanks` (forms; the last two moved out of Find me a home).
- Page in the sitemap and in the Lighthouse run. Texts in English, French and Arabic.

### Changed

- `Button` keeps links to an anchor on the same page (`#valuation`) as plain links.

### Fixed

- Arabic quotes were slanted (the fonts have no italic); they now stand upright like the highlighted words.

## [0.8.0] — 2026-12-07 — Step 5: Find me a home

### Added

- Find me a home page (`/[locale]/find-a-home`): intro with "How it works" in four steps and a quote from the founder, then a request form in three steps (what → where and budget → how to reach you) and a review screen that lists every answer with an Edit button per step.
- Step 1: buy, rent or short stay, property types, bedrooms. Step 2: cities, a two-handle budget slider whose scale and label follow the offer (price, per month, per night), must-haves, timing. Step 3: name, phone or WhatsApp, optional email, answer language, notes, "send me new homes", consent.
- Each step is checked before the next one; errors show under the answer and focus moves to it. After sending, a thank-you replaces the form (what happens next, WhatsApp, "Browse homes now").
- Works without JavaScript: every step shows at once and one button sends the form.
- Server-action stub (`lib/forms/homeRequest.ts`) with the same rules as the browser (`lib/forms/homeRequestRules.ts`), honeypot and 2 s timing check; nothing is stored, only the offer, cities and timing are logged.
- Components: `HomeRequestForm` (forms, with `ChoiceGroup`, the three steps and the review), `HomeRequestIntro` (sections).
- `/find-a-home` in the sitemap and in the Lighthouse run. Texts in English, French and Arabic.

### Changed

- `PriceRange` can hide its histogram, take other field names and live outside a filter form.

### Fixed

- Clicking "Continue" on the last step could send the request at once, skipping the review (the same button element turned into the send button during the click).

## [0.7.0] — 2026-12-06 — Step 5: Property page

### Added

- Property page (`/[locale]/properties/[slug]`) in three variants: sale, rent and short stay. Gallery with a full-screen viewer, summary with price and facts, about, features, floor plans, location map with places nearby, advisor, similar homes, Share (share sheet on phones, copy link on computers).
- Sale and rent: "Book a viewing" (day, time, name, phone, WhatsApp) and "Send me the details" by email. Rent shows deposit, charges, minimum lease and available from.
- Short stay: two-month availability calendar, guests, price for the nights + cleaning, "Request to book", house rules and cancellation terms.
- Server-action stubs for the three requests (`lib/forms/propertyRequests.ts`), with honeypot and timing check; nothing is stored yet.
- Components: `ListingGallery`, `ListingSummary`, `ListingAbout`, `ListingAmenities`, `ListingFloorPlans`, `ListingLocation`, `AdvisorCard`, `ViewingRequest`, `BrochureRequest`, `StayBooking`, `StayCalendar`, `BookingCard`, `HouseRules`, `CancellationPolicy`, `SimilarHomes`, `PropertyBlock` (sections); `ContactFields`, `SpamGuard` (forms); `ShareButton` (ui).
- Booking rules in `lib/booking` (stay dates, viewing slots, shop day); page content per home in `src/content/listingDetails.ts` (description, amenities, nearby places, lease or stay rules) and advisors in `src/content/advisors.ts`.
- SEO: metadata per home, `noindex` for sold or rented homes, BreadcrumbList + RealEstateListing JSON-LD, every home in the sitemap.
- Texts in English, French and Arabic. Tests: unit tests for the rules, the requests and every new component; e2e for the three variants, gallery, share, forms, calendar, axe and no sideways scroll.

### Changed

- Cards count photos from the gallery (cover + gallery) instead of a separate number.
- `ImagePlaceholder` can put its caption at the top.

### Fixed

- The Properties error page showed raw translation keys.

## [0.6.0] — 2026-12-06 — Step 5: Properties

### Added

- Properties page (`/[locale]/properties`): title that follows the choices, All / Buy / Rent / Short stay tabs with counts, city buttons, property type tiles, side filters (price histogram with two handles, bedrooms, bathrooms, living area, features, listed within, hide under offer), removable chips, sort, grid / map view, "Show more homes", empty state, loading and error states.
- Map view with real map tiles: Leaflet 1.9.4 + OpenStreetMap, price pins, list and selected home.
- Filters in the URL (`lib/data/listingQuery.ts`), search in `lib/data/listings.ts`; the home search form lands on the same filters.
- Components: `ListingsHeader`, `ListingFilters`, `ListingsToolbar`, `ListingResults`, `ListingCard`, `ListingMap` (sections); `ChoiceTile`, `FilterField`, `PriceRange`, `ListingFilterForm` (forms); `FilterPanel` (ui).
- Demo content: 12 homes (5 new), with features, photo counts, video flag, who visited them and an approximate location.
- SEO: offer and city pages indexed, other filter combinations `noindex`; BreadcrumbList JSON-LD; `/properties` in the sitemap.
- Texts in English, French and Arabic.
- Tests: unit tests for the URL filters, the search and each new component; e2e for filters, chips, empty state, paging, map, phone filter sheet, indexing, axe and no sideways scroll.

### Changed

- `furnished` is now one of a listing's features; `Button` links can keep the scroll position; `RemovableChip` can be a link.

## [0.5.0] — 2026-12-06 — Step 5: Home

### Added

- Home page with 12 sections: hero with search, who we are, why Riva, buy / rent / stay showcase, chosen this month (with floor plans), just listed, stays by city, testimonials, FAQ, two doors (owners and seekers), newsletter.
- Section components in `components/sections`, `FloorPlan` in `components/ui`, `NewsletterForm` in `components/forms`, `SiteFrame` in `components/layout`.
- Demo content (`src/content`) and the data layer (`lib/data`: listings, agency numbers, zod schemas).
- Newsletter server action stub with honeypot and timing check.
- SEO: canonical, hreflang, Open Graph, JSON-LD (RealEstateAgent, WebSite), sitemap, robots, favicon and Apple icon.
- Home texts in English, French and Arabic.
- Tests: unit tests for every section, the form, data helpers and client messages; e2e for the home (sections, SEO tags, search, switches, newsletter, axe, no sideways scroll).

### Changed

- Route groups `(home)` and `(site)` share `SiteFrame`; pages are indexable; the setup page is removed and `/kit` moved.
- Browser gets only the translation namespaces it needs; logo and language links are not prefetched; sections below the fold are laid out when they come near the screen.
- Lighthouse: SEO must be 100, 3 runs per page.

## [0.4.0] — 2026-12-06 — Step 4: header, footer and layout

### Added

- Layout components: `SkipLink`, `Header` (default and over-the-hero versions), `MobileMenu`, `LanguageSwitcher`, `Footer`, `WhatsAppButton`, `CookieBanner`.
- Footer social links (Instagram, Facebook, LinkedIn) under Contact.
- Every page now has the skip link, header, one `<main id="main">`, footer, floating WhatsApp button and cookie notice.
- Link lists in `src/config/navigation.ts`; `lib/contact/whatsapp.ts` (wa.me links) and `lib/consent/consent.ts` (cookie answer).
- Header, menu, footer and cookie texts in English, French and Arabic.
- `Shoreline` variant `wide`; `brand.config.ts` fields `identity.legalName` and `contact.whatsappDisplay`.
- `npm run lighthouse` (`@lhci/cli`): mobile scores for /en, /fr and /ar.
- Tests: unit tests for each layout component and the link/WhatsApp helpers; e2e for the skip link, keyboard order, phone menu, language switch, WhatsApp side in LTR/RTL, cookie notice, axe and no sideways scroll at 360/768/1440 in each language.

### Changed

- The setup and kit pages render inside the layout's `<main>`; the kit shows the header over a dark photo area.
- Playwright starts with an answered cookie notice.

## [0.3.0] — 2026-12-06 — Step 3: component kit

### Added

- UI components: Button, Tag, StatusTag, Eyebrow, Heading, Logo, Shoreline, Icon, VisuallyHidden, SegmentedControl, FilterChip, RemovableChip, Switch, Accordion, Tabs, Breadcrumbs, Skeleton, EmptyState, Alert, Price, ImagePlaceholder.
- Form components: Field, TextField, TextAreaField, SelectField, Checkbox, RadioGroup.
- `lib/format`: money in MAD, numbers, m², dates and times in the Casablanca time zone.
- Shared UI text in English, French and Arabic (statuses, prices, modes, property types, cities, plurals).
- Hidden `/kit` page in every language with all components and states.
- Tests: 27 component and format test files; e2e for the kit (axe, 360/768/1440 without sideways scroll, segmented control, chips, switch, tabs in RTL, accordion).

### Changed

- ESLint allows `_`-prefixed unused names; Vitest inlines `next-intl`.

## [0.2.0] — 2026-12-06 — Step 2: brand, tokens, fonts and languages

### Added

- `src/brand.config.ts`, the one brand file: identity (wordmark, logo line, shoreline), light colours, fonts, shape, contact placeholders, time zone, currency; generates the CSS custom properties and font classes.
- `src/styles`: layout tokens (spacing, type scale, container, motion), global styles (reset, focus ring, reduced motion, Arabic line height) and SCSS helpers (`color()`, `space()`, `text-size()`, `font()`, `radius()`, `line()`, `shadow()`, `z()`, `mq()`, `on-hover`, `motion-safe`, `focus-ring`, `touch-target`, `container`, `eyebrow`, `heading`…).
- Self-hosted fonts: Newsreader and Manrope; Noto Naskh Arabic and Noto Sans Arabic only on `/ar`.
- English, French and Arabic with next-intl: `/en`, `/fr`, `/ar` (right to left), typed messages, browser-language redirect from `/`.
- Tests: brand variables, colour contrast, SCSS colour list, message keys in all languages, routing; e2e for redirects, `lang`/`dir`, fonts and axe on each language.

### Changed

- The temporary page moved to `/[locale]` and shows the heading style and the shoreline.

## [0.1.0] — 2026-12-06 — Step 1: repo and workspaces setup

### Added

- npm workspaces monorepo: `apps/web` (Next.js 16.5, React 19.3, TypeScript 5.9 strict) and `apps/api` (placeholder README for the Express + Prisma + PostgreSQL backend).
- Configs: ESLint (Next.js flat config, `no-explicit-any` as an error), Prettier, `.editorconfig`, `.gitattributes` (LF), `.gitignore`, `.nvmrc`, shared `tsconfig.base.json`.
- `apps/web/.env.example` and zod validation of the environment (`DATA_SOURCE`, `NEXT_PUBLIC_SITE_URL`, `API_URL`).
- Scripts: `dev`, `build`, `start`, `check` (TypeScript + ESLint + Prettier + brand check), `check:brand`, `format`, `test`, `e2e`.
- `scripts/check-brand.mjs`: fails on raw colours, font names and px radii outside `brand.config.ts`.
- Vitest with jsdom and Testing Library; Playwright with axe against a production build; first tests (environment validation, smoke page).
- `roadmap/`: the four planning files, updated to the approved design (three cities, no neighbourhoods, no arch, no land).
- Docs: `README.md`, `docs/PROJECT.md`, `docs/PROGRESS.md`, `docs/DECISIONS.md`.
