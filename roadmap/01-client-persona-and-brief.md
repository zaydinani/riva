# 01 — Client Persona & Brief

> Fictional case study. This client does not exist. All names, numbers and details are invented for the template.
> Status: CONFIRMED by owner, 2026-12-01 (pipeline step 1) — positioning updated to premium presentation, 2026-12-01. **Updated 2026-12-06 to match the approved design:** three cities, no neighbourhoods, four advisors, no land.

## 1. The case study

A small real estate agency founded in Tangier, now also in Marrakech and Casablanca, asks Altio for **Pack P3**: a full multilingual website that makes them look as professional and high-end as the biggest agencies — while still feeling trusted and approachable. Their homes range from nice everyday apartments to high-end villas; every one is presented with the same care.

**Positioning:** small agency, premium presentation. **Trusted and impressive at the same time.**

- **Working name:** Riva *("shore" — the agency started on the Strait in Tangier. Short, works in EN/FR/AR. Trademark + domain clearance still needed.)*
- **Founded:** 2017 (fictional)
- **Team:** 4 advisors, shown on About with made-up Moroccan names, roles and stock portrait photos (all marked as placeholders): Yasmine El Amrani (founder, sales — Tangier and Casablanca), Omar Benali (sales — Marrakech), Salma Idrissi (short stays — all three cities), Karim Tahiri (rentals — Casablanca).
- **Offices:** one street-level office in each city — Tangier (the first, since 2017), Marrakech, Casablanca (addresses = bracketed template text).
- **Hours:** Mon–Fri 9:30–19:00, Sat 10:00–14:00, Sunday viewings by appointment (template text).

## 2. What the agency does

| Service | Share of business | On the site |
|---|---|---|
| Sales — apartments, villas, penthouses, riads, townhouses | ~55% | Properties page, listing pages, viewing requests |
| Long-term rentals — furnished / unfurnished apartments and villas | ~15% | Same Properties page, "rent" filter |
| Short stays (daily rentals) — furnished apartments and villas | ~30% | Same Properties page, "short stay" filter; stay request form (no instant booking in v1) |
| Property requests (buyers / tenants) | Lead source | "Find me a home" form — visitors describe what they're looking for, the agency searches for them |
| Owner submissions (sell or rent out) | Lead source | "List your property" page — owners send their property to the agency |

A single property can be for sale **and** for rent at the same time.

### Price ranges (fictional, realistic for the three cities)

| | Sale | Long-term rent | Short stay |
|---|---|---|---|
| Apartments | ~600,000 – 2,500,000 MAD | ~4,000 – 12,000 MAD / month | ~500 – 1,500 MAD / night |
| Villas / penthouses / riads / townhouses | ~2,500,000 – 8,000,000 MAD | ~12,000 – 30,000 MAD / month | ~1,500 – 4,000 MAD / night |

Demo listings should cover the whole range — most of them nice mid-range apartments, a few high-end villas as highlights.

## 3. Who visits the site

**A. The local buyer — Yassine, 34, Tangier**
Engineer, buying his first nice apartment with a bank loan. Browses on his phone at night.
Needs: real prices in MAD, honest photos, context about the city and the street, fast WhatsApp contact.
Fear: wasting visits on listings that are already gone or not as shown.

**B. The upmarket buyer — Karim, 48, Tangier / Casablanca**
Business owner, buying a sea-view villa for the family. Short on time, used to good service.
Needs: exact facts, floor plans, a viewing at a time that suits him, a professional advisor.
Fear: dealing with a pushy or careless agent.

**C. The MRE buyer — Salma, 44, Paris**
Moroccan living abroad, buying an apartment for summers and later retirement. Buys remotely.
Needs: French first, full detail before flying in, someone who answers on WhatsApp across time zones.
Fear: being overcharged or handled carelessly because she isn't there.

**D. The foreign tenant — Daniel, 33, relocating for work at Tanger Med**
Needs a furnished long-term rental, reads English only.
Needs: clear monthly rent, what's included, deposit terms, available-from date.
Fear: hidden fees and homes that don't match the photos.

**E. The short-stay guest — Nadia, 31, Rabat**
Coming to Tangier or Marrakech for a week in summer with her family, or for a long weekend.
Needs: nightly price, real photos, number of guests, check-in details, quick confirmation on WhatsApp.
Fear: a place that doesn't match the photos, or hidden cleaning fees.

**F. The owner — Hajj Abdelkader, 62, Tangier**
Owns 2 apartments, wants to sell one and rent the other (long-term or short stays).
Needs: a simple way to send his property to the agency and get a call back.
Fear: an agency that lists badly and disappears.

## 4. Goals of the site

1. **Viewing requests** on listings for sale / long-term rent, and **stay requests** for short stays (main conversions).
2. **Property requests** — visitors who don't find a match describe what they want.
3. **Owner submissions** — properties sent to the agency to sell or rent.
4. **WhatsApp conversations** started from a listing, with the listing reference pre-filled.
5. Look **professional and high-end at first glance**, on a phone — while staying clear and approachable.

## 5. Value promise (draft)

> Homes in Tangier, Marrakech and Casablanca, presented with care — from your first apartment to a villa by the sea.

The first screen proves this: one promise, search as the primary action, an early trust signal, a WhatsApp fallback.

## 6. Trust & honesty rules for this template

