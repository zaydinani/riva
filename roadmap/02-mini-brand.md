# 02 — Mini Brand: Riva

> Fictional client brand for the Riva case study. Not Altio's brand — no Altio blue, no Plus Jakarta Sans / Inter.
> Status: CONFIRMED by owner, 2026-12-01 (pipeline step 2). Accent Midnight for now — may be revisited. **Updated 2026-12-06 to match the approved design:** no arch, three cities.

## 1. Name

- **Riva** — "shore". The agency started in Tangier, on the Strait; its homes in Tangier, Marrakech and Casablanca sit between the sea, the city and the mountains.
- Wordmark: **RIVA** · lock-up: *Riva — homes in Morocco*
- Clearance (owner task): trademark search (OMPIC Morocco) + domain.

## 2. Essence

**A small agency that presents every home like a high-end one.**
Three words: **TRUSTED · REFINED · LOCAL**

- Trusted: facts first (m², rooms, price), true statuses, fees shown upfront, real answers on WhatsApp.
- Refined: white space, sharp lines, a serif voice, restraint — premium without saying "luxury".
- Local: the three cities named, sea and city light, terraces and white walls in every photo choice.

From a 700,000 MAD first apartment to a villa by the sea — same care, same presentation.

## 3. Palette

White page, near-black ink, one accent: **Midnight** (very deep navy). Status colours are functional, never decorative.

### Light (default)

| Token | Hex | Use |
|---|---|---|
| `page` | `#ffffff` | Background (pure white) |
| `surface` | `#f7f7f5` | Soft panels, filter bar, footer band |
| `text` | `#141414` | Body + headings (ink) |
| `muted` | `#62605b` | Secondary text, meta |
| `border` | `#e8e6e1` | Lines, dividers, card outlines |
| `accent` | `#1c2b3a` | Midnight — primary buttons, links, active filters, italic keyword |
| `accentHover` | `#2c4157` | Hover / pressed |
| `onAccent` | `#ffffff` | Text on Midnight buttons |
| `statusAvailable` | = `accent` | Available |
| `statusOffer` | `#8a5a00` | Under offer |
| `statusClosed` | `#8a3b2e` | Sold / rented / booked |

### Dark (dropped — light only, owner 2026-12-06; kept for reference)

| Token | Hex |
|---|---|
| `page` | `#0e1217` |
| `surface` | `#161b21` |
| `text` | `#eeeeec` |
| `muted` | `#a6a49f` |
| `border` | `#2a2f36` |
| `accent` | `#b9c8da` (Midnight lifted to a pale steel blue so it reads on dark) |
| `accentHover` | `#d6e0ec` |
| `onAccent` | `#0e1217` |
| `statusOffer` | `#e0b25c` |
| `statusClosed` | `#e08b78` |

### WCAG AA check (contrast ratios)

| Pair | Light (page / surface) | Dark (page / surface) |
|---|---|---|
| text | 18.42 / 17.17 | 16.17 / 14.90 |
| muted | 6.28 / 5.86 | 7.55 / 6.95 |
| accent | 14.42 / 13.45 | 11.04 / 10.17 |
| accentHover | 10.50 / 9.78 | 14.08 / 12.97 |
| statusOffer | 5.93 / 5.53 | 9.57 / 8.82 |
| statusClosed | 7.65 / 7.13 | 7.28 / 6.71 |
| onAccent on accent | 14.42 | 11.04 |

All pairs pass AA (≥4.5:1). Status is never shown by colour alone — always with a text label.

## 4. Typography

| Role | Font | Notes |
|---|---|---|
| Display (H1–H3, listing titles) | **Newsreader** | Editorial serif — the premium voice. |
| Text (body, UI, filters, prices, numbers) | **Manrope** | Clean, very readable on phones, good numerals for m² / rooms / MAD. |
| Arabic (on /ar only) | **Noto Naskh Arabic** (display) + **Noto Sans Arabic** (text) | Loaded only on /ar. |

- Self-hosted with `next/font`.
- One *italic* keyword per H1/H2, in Midnight (e.g. "Homes across *Morocco*").
- Eyebrows: small uppercase Manrope, wide letter-spacing (0.2em).
- Numbers (m², price, rooms, nights) always in Manrope with tabular figures.

## 5. Shape language

- **Sharp corners everywhere: radius 0** — cards, buttons, inputs, filter chips, status tags, modals, images.
- Status tags: small uppercase labels with a 1px border (no pills).
- Thin 1px borders instead of shadows; one soft shadow level for hover/raised only.
- **No arch and no curves** in frames: every image is a plain rectangle (the arch was dropped — owner, 2026-12-06). The shoreline line is the only curved drawing.
- Wide horizontal layouts that echo a horizon line; generous white space between sections.

