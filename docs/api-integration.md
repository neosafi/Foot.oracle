# API Integration

## Environment variables

```text
NEXT_PUBLIC_SITE_URL=<deployed-canonical-https-url>
FOOTBALL_DATA_API_URL=https://v3.football.api-sports.io
FOOTBALL_DATA_API_KEY=your-server-only-key
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

Never expose `FOOTBALL_DATA_API_KEY` or `SUPABASE_SERVICE_ROLE_KEY` to browser code.

## Provider behavior

- Missing API credentials: demo fixtures.
- Provider reachable with no publishable predictions: explicit empty state.
- Provider failure: explicit unavailable state and no fallback to fabricated real data.
- Fetches retry three times and revalidate every 300 seconds.

The API provider implementation must validate third-party payload schemas before mapping live fixtures into production prediction models.
