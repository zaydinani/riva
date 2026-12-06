# Changelog

All notable changes, one entry per finished step. Format based on Keep a Changelog.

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
