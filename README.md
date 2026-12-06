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

## Data transparency

The prediction cards use fictional demo data separated in `src/data/demo-predictions.ts`. No values in the interface are represented as real forecasts. The history archive contains no invented results.
