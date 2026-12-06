# 03 — Site Map & Pages: Riva

> Status: CONFIRMED by owner, 2026-12-01 (pipeline step 4). **Updated 2026-12-06 to match the approved design** (three cities, no neighbourhoods, no arch, no land).
> Inputs: 01 (confirmed) · 02 (confirmed) · design/brief-and-moodboard.md (confirmed) · approved design canvas (2026-12-06).
> Every route lives under `/[locale]` → `/en`, `/fr`, `/ar` (RTL). Slugs stay in English in all languages (simpler for v1).

## 1. Site map

```
/                                   Home
/properties                         Properties (all listings + filters)
  ?mode=all|buy|rent|stay           All (default) / Buy / Long-term rent / Short stay
  ?city=tangier|marrakech|casablanca
  ?view=grid|map
/properties/[slug]                  Property page (sale, rent or stay variant)
/find-a-home                        Find me a home (3-step property request form)
/list-your-property                 List your property (sell / rent out / short stays + free valuation form)
/cities/[slug]                      One city page: tangier · marrakech · casablanca (+ its listings)
/about                              About (story, rules, process, team, timeline, offices)
/contact                            Contact (quick contact, three offices, form)
/faq                                FAQ (questions grouped: Buying · Renting · Short stays · Owners)
/legal/privacy                      Privacy policy
/legal/terms                        Terms of use
/legal/stay-terms                   Short-stay terms & house rules template
/legal/cookies                      Cookie policy (+ consent banner site-wide)
/legal/accessibility                Accessibility statement
/legal/notice                       Legal notice (mentions légales)
/legal/data-request                 Data request form
/thank-you                          Shared success page after any form (?form=viewing|stay|request|owner|contact)
/404                                Not found
```

No neighbourhood pages and no neighbourhood filter anywhere (owner, 2026-12-06). The city is the only place filter.

## 2. Navigation

**Header (desktop, light version on inner pages, white over the video on home):** RIVA logo · Buy · Rent · Short stays · About · Contact · EN/FR/AR · List your property · [Talk to an advisor] button
**Header (mobile):** logo · WhatsApp icon · menu. Menu = same links + language.
**Floating:** WhatsApp button on every page (on property pages it pre-fills the reference).

**Footer (rich; as built in step 4 from the approved design: no newsletter; socials in the Contact column, see `docs/DECISIONS.md`):** full shoreline line · logo + one-line promise ("Homes in Tangier, Marrakech and Casablanca, presented with care.") · Explore (Buy, Rent, Short stays, New listings, FAQ) · Agency (About, Contact, Find me a home, List your property) · Contact (office addresses for the three cities, WhatsApp, phone, email, hours) · Newsletter (email + consent checkbox) · Socials · Legal links · Language · © year.

## 3. Pages and their sections