- Listing status is always shown: **available / under offer / sold / rented**. Only true states.
- No fake urgency ("5 people viewing").
- Testimonials section with made-up reviews (Moroccan names for local clients), flagged `placeholder: true` in content so a buyer must replace them before going live.
- Prices in **MAD only**, stored as integer minor units. "Price on request" supported.
- Fees and deposits explained in plain words where they apply (template text).
- Photos: free-licence, no plates or agency logos; property photos without people; team and testimonial portraits allowed as stock placeholders. All marked as placeholders in the sold version.
- The site never calls itself "luxury" — the design, photos and restraint carry the premium feel.

## 7. Languages & market

- EN source, FR written natively, AR RTL-ready from day one.
- Currency: MAD only.
- Dates in Africa/Casablanca.

## 8. Scope — v1 (static first)

**In:** Home (with testimonials) · Properties (all listings + filters, grid + map) · Property detail · Find me a home (property request) · Cities (one page per city) · List your property (owner submission) · About (story + team) · Contact · FAQ · Full legal set · 404 · Rich footer.

**Properties page filters:** all / buy / rent / short stay (All first, default) · city (Tangier, Marrakech, Casablanca) · type buttons on top (apartment, villa, riad, penthouse, townhouse) · dates + guests (short stay) · price range (MAD) · bedrooms · bathrooms · surface (m²) · furnished (rent) · features (sea view, pool, garden, terrace, parking, elevator). Sort by newest / price. Grid + map toggle, pagination, filters kept in the URL. The no-results state links to "Find me a home".

**Property page contents:**
- **Header:** title, city, reference no., status badge (available / under offer / sold / rented), price in MAD (+ "/month" for rent, "/night" for short stay, or "price on request").
- **Gallery:** full-screen viewer, photo count, floor plan if available.
- **Key facts bar:** surface (m²), bedrooms, bathrooms, floor / total floors, year built, type.
- **Details:** living area vs total area, plot size (villas), terrace/garden size, orientation, view (sea, city, garden), condition (new, good, to renovate), furnished or not.
- **Amenities (icons):** Wi-Fi / fibre, air conditioning, heating, elevator, parking / garage, pool, terrace, balcony, garden, equipped kitchen, washing machine, concierge, security / gated, storage, accessible.
- **Rent only:** monthly rent, deposit, charges included or not (water, electricity, internet, syndic), minimum lease, available-from date.
- **Sale only:** price per m², monthly syndic fees, title status (titled / in progress).
- **Short stay only:** price per night, minimum nights, max guests, beds layout, cleaning fee (shown upfront), check-in / check-out times, house rules, cancellation terms (template text), stay request form (dates, guests, contact).
- **Description:** written text per language.
- **Location:** map (approximate area, not exact address) + nearby places (schools, shops, beach, train station, with distance).
- **Contact:** advisor card (name, photo, WhatsApp), viewing request form, WhatsApp button with the reference pre-filled, share button.
- **Similar properties:** 3–4 in the same area or price range.

**Forms** (viewing request, stay request, property request, owner submission, contact): a logging stub in v1 front end, then the Express API (`apps/api`) sends email + WhatsApp links. (The earlier "PHP endpoint + Resend" idea is replaced by the Express API — owner, 2026-12-06.)
- **Stay request (short stays):** check-in / check-out dates, guests, message, contact. No instant booking and no online payment in v1 — the agency confirms availability and price on WhatsApp.
- **Find me a home (property request):** buy, rent or short stay, type, cities, budget (MAD), bedrooms, must-haves, move-in date, contact. The agency searches and follows up.
- **Owner submission:** a simple form only (type, sale/rent/short stays, city, address, size, rooms, asking price, contact). No photo upload. The agency follows up with the owner directly (WhatsApp, phone or visit).

**Later (backend):** Availability calendar + booking for short stays (availability check + insert in one transaction, price snapshot), admin for listings, leads, stay requests, property requests and owner submissions (Express + Prisma + PostgreSQL), saved searches, email alerts.

**Out:** Instant booking and online payment for short stays (v1), land, online payments, portal syndication, client logins, other currencies.

## 9. Success measures (for the case study)

- Lighthouse mobile: Perf/A11y/BP 95+, SEO 100.
- A visitor can go from home → filtered results → listing → WhatsApp in under 4 taps.
- Swap test passes against Wildbloom.

## 10. Decisions log

- [x] Owners can send their property to the agency — owner, 2026-12-01
- [x] MAD only — owner, 2026-12-01
- [x] Owner submission is a form only, no photo upload; agency follows up directly — owner, 2026-12-01
- [x] Working name: Riva — owner, 2026-12-01 (trademark + domain clearance pending)
- [x] Land removed from sales — owner, 2026-12-01
- [x] Team shown on About with made-up names + stock portraits (overrides playbook "no identifiable faces" for this template) — owner, 2026-12-01
- [x] Testimonials section with made-up reviews, flagged as placeholders — owner, 2026-12-01
- [x] Dedicated Properties page with full filters — owner, 2026-12-01
- [x] Detailed property page (facts, amenities, rent/sale specifics, location) — owner, 2026-12-01
- [x] Small agency with premium, high-end presentation; listings range from everyday apartments to villas; realistic prices — owner, 2026-12-01
- [x] "Find me a home" property request form for buyers / tenants — owner, 2026-12-01
- [x] Three cities: Tangier, Marrakech, Casablanca; neighbourhoods removed everywhere — owner, 2026-12-06
- [x] Land stays out (no land listings, no Land type) — owner, 2026-12-06
- [x] Forms: stub now, Express API later (replaces PHP + Resend) — owner, 2026-12-06
- [x] Short stays (daily rentals) back in: sales ~55% / short stays ~30% / long-term rentals ~15%; v1 = stay request form, agency confirms on WhatsApp — owner, 2026-12-01
