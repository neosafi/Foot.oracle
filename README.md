# FOOT.ORACLE

A production-ready Next.js App Router football analytics landing page.

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Scripts

- `npm run dev` — local development
- `npm run build` — production build
- `npm run start` — serve production build
- `npm run lint` — ESLint
- `npm test` — unit tests
- `npm run test:e2e` — Playwright tests

## Environment

Copy `.env.example` to `.env.local` when backend integrations are enabled. The public experience works without secrets.

Set `NEXT_PUBLIC_SITE_URL` to the deployed canonical URL.

For the live results centre, set `API_FOOTBALL_KEY` in `.env.local`. It is read only by server-side code; do not rename it to a `NEXT_PUBLIC_` variable. Without a key, `/results` shows setup instructions and never substitutes example scores.

## Data transparency

The prediction cards use fictional demo data separated in `src/data/demo-predictions.ts`. No values in the interface are represented as real forecasts. The history archive contains no invented results.

## Football data integration

Live match results are provided by API-Football v3 through the server-only modules in `src/services/football/`. The `/results` dashboard and fixture detail routes use actual provider records only. Fixture, event, statistics, and head-to-head requests are kept on the server; live result refreshes run every 30 seconds while the dashboard is visible. API errors, unavailable endpoints, and missing credentials are shown explicitly rather than replaced with invented data.

The existing prediction pages remain a separate, clearly labeled demo experience. API-Football scores on `/results` are not forecasts or predictions.

## Supabase

Apply `supabase/migrations/20261207000001_initial_schema.sql` to a Supabase project. The migration creates profiles, competitions, teams, fixtures, predictions, settled results, performance summaries and subscriptions with indexes and baseline Row Level Security policies.

Use `SUPABASE_SERVICE_ROLE_KEY` only in server-side code or migration tooling. It must never be prefixed with `NEXT_PUBLIC_`.

## Deployment

Set `NEXT_PUBLIC_SITE_URL` to the final canonical HTTPS URL before deployment. Set API-Football and Supabase variables only where the corresponding integration is operational.

```bash
npm ci
npm run lint
npm test
npm run build
npm start
```
