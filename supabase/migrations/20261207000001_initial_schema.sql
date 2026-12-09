create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.competitions (
  id bigint primary key,
  name text not null,
  country text,
  logo_url text,
  provider text not null default 'api-football',
  provider_external_id text not null,
  unique(provider, provider_external_id)
);

create table if not exists public.teams (
  id bigint primary key,
  name text not null,
  short_code text,
  logo_url text,
  provider text not null default 'api-football',
  provider_external_id text not null,
  unique(provider, provider_external_id)
);

create table if not exists public.fixtures (
  id bigint primary key,
  competition_id bigint references public.competitions(id),
  home_team_id bigint not null references public.teams(id),
  away_team_id bigint not null references public.teams(id),
  kickoff_at timestamptz not null,
  status text not null,
  home_score smallint,
  away_score smallint,
  provider text not null default 'api-football',
  provider_external_id text not null,
  last_updated_at timestamptz not null default now(),
  unique(provider, provider_external_id)
);

create table if not exists public.predictions (
  id uuid primary key default gen_random_uuid(),
  fixture_id bigint not null references public.fixtures(id),
  market text not null,
  selection text not null,
  estimated_probability numeric(5,2) not null check (estimated_probability >= 0 and estimated_probability <= 100),
  confidence text not null check (confidence in ('low', 'medium', 'high')),
  methodology_id text not null,
  data_source text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  final_result text,
  settlement_status text not null default 'pending' check (settlement_status in ('pending', 'won', 'lost', 'void'))
);

create table if not exists public.prediction_results (
  id uuid primary key default gen_random_uuid(),
  prediction_id uuid not null unique references public.predictions(id) on delete cascade,
  final_score text,
  settled_at timestamptz,
  outcome text not null check (outcome in ('won', 'lost', 'void')),
  void_reason text
);

create table if not exists public.prediction_performance (
  id uuid primary key default gen_random_uuid(),
  period_start date not null,
  period_end date not null,
  market text,
  competition_id bigint references public.competitions(id),
  won_count integer not null default 0,
  lost_count integer not null default 0,
  void_count integer not null default 0,
  win_rate numeric(7,2),
  roi numeric(9,4),
  check (period_end >= period_start)
);

create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  provider_customer_id text,
  status text not null check (status in ('inactive', 'trialing', 'active', 'past_due', 'cancelled')),
  plan text,
  current_period_end timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(user_id)
);

create index if not exists fixtures_kickoff_at_idx on public.fixtures(kickoff_at);
create index if not exists fixtures_competition_id_idx on public.fixtures(competition_id);
create index if not exists predictions_fixture_id_idx on public.predictions(fixture_id);
create index if not exists predictions_settlement_status_idx on public.predictions(settlement_status);
create index if not exists subscriptions_user_id_idx on public.subscriptions(user_id);

alter table public.profiles enable row level security;
alter table public.competitions enable row level security;
alter table public.teams enable row level security;
alter table public.fixtures enable row level security;
alter table public.predictions enable row level security;
alter table public.prediction_results enable row level security;
alter table public.prediction_performance enable row level security;
alter table public.subscriptions enable row level security;

create policy "Profiles are public for viewing own profile"
on public.profiles for select using (auth.uid() = id);
create policy "Users can update own profile"
on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "Public football data is readable"
on public.competitions for select using (true);
create policy "Public teams are readable"
on public.teams for select using (true);
create policy "Public fixtures are readable"
on public.fixtures for select using (true);
create policy "Public predictions are readable"
on public.predictions for select using (true);
create policy "Public prediction results are readable"
on public.prediction_results for select using (true);
create policy "Public performance is readable"
on public.prediction_performance for select using (true);

create policy "Users can view own subscription"
on public.subscriptions for select using (auth.uid() = user_id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles(id) values (new.id);
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();
