# Foot.Oracle Technical Audit

## Baseline

- `npm ci`: 438 packages installed; 0 npm vulnerabilities reported.
- ESLint: passed.
- Vitest: 2 tests passed.
- Next.js production build: passed for 14 routes.
- Playwright: 5 passed, 1 intentionally skipped by desktop/mobile project filtering.

## Implemented corrections

1. Removed the placeholder football data URL fallback.
2. Removed duplicate header destinations and added History.
3. Added interactive prediction cards and dedicated match detail routes.
4. Added demo/live/unavailable football data result handling.
5. Added a server-side API-Football provider boundary with retries and caching.
6. Added Supabase SQL migrations and Row Level Security policies.
7. Added canonical routes, methodology, contact, loading and not-found states.
8. Improved mobile menu Escape handling and control association.
9. Added sitemap entries and fixed repeated dynamic `lastModified` values.
10. Added environment templates that keep service credentials server-side.

## Remaining external tasks

- Configure `NEXT_PUBLIC_SITE_URL` with the deployed canonical HTTPS URL.
- Obtain API-Football credentials and map provider fixture responses to validated prediction inputs.
- Configure Supabase and apply the migration.
- Configure operator contact details and legal jurisdiction before public production use.
- Add a real calibrated prediction engine and verified settlement pipeline.
- Integrate a production analytics provider only after consent requirements are documented.