## 6. Signature motif — the shoreline line

A single **hand-drawn line**: it starts as a soft wave (the Strait), rises into a row of Tangier rooftops, then flattens back out. One stroke, 1.5px, Midnight, drawn in SVG.

Used in exactly these places:
1. **Hero** — along the bottom edge of the hero, drawn in on load (reduced motion = shown static).
2. **Section dividers** — a short segment between major home sections.
3. **No-results state** on Properties — the line, flat, with a link to "Find me a home".
4. **404** — the line breaks off mid-stroke.
5. **Footer** — the full line across the top of the footer.
6. **Logo** — a short piece of the line is part of the monogram and sits under the RIVA wordmark (see §9).

## 7. Photo style

- Bright natural daylight, crisp whites, Moroccan coast and city feel (Tangier, Marrakech, Casablanca): terraces, sea views, white walls, tiled floors, wood and linen.
- Interiors shot wide and level; no fisheye, no heavy HDR. Same calm grade across every listing, so a mid-range apartment and a villa look like one collection.
- **Property photos: no people**, no plates, no logos.
- **Team + testimonial portraits:** stock, neutral background, natural light, same square head-and-shoulders crop. Marked as placeholders.
- Fixed ratios: listing cards 4:3, gallery 3:2, listing cards on Properties 3:2, hero 16:9 full-bleed, portraits 1:1.

## 8. Voice

Confident, calm, precise. Short active sentences. Numbers over adjectives. Buttons are verbs. Polite and warm, never pushy.

**Sample (EN):**
> Sea-view apartment in Casablanca. 128 m², 3 bedrooms, 4th floor, lift. 1,650,000 MAD. Viewings this week — ask your advisor.

> Furnished 2-bedroom near the beach. Sleeps 4. 850 MAD / night, cleaning included. Minimum 2 nights.

**Sample buttons:** Search homes · Request a viewing · Request a stay · Message on WhatsApp · Find me a home · List your property

**Banned words:** luxury, luxurious, dream home, exclusive, stunning, breathtaking, once-in-a-lifetime, hurry, don't miss out, unbeatable, revolutionary, seamless, unlock.

FR written natively (not translated word-for-word); AR RTL-ready.

## 9. Logo direction

- **Wordmark:** RIVA in Newsreader, medium weight, slightly opened letter-spacing, in ink, with a short shoreline stroke beneath it.
- **Monogram (favicon, watermark):** a lowercase *r* whose tail flows into a short piece of the shoreline line.
- Single colour: ink on light, `text` on dark; Midnight only for the shoreline stroke.

## 10. Swap test

- Hide the logo and drop in Wildbloom's copy → the shoreline line, white + Midnight palette, sharp edges and fact-first listing layout should still read as "real estate in Morocco", not a flower shop.
- Layout rhythm must differ from Wildbloom (checked in the design round).

## 11. One file to change the whole brand

Everything in this document lives in **one file**: `src/brand.config.ts`. Changing a value there changes it across the whole site — no hunting through components.

It holds:
- **Identity:** name, tagline, logo + monogram SVG, shoreline path
- **Colours:** every light token above (light theme only)
- **Fonts:** display, text and Arabic families (the `next/font` calls live in this file)
- **Shape:** radius (0), border width, the one shadow
- **Contact:** phone, WhatsApp, email, address, hours, socials (owner tasks — placeholders until then)

How it flows: `brand.config.ts` → generated CSS custom properties on `<html>` (light only) → SCSS helpers (`color()`, `radius()` …) read only those variables. Components never contain a raw colour, font or radius.
`npm run check` fails if a raw hex, px radius or font name appears outside `brand.config.ts`.

## 12. Decisions log

- [x] No dark mode on this template — light theme only — owner, 2026-12-06

- [x] White page background (#ffffff) — owner, 2026-12-01
- [x] Accent: Midnight #1c2b3a (for now; may revisit) — owner, 2026-12-01
- [x] Sharp corners everywhere (radius 0), arch frame the only curve — owner, 2026-12-01 (arch later dropped, see below)
- [x] No arch anywhere; three cities instead of Tangier only — owner, 2026-12-06
- [x] Premium / high-end presentation, trusted and approachable — owner, 2026-12-01
- [x] Fonts: Newsreader + Manrope (+ Noto Naskh / Noto Sans Arabic) — owner, 2026-12-01
- [x] Whole brand editable from one file (`src/brand.config.ts`) — owner, 2026-12-01
- [x] Shoreline line as the one signature motif, also used in the logo — owner, 2026-12-01
