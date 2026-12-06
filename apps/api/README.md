# @riva/api — backend (not built yet)

This folder is a placeholder. The backend is built after the front end is finished.

## Planned stack

- Node 22+, Express 5, TypeScript strict
- PostgreSQL (Docker Compose locally) + Prisma ORM
- zod schemas shared with the front end for every form

## Planned scope

- Listings, cities, advisors, testimonials and FAQs (the same shapes the front end reads from `content/` today)
- Form endpoints: viewing request, stay request, find me a home, list your property, contact, newsletter, data request (email + WhatsApp link to the agency; honeypot, timing check, per-IP limit)
- Short stays: availability calendar and booking requests (availability check + insert in one transaction, price snapshot)
- Admin: listings, leads, stay requests, property requests and owner submissions
- Later: saved searches and email alerts

The front end switches to it with `DATA_SOURCE=api` and `API_URL` in `apps/web/.env.local`.
See `docs/PROJECT.md` (section "Backend plan") for details.