### Home (approved design, 2026-12-06)
1. Hero — video background ("Watch the film · 20 s", owner exception to the playbook's no-video-hero rule), eyebrow "Tangier · Marrakech · Casablanca", H1 "Homes across *Morocco*", subline, stats (homes listed today, 3 cities we cover, time to confirm a stay — template values), featured listing card, search bar (Looking for · City · Budget · Search, with Buy / Rent / Short stay), shoreline wave at the bottom edge
2. Who we are — heading, paragraph, stats (founded 2017, homes listed, viewing days, languages), team photo, "Meet the team →"
3. Why people choose Riva — dark band, photo collage, points 01–04 (every home visited, prices in writing, one advisor, four languages)
4. Three ways to find a *home* — sale / long-term rent / short stays
5. Chosen this month — listing selector + detail panel with floor plans, "Book a viewing"
6. Just listed — large banner of the newest listing with a "New listing" tag (restored riad, Marrakech)
7. Stay in three *cities* — row of 3 short-stay cards (Tangier, Marrakech, Casablanca) with nightly prices
8. Testimonials — 6 placeholder reviews (Moroccan names, contexts name the city)
9. FAQ — accordion, link → /faq
10. Two doors — Find me a home (midnight) / List your property (soft grey)
11. Newsletter — "Find your *home* in Morocco", email + consent (no arch)
12. Footer — full shoreline, columns, legal links

### Properties
- Title follows the choices: "Homes in *Morocco*" → "Homes for sale in *Marrakech*" etc.
- Mode tabs with counts: **All** (default, always first) · Buy · Rent · Short stay
- City buttons: All cities · Tangier · Marrakech · Casablanca
- Property type buttons along the top (replace the search bar): All types · Apartment · Villa · Riad · Penthouse · Townhouse (icons). **No land.**
- Filter panel (left): price (MAD; label changes: per month for rent, per night for stays) with histogram · bedrooms · bathrooms · living area (m²) · features (sea view, pool, garden, terrace, parking, lift, air con, furnished) · listed (any / 7 / 30 days) · "Hide homes under offer" switch · Clear all · Show N homes
- Active filters as removable chips, result title + count, sort (newest / price low–high / high–low / largest)
- Cards **2 per row, large**: photo 3:2 with status tag (Available / Under offer / New listing), save heart, photo count + video badge; city · deal type + reference; serif title; price (+ per m², or "/ month" / "/ night" with a note); facts with icons (guests for stays, bed, bath, m², plot); up to 4 feature chips; "Visited by <advisor>, <date>"
- Grid ↔ map toggle. Map view: price pins on a simple map of the three cities, list beside it, selected home card on the map
- Cards show a **New** tag when listed in the last 14 days (computed from `listedAt`, never set by hand) and a **Featured** tag when the agency marks it
- Filters kept in the URL; mobile = filters in a bottom sheet
- States: loading (skeletons), no results (shoreline + "Clear all filters" + link to Find me a home), error
- Bottom strip (midnight): "New homes like these, *first*" + Save this search

### Property page — one template, three variants
- Shared: breadcrumb (Home / Buy / City / title) · save + share · gallery (big photo + 4, video tour, floor plans, "All N photos") · header (title with italic word, city, ref, status, price) · key facts bar with icons · about this home · features grouped with icons · floor plans · location (approximate map + nearby places with distances) · advisor card · WhatsApp · similar homes (3)
- **Sale:** price per m², syndic fees, title status · sticky "Request a viewing" card (day + time chips)
- **Long-term rent:** monthly rent, deposit, charges included, minimum lease, available from · "Request a viewing"
- **Short stay** (approved Stay design): price / night, facts (guests, bedrooms, bathrooms, m², pool, minimum stay), what's included (icons), two-month availability calendar (pick check-in / check-out, booked days crossed out, 2-night minimum), house rules, where it is, cancellation terms · sticky "Request to book" card (dates, guests stepper, nights × price + cleaning = total, WhatsApp the advisor, "You pay nothing now") · other places to stay
- States: sold / rented / unavailable dates shown honestly, gallery loading, 404 for removed listings

### Find me a home
Left: intro "Tell us what you *need*", four "how it works" steps, founder quote. Right: 3-step form with progress — 1. What (buy / rent / short stay tiles, types, bedrooms) · 2. Where and budget (city tiles, budget — label follows the mode, must-haves, timing) · 3. How to reach you (name, phone/WhatsApp, email, language, notes, new-listings opt-in, consent) → summary → /thank-you

### List your property
Hero "Sell or rent out your *home*" + stats · How it works (midnight) with a Sell / Rent out / Short stays switch: 5 steps + fee box change with it · What you get (6 icon cards) · owner quote · free valuation form (I want to · city · type · size · bedrooms · address · name · phone · consent; no photo upload) · owner FAQ → /thank-you

### Cities (`/cities/[slug]`)
One template for Tangier, Marrakech, Casablanca (switch between them at the top): full-width photo hero "Living in *<city>*" + intro · numbers (homes listed, average price per m², average rent, short stays from — template values) · "What <city> is good for" (3 icon cards + an honest note) · Homes in <city> (3 cards + link to the filtered Properties page) · Getting around (train, airport, coast) · the city's advisor card

### About
Hero "Homes in three cities, shown *honestly*" (rectangular photo, no arch) · numbers · story "Started on one *street*" · rules (midnight: what we always do / never do) · our process (Buying / Renting / Short stay tabs, 4 icon steps each, advisor bar) · team (4 advisors: photo, name, role, languages, WhatsApp) · timeline · visit the offices · two doors

### Contact
Hero "Talk to a *person*" · WhatsApp / call / email cards · three office cards (photo, address, hours, phone, advisor, directions, WhatsApp) · message form (topic chips, name, city, phone, email, message, how should we answer, consent) + "between our cities" train times

### FAQ
- Tabs or anchors: Buying · Renting · Short stays · Owners
- Accordion questions (template text), e.g. fees to visit, documents to buy as an MRE or foreigner, deposit and contract for long-term rent, how a stay request is confirmed, cleaning fee and check-in, how owners list a property
- FAQPage JSON-LD for Google
- End CTA: WhatsApp + "Find me a home"
- Property pages show 3–4 FAQs matching their variant (sale / rent / stay)

### Legal set
All bracketed template text with a visible "replace before going live" notice (approved design: document switch, contents list on the side, numbered sections). Cookie banner site-wide (no analytics before consent).

### Thank you · 404
- Thank you: confirmation per form type, what happens next, WhatsApp link, back to properties
- 404: "This page has *moved*", big 404 with the shoreline line, search bar, back home / ask an advisor, four links (Buy, Rent, Short stays, Find me a home)

## 4. Forms summary

| Form | Where | Key fields | Goes to |
|---|---|---|---|
| Viewing request | Property page (sale / rent) | day + time preference, name, phone/WhatsApp, message | stub now → Express API later (email + WhatsApp link) |
| Stay request | Property page (stay) | check-in, check-out, guests, name, phone, message | same |
| Find me a home | /find-a-home | mode, types, cities, budget, bedrooms, must-haves, timing, contact | same |
| List your property | /list-your-property | mode, city, type, size, bedrooms, address, contact | same |
| Contact | /contact | topic, city, message, preferred answer channel | same |
| Newsletter | Home (section 11) | email + consent | same (list later) |
| Data request | /legal/data-request | request type, email | same |

All forms: one zod schema client + server, honeypot + timing + per-IP limit, consent checkbox, success → /thank-you.

## 5. Shared component kit (build first)

Header · MobileMenu · Accordion (FAQ) · Footer · WhatsAppButton · LanguageSwitch · Button · Input / Select / Textarea · Segmented control · Tile (icon choice) · DateRange calendar / GuestPicker · FilterChip · Switch · StatusTag · PropertyCard (sale / rent / stay) · MapView + price pin · FactsBar · AmenityList · Gallery · MapEmbed (approximate area) · AdvisorCard · TestimonialCard · CityCard · StatBlock · SectionHeader (eyebrow + serif title + italic word) · ShorelineLine · Skeleton · EmptyState · CookieBanner · Breadcrumbs · Stepper (multi-step form)

## 6. Demo content (all placeholders, marked)

- ~18 listings across the three cities: 8 for sale (mostly apartments, 2 villas, 1 penthouse, 1 riad) · 4 long-term rentals · 6 short stays. No land.
- 3 cities · 4 advisors (Yasmine El Amrani, Omar Benali, Salma Idrissi, Karim Tahiri) · 6 testimonials · ~16 FAQs (4 per group)

## 7. Decisions log
- [x] Site map and routes — owner, 2026-12-01
- [x] English slugs in all languages for v1 — owner, 2026-12-01
- [x] Demo content amounts — owner, 2026-12-01
- [x] Guides removed; FAQ page + FAQ section on home and property pages instead — owner, 2026-12-01
- [x] No favourites, recently viewed or compare — owner, 2026-12-01
- [x] Video hero kept (exception to playbook) and hero stats kept as template values for now — owner, 2026-12-06
- [x] No dark mode — light theme only — owner, 2026-12-06
- [x] "New" tag on cards (auto, listed ≤14 days) + "Featured" tag — owner, 2026-12-01
- [x] Three cities (Tangier, Marrakech, Casablanca) instead of Tangier only — owner, 2026-12-06
- [x] Neighbourhoods removed everywhere (pages, filter, nav, copy); `/neighbourhoods` replaced by `/cities/[slug]` — owner, 2026-12-06
- [x] Home page order follows the approved design (12 sections, see §3); "Know the street" section removed — owner, 2026-12-06
- [x] Properties: "All" tab first and active by default, type buttons on top instead of a search bar, city buttons, 2 large cards per row, map view — owner, 2026-12-06
- [x] Land stays out (no land listings, no Land type button) — owner, 2026-12-06
