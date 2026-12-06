# Riva

Multilingual (EN / FR / AR) website for **Riva**, a small real estate agency with offices in **Tangier, Marrakech and Casablanca**: homes for sale, long-term rentals and short stays. Fictional client, built as a reusable template.

- `apps/web` — Next.js 16 front end (being built now)
- `apps/api` — Express + Prisma + PostgreSQL backend (planned, see `apps/api/README.md`)
- `docs/` — everything needed to continue the project (start with `docs/PROGRESS.md`)
- `roadmap/` — the four confirmed planning files (brief, brand, site map, moodboard)

## Requirements

- Node **22 or newer** (`.nvmrc` says 22; developed on Node 24)
- npm (workspaces; do not use pnpm or yarn)
- Git
- Google Chrome (only for `npm run lighthouse`)

## Install and run (under 10 minutes)

```bash
git clone <repo-url> riva
cd riva
npm install                                   # installs every workspace
cp apps/web/.env.example apps/web/.env.local  # defaults work as they are
npm run dev                                   # http://localhost:3000
```

First time only, for the end-to-end tests:

```bash
npx -w @riva/web playwright install chromium
```

## Scripts (run from the repo root)

| Script                | What it does                                                                            |
| --------------------- | --------------------------------------------------------------------------------------- |
| `npm run dev`         | Front end in development mode on http://localhost:3000                                  |
| `npm run build`       | Production build of the front end                                                       |
| `npm start`           | Serves the production build                                                             |
| `npm run check`       | TypeScript + ESLint + Prettier check + brand check (must pass before a commit)          |
| `npm run check:brand` | Fails if a raw colour, font name or px radius appears outside `brand.config.ts`         |
| `npm run format`      | Formats every file with Prettier                                                        |
| `npm test`            | Unit tests (Vitest + Testing Library, jsdom)                                            |
| `npm run e2e`         | Builds, starts on port 3100 and runs Playwright + axe accessibility tests               |
| `npm run lighthouse`  | Builds, then Lighthouse (mobile) on /en, /fr, /ar; reports in `apps/web/.lighthouseci/` |

## Environment

`apps/web/.env.example` lists every variable; they are validated at startup by `apps/web/src/lib/env.ts` (zod), so a wrong value stops the build with a clear message.

| Variable               | Default                 | Meaning                                                   |
| ---------------------- | ----------------------- | --------------------------------------------------------- |
| `DATA_SOURCE`          | `demo`                  | `demo` = content files in the repo; `api` = backend later |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | Public address (canonical, hreflang, Open Graph)          |
| `API_URL`              | empty                   | Backend address, required when `DATA_SOURCE=api`          |

## Outside services

- **Map tiles:** the Properties map view loads OpenStreetMap tiles in the visitor's browser (no key). Their [tile usage policy](https://operations.osmfoundation.org/policies/tiles/) suits a demo; a live site with real traffic should use a tile provider with an account (change `tileUrl` and `attribution` in `apps/web/src/config/map.ts`).

## Where to read next

1. `docs/PROGRESS.md` — what is done and the exact next action
2. `docs/PROJECT.md` — the project bible (brief, brand, pages, rules, data, backend plan)
3. `docs/DECISIONS.md` — every decision with its reason and date
4. `CHANGELOG.md` — what changed at each step
