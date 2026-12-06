# Changelog

All notable changes, one entry per finished step. Format based on Keep a Changelog.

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
