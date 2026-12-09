# Architecture

## Application

Foot.Oracle uses Next.js App Router with Server Components for metadata and data access. Interactive navigation and charts remain isolated in Client Components.

## Football data

`src/services/football-data.ts` is the provider boundary:

- Demo provider is used when API credentials are absent.
- API-Football provider is used only when both API URL and key are configured.
- API failures return an unavailable state instead of fabricated live predictions.
- Fixture discovery is cached with Next.js fetch revalidation and retried three times.

## Data persistence

The Supabase migration provides profiles, competitions, teams, fixtures, predictions, prediction results, performance summaries and subscriptions. Public football and prediction records are readable through RLS, while profile and subscription records are user-scoped.

## Prediction transparency

Public demo cards are explicitly fictional. Production predictions should only be published after sufficient input data is available, a methodology version is recorded and probabilities are valid. Historical win rate excludes pending and void records.
