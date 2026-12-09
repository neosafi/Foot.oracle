"use client";

import Link from "next/link";
import {
  Activity,
  AlertCircle,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  FilterX,
  LoaderCircle,
  Radio,
  RefreshCw,
  Search,
  Trophy,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  formatCasablancaDate,
  formatCasablancaDateTime,
  formatCasablancaTime,
  getCasablancaDateWindow,
} from "@/services/football/normalizers";
import type {
  FixtureFeedResult,
  FixtureStatusFilter,
  FootballFixture,
} from "@/services/football/types";

interface ResultsDashboardProps {
  centerDate: string;
  initialResult: FixtureFeedResult;
}

const statusTabs: { id: FixtureStatusFilter; label: string }[] = [
  { id: "all", label: "All matches" },
  { id: "live", label: "Live" },
  { id: "finished", label: "Finished" },
  { id: "upcoming", label: "Upcoming" },
  { id: "other", label: "Other" },
];

function getStatusTone(status: FootballFixture["status"]): string {
  if (status === "live") return "border-[var(--green)]/35 bg-[var(--green)]/10 text-[var(--green)]";
  if (status === "finished") return "border-white/10 bg-white/[0.035] text-[#c5cec9]";
  if (status === "upcoming") return "border-[var(--gold)]/25 bg-[var(--gold)]/[0.07] text-[var(--gold)]";
  return "border-white/10 bg-white/[0.035] text-[var(--muted)]";
}

function statusMatchesFilter(
  status: FootballFixture["status"],
  filter: FixtureStatusFilter,
): boolean {
  if (filter === "all") return true;
  if (filter === "other") return status === "other" || status === "postponed" || status === "cancelled";
  return status === filter;
}

function humanDateLabel(date: string, centerDate: string): string {
  if (date === centerDate) return "Today";
  if (date < centerDate) return "Yesterday";
  return "Tomorrow";
}

function mergeDateFixtures(
  current: FixtureFeedResult,
  date: string,
  refreshed: Extract<FixtureFeedResult, { kind: "ready" }>,
): FixtureFeedResult {
  const remaining =
    current.kind === "ready"
      ? current.fixtures.filter((fixture) => fixture.dateKey !== date)
      : [];
  return {
    ...refreshed,
    fixtures: [...remaining, ...refreshed.fixtures],
  };
}

export function ResultsDashboard({ centerDate, initialResult }: ResultsDashboardProps) {
  const [result, setResult] = useState(initialResult);
  const [selectedDate, setSelectedDate] = useState(centerDate);
  const [statusFilter, setStatusFilter] = useState<FixtureStatusFilter>("all");
  const [competitionFilter, setCompetitionFilter] = useState("all");
  const [countryFilter, setCountryFilter] = useState("all");
  const [teamFilter, setTeamFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [refreshError, setRefreshError] = useState<string | null>(null);
  const lastRefreshAt = useRef(
    initialResult.kind === "ready" ? Date.parse(initialResult.updatedAt) : 0,
  );
  const refreshInFlight = useRef(false);
  const dateWindow = useMemo(() => getCasablancaDateWindow(selectedDate), [selectedDate]);

  const fixtures = useMemo(
    () => (result.kind === "ready" ? result.fixtures : []),
    [result],
  );
  const dateFixtures = useMemo(
    () => fixtures.filter((fixture) => fixture.dateKey === selectedDate),
    [fixtures, selectedDate],
  );

  const competitions = useMemo(
    () => [...new Set(dateFixtures.map((fixture) => fixture.league.name))].sort(),
    [dateFixtures],
  );
  const countries = useMemo(
    () =>
      [...new Set(dateFixtures.map((fixture) => fixture.league.country).filter(Boolean))].sort(),
    [dateFixtures],
  );
  const teams = useMemo(
    () =>
      [...new Set(dateFixtures.flatMap((fixture) => [fixture.home.name, fixture.away.name]))].sort(),
    [dateFixtures],
  );

  const filteredFixtures = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    return dateFixtures.filter((fixture) => {
      if (!statusMatchesFilter(fixture.status, statusFilter)) return false;
      if (competitionFilter !== "all" && fixture.league.name !== competitionFilter) return false;
      if (countryFilter !== "all" && fixture.league.country !== countryFilter) return false;
      if (
        teamFilter !== "all" &&
        fixture.home.name !== teamFilter &&
        fixture.away.name !== teamFilter
      ) {
        return false;
      }
      if (
        query &&
        ![
          fixture.home.name,
          fixture.away.name,
          fixture.league.name,
          fixture.league.country,
        ].some((value) => value.toLocaleLowerCase().includes(query))
      ) {
        return false;
      }
      return true;
    });
  }, [competitionFilter, countryFilter, dateFixtures, search, statusFilter, teamFilter]);

  const groupedFixtures = useMemo(() => {
    const groups = new Map<string, { fixture: FootballFixture; fixtures: FootballFixture[] }>();
    for (const fixture of filteredFixtures) {
      const key = `${fixture.league.id}:${fixture.league.name}`;
      const group = groups.get(key);
      if (group) group.fixtures.push(fixture);
      else groups.set(key, { fixture, fixtures: [fixture] });
    }
    return [...groups.entries()].sort(([, a], [, b]) =>
      a.fixture.league.name.localeCompare(b.fixture.league.name),
    );
  }, [filteredFixtures]);

  const refresh = useCallback(async () => {
    if (refreshInFlight.current) return;
    refreshInFlight.current = true;
    setIsRefreshing(true);
    setRefreshError(null);
    try {
      const response = await fetch(`/api/results?date=${encodeURIComponent(selectedDate)}`, {
        cache: "no-store",
      });
      const nextResult = (await response.json()) as FixtureFeedResult;
      if (!response.ok || nextResult.kind === "error") {
        throw new Error(nextResult.kind === "error" ? nextResult.message : "Refresh failed.");
      }
      if (nextResult.kind === "setup-required") {
        setResult(nextResult);
        return;
      }
      setResult((current) => mergeDateFixtures(current, selectedDate, nextResult));
      lastRefreshAt.current = Date.now();
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Live results could not be refreshed. Please try again.";
      setRefreshError(message);
      if (result.kind !== "ready") setResult({ kind: "error", message });
    } finally {
      refreshInFlight.current = false;
      setIsRefreshing(false);
    }
  }, [result.kind, selectedDate]);

  const selectDate = useCallback(async (date: string) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return;
    setSelectedDate(date);
    setRefreshError(null);
    if (refreshInFlight.current) return;
    refreshInFlight.current = true;
    setIsRefreshing(true);
    try {
      const response = await fetch(`/api/results?date=${encodeURIComponent(date)}`, {
        cache: "no-store",
      });
      const nextResult = (await response.json()) as FixtureFeedResult;
      if (!response.ok || nextResult.kind === "error") {
        throw new Error(nextResult.kind === "error" ? nextResult.message : "Refresh failed.");
      }
      if (nextResult.kind === "setup-required") {
        setResult(nextResult);
        return;
      }
      setResult((current) => mergeDateFixtures(current, date, nextResult));
      lastRefreshAt.current = Date.now();
    } catch (error) {
      setRefreshError(
        error instanceof Error ? error.message : "Fixtures could not be loaded for this date.",
      );
    } finally {
      refreshInFlight.current = false;
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    const hasLiveFixtures = dateFixtures.some((fixture) => fixture.status === "live");
    const refreshInterval = hasLiveFixtures ? 30_000 : 300_000;
    const intervalId = window.setInterval(() => {
      if (document.visibilityState === "visible") void refresh();
    }, refreshInterval);
    const onVisibilityChange = () => {
      if (
        document.visibilityState === "visible" &&
        Date.now() - lastRefreshAt.current >= refreshInterval
      ) {
        void refresh();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [dateFixtures, refresh]);

  function resetFilters() {
    setStatusFilter("all");
    setCompetitionFilter("all");
    setCountryFilter("all");
    setTeamFilter("all");
    setSearch("");
  }

  const statusCounts = statusTabs.map(({ id }) => ({
    id,
    count:
      id === "all"
        ? dateFixtures.length
        : dateFixtures.filter((fixture) => statusMatchesFilter(fixture.status, id)).length,
  }));
  const selectedIndex = dateWindow.indexOf(selectedDate);

  return (
    <main className="min-h-[65vh] pt-[68px]">
      <section className="border-b border-white/8 bg-[radial-gradient(ellipse_at_68%_0%,rgba(0,245,138,.09),transparent_38rem)]">
        <div className="container-shell pb-8 pt-10 sm:pb-10 sm:pt-14">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--green)]">
              <Activity size={14} /> Live match centre
            </p>
            <div className="flex items-center gap-2 border border-white/10 bg-black/20 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--muted)]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--green)] opacity-35" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--green)]" />
              </span>
              Africa/Casablanca
            </div>
          </div>
          <div className="mt-6 grid items-end gap-6 lg:grid-cols-[1fr_auto]">
            <div>
              <h1 className="display text-[clamp(3rem,9vw,6.6rem)] leading-[0.82]">Results</h1>
              <p className="mt-5 max-w-xl text-sm leading-6 text-[var(--muted)]">
                Match scores and fixture details supplied by API-Football. No predictions or
                example scores are shown here.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--muted)]">
              <span className="inline-flex items-center gap-2 border border-white/10 px-3 py-2">
                <Clock3 size={14} className="text-[var(--gold)]" />
                {result.kind === "ready"
                  ? `Updated ${formatCasablancaDateTime(result.updatedAt)}`
                  : "Not updated"}
              </span>
              <button
                type="button"
                onClick={() => void refresh()}
                disabled={isRefreshing}
                className="inline-flex h-10 items-center gap-2 border border-[var(--green)]/35 px-3 text-[11px] font-black uppercase tracking-[0.1em] text-[var(--green)] transition hover:bg-[var(--green)] hover:text-[var(--ink)] disabled:cursor-wait disabled:opacity-60"
              >
                {isRefreshing ? (
                  <LoaderCircle size={14} className="animate-spin" />
                ) : (
                  <RefreshCw size={14} />
                )}
                {isRefreshing ? "Refreshing" : "Refresh"}
              </button>
            </div>
          </div>
          {refreshError && (
            <div
              role="alert"
              className="mt-5 flex flex-wrap items-center justify-between gap-3 border border-rose-400/25 bg-rose-400/[0.06] px-4 py-3 text-xs text-[#f1b5b5]"
            >
              <span className="flex items-center gap-2">
                <AlertCircle size={15} /> {refreshError}
              </span>
              <button
                type="button"
                onClick={() => void refresh()}
                className="font-bold underline underline-offset-4 hover:text-white"
              >
                Try again
              </button>
            </div>
          )}
          {result.kind === "ready" && result.warning && (
            <p className="mt-4 border-l-2 border-[var(--gold)] px-3 py-2 text-xs text-[#d8c28e]">
              {result.warning}
            </p>
          )}
        </div>
      </section>

      <section className="container-shell py-7 sm:py-9">
        <div className="flex flex-col justify-between gap-5 border-b border-white/8 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[9px] font-black uppercase tracking-[0.19em] text-[var(--muted)]">
              Match day · Casablanca time
            </p>
            <div className="mt-3 flex items-center gap-1">
              <button
                type="button"
                aria-label="Previous date"
                disabled={selectedIndex <= 0}
                onClick={() => void selectDate(dateWindow[selectedIndex - 1])}
                className="grid h-10 w-9 place-items-center border border-white/10 text-[var(--muted)] transition hover:border-[var(--green)]/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ChevronLeft size={17} />
              </button>
              <div className="flex flex-wrap gap-1">
                {dateWindow.map((date) => (
                  <button
                    key={date}
                    type="button"
                    aria-pressed={selectedDate === date}
                    onClick={() => void selectDate(date)}
                    className={`min-w-[92px] border px-3 py-2 text-left transition sm:min-w-[108px] ${
                      selectedDate === date
                        ? "border-[var(--green)]/50 bg-[var(--green)]/[0.08] text-white"
                        : "border-transparent text-[var(--muted)] hover:border-white/10 hover:text-white"
                    }`}
                  >
                    <span className="block text-[9px] font-black uppercase tracking-[0.13em]">
                      {humanDateLabel(date, centerDate)}
                    </span>
                    <span className="mt-1 block text-xs font-bold">{formatCasablancaDate(date)}</span>
                  </button>
                ))}
              </div>
              <button
                type="button"
                aria-label="Next date"
                disabled={selectedIndex < 0 || selectedIndex >= dateWindow.length - 1}
                onClick={() => void selectDate(dateWindow[selectedIndex + 1])}
                className="grid h-10 w-9 place-items-center border border-white/10 text-[var(--muted)] transition hover:border-[var(--green)]/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
          <label className="flex h-10 w-full items-center gap-2 border border-white/10 bg-[var(--surface)] px-3 text-xs text-[var(--muted)] sm:w-auto">
            <CalendarDays size={14} className="text-[var(--gold)]" />
            <span className="whitespace-nowrap">Choose date</span>
            <input
              aria-label="Choose date"
              type="date"
              value={selectedDate}
              onChange={(event) => {
                if (event.target.value) void selectDate(event.target.value);
              }}
              className="min-w-0 bg-transparent text-xs text-white [color-scheme:dark]"
            />
          </label>
        </div>

        <div className="mt-6 flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Filter by fixture status">
          {statusTabs.map((tab) => {
            const count = statusCounts.find((item) => item.id === tab.id)?.count ?? 0;
            const active = statusFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setStatusFilter(tab.id)}
                className={`flex shrink-0 items-center gap-2 border px-3 py-2 text-[10px] font-black uppercase tracking-[0.09em] transition ${
                  active
                    ? "border-[var(--green)]/45 bg-[var(--green)]/[0.08] text-[var(--green)]"
                    : "border-white/8 text-[var(--muted)] hover:border-white/20 hover:text-white"
                }`}
              >
                {tab.id === "live" && <Radio size={12} />}
                {tab.label}
                <span className={`text-[9px] ${active ? "text-white" : "text-[#68756f]"}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-[minmax(190px,1.4fr)_repeat(3,minmax(130px,1fr))]">
          <label className="flex h-11 items-center gap-2 border border-white/10 bg-[var(--surface)] px-3 focus-within:border-[var(--green)]/50">
            <Search size={15} className="shrink-0 text-[var(--muted)]" />
            <input
              aria-label="Search teams or competitions"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search teams or competitions"
              className="min-w-0 flex-1 bg-transparent text-xs text-white outline-none placeholder:text-[#68756f]"
            />
          </label>
          <select
            aria-label="Filter by competition"
            value={competitionFilter}
            onChange={(event) => setCompetitionFilter(event.target.value)}
            className="h-11 min-w-0 border border-white/10 bg-[var(--surface)] px-3 text-xs text-white"
          >
            <option value="all">All competitions</option>
            {competitions.map((competition) => (
              <option key={competition} value={competition}>{competition}</option>
            ))}
          </select>
          <select
            aria-label="Filter by country"
            value={countryFilter}
            onChange={(event) => setCountryFilter(event.target.value)}
            className="h-11 min-w-0 border border-white/10 bg-[var(--surface)] px-3 text-xs text-white"
          >
            <option value="all">All countries</option>
            {countries.map((country) => <option key={country} value={country}>{country}</option>)}
          </select>
          <select
            aria-label="Filter by team"
            value={teamFilter}
            onChange={(event) => setTeamFilter(event.target.value)}
            className="h-11 min-w-0 border border-white/10 bg-[var(--surface)] px-3 text-xs text-white"
          >
            <option value="all">All teams</option>
            {teams.map((team) => <option key={team} value={team}>{team}</option>)}
          </select>
        </div>

        <div className="mt-7 flex items-center justify-between gap-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--muted)]">
            {filteredFixtures.length} fixture{filteredFixtures.length === 1 ? "" : "s"}
            <span className="mx-2 text-[#4f5c55]">/</span>
            {formatCasablancaDate(selectedDate, { weekday: "long", year: "numeric" })}
          </p>
          {(search || statusFilter !== "all" || competitionFilter !== "all" || countryFilter !== "all" || teamFilter !== "all") && (
            <button
              type="button"
              onClick={resetFilters}
              aria-label="Clear all results filters"
              className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-[var(--gold)] hover:text-white"
            >
              <FilterX size={13} /> Clear filters
            </button>
          )}
        </div>

        {result.kind === "setup-required" ? (
          <div className="mt-5 border border-[var(--gold)]/25 bg-[var(--gold)]/[0.04] p-6 sm:p-8">
            <p className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.16em] text-[var(--gold)]">
              <AlertCircle size={14} /> Setup required
            </p>
            <h2 className="display mt-4 text-2xl">Connect live fixture data</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--muted)]">{result.message}</p>
            <p className="mt-5 border-l-2 border-[var(--gold)]/50 pl-3 font-mono text-xs text-[#d8c28e]">
              API_FOOTBALL_KEY=your_server_side_key
            </p>
            <p className="mt-3 text-xs leading-5 text-[var(--muted)]">
              Keep this key in the server-only <code>.env.local</code> file. Restart the app after
              saving it. No sample scores are displayed while the feed is unconfigured.
            </p>
          </div>
        ) : result.kind === "error" ? (
          <div className="mt-5 border border-rose-300/20 bg-rose-300/[0.035] p-6 sm:p-8" role="alert">
            <p className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.16em] text-[#e9a2a2]">
              <AlertCircle size={14} /> Results unavailable
            </p>
            <h2 className="display mt-4 text-2xl">We couldn&apos;t reach the live feed</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--muted)]">{result.message}</p>
            <button
              type="button"
              onClick={() => void refresh()}
              disabled={isRefreshing}
              className="mt-5 inline-flex h-10 items-center gap-2 border border-white/15 px-4 text-[10px] font-black uppercase tracking-[0.1em] transition hover:border-[var(--green)]/50 hover:text-[var(--green)] disabled:opacity-50"
            >
              <RefreshCw size={13} /> Try again
            </button>
          </div>
        ) : groupedFixtures.length > 0 ? (
          <div className="mt-5 space-y-3">
            {groupedFixtures.map(([key, group]) => {
              const isCollapsed = collapsed[key] ?? false;
              return (
                <section key={key} className="overflow-hidden border border-white/10 bg-[var(--surface)]">
                  <button
                    type="button"
                    aria-expanded={!isCollapsed}
                    onClick={() => setCollapsed((state) => ({ ...state, [key]: !isCollapsed }))}
                    className="flex w-full items-center justify-between gap-3 border-b border-white/8 px-4 py-4 text-left transition hover:bg-white/[0.025] sm:px-5"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="grid h-9 w-9 shrink-0 place-items-center border border-[var(--gold)]/25 bg-[var(--gold)]/[0.06] text-[var(--gold)]">
                        {group.fixture.league.logo ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={group.fixture.league.logo}
                            alt=""
                            className="h-6 w-6 object-contain"
                            loading="lazy"
                          />
                        ) : (
                          <Trophy size={15} />
                        )}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-black text-white">
                          {group.fixture.league.name}
                        </span>
                        <span className="mt-1 flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.13em] text-[var(--muted)]">
                          {group.fixture.league.flag && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={group.fixture.league.flag}
                              alt=""
                              className="h-3 w-4 shrink-0 object-cover"
                              loading="lazy"
                            />
                          )}
                          <span className="truncate">{group.fixture.league.country || "Country unavailable"}</span>
                          <span aria-hidden="true">·</span>
                          <span>{group.fixtures.length} match
                          {group.fixtures.length === 1 ? "" : "es"}
                          </span>
                        </span>
                      </span>
                    </span>
                    <ChevronDown
                      size={16}
                      className={`shrink-0 text-[var(--muted)] transition-transform ${isCollapsed ? "-rotate-90" : ""}`}
                    />
                  </button>
                  {!isCollapsed && (
                    <div>
                      {group.fixtures
                        .slice()
                        .sort((a, b) => a.kickoffAt.localeCompare(b.kickoffAt))
                        .map((fixture) => (
                          <Link
                            key={fixture.id}
                            href={`/results/${fixture.id}`}
                            aria-label={`View ${fixture.home.name} versus ${fixture.away.name} fixture details`}
                            className="grid grid-cols-[56px_minmax(0,1fr)_48px] items-center gap-3 border-b border-white/[0.055] px-4 py-4 transition last:border-b-0 hover:bg-white/[0.025] sm:grid-cols-[66px_minmax(0,1fr)_58px_104px] sm:px-5"
                          >
                            <span className="text-center">
                              <span className="block font-mono text-xs font-bold text-white">
                                {formatCasablancaTime(fixture.kickoffAt)}
                              </span>
                              <span className="mt-1 block text-[8px] uppercase tracking-[0.12em] text-[#68756f]">
                                local
                              </span>
                            </span>
                            <span className="min-w-0">
                              <span className="flex items-center gap-2 truncate text-xs font-bold text-white sm:text-[13px]">
                                <span className="grid h-5 w-5 shrink-0 place-items-center border border-white/10 bg-white/[0.03]">
                                  {fixture.home.logo ? (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img src={fixture.home.logo} alt="" className="h-4 w-4 object-contain" loading="lazy" />
                                  ) : (
                                    <span className="text-[9px] font-black text-[var(--green)]">
                                      {fixture.home.name.slice(0, 1).toUpperCase()}
                                    </span>
                                  )}
                                </span>
                                <span className="truncate">{fixture.home.name}</span>
                              </span>
                              <span className="mt-2 flex items-center gap-2 truncate text-xs font-bold text-[#bdc6c1] sm:text-[13px]">
                                <span className="grid h-5 w-5 shrink-0 place-items-center border border-white/10 bg-white/[0.03]">
                                  {fixture.away.logo ? (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img src={fixture.away.logo} alt="" className="h-4 w-4 object-contain" loading="lazy" />
                                  ) : (
                                    <span className="text-[9px] font-black text-[var(--gold)]">
                                      {fixture.away.name.slice(0, 1).toUpperCase()}
                                    </span>
                                  )}
                                </span>
                                <span className="truncate">{fixture.away.name}</span>
                              </span>
                            </span>
                            <span className="text-right font-mono text-sm font-black leading-6 tabular-nums text-white">
                              <span className="block">{fixture.goals.home ?? "–"}</span>
                              <span className="block">{fixture.goals.away ?? "–"}</span>
                            </span>
                            <span className="hidden justify-self-end sm:block">
                              <span className={`inline-flex max-w-full items-center gap-1.5 border px-2 py-1 text-[9px] font-black uppercase tracking-[0.06em] ${getStatusTone(fixture.status)}`}>
                                {fixture.status === "live" && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
                                {fixture.status === "live" && fixture.elapsed !== null
                                  ? `${fixture.elapsed}'`
                                  : fixture.statusLabel}
                                {(fixture.goals.halftime.home !== null || fixture.goals.halftime.away !== null) &&
                                  ` · HT ${fixture.goals.halftime.home ?? "–"}:${fixture.goals.halftime.away ?? "–"}`}
                              </span>
                            </span>
                            <span className={`col-start-2 text-[8px] font-bold uppercase tracking-[0.1em] sm:hidden ${fixture.status === "live" ? "text-[var(--green)]" : "text-[var(--muted)]"}`}>
                              {fixture.status === "live" && fixture.elapsed !== null
                                ? `${fixture.statusLabel} · ${fixture.elapsed}'`
                                : fixture.statusLabel}
                              {(fixture.goals.halftime.home !== null || fixture.goals.halftime.away !== null) &&
                                ` · HT ${fixture.goals.halftime.home ?? "–"}:${fixture.goals.halftime.away ?? "–"}`}
                            </span>
                          </Link>
                        ))}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        ) : (
          <div className="mt-5 border border-white/10 bg-[var(--surface)] px-5 py-12 text-center sm:px-8">
            {result.kind === "ready" && dateFixtures.length > 0 ? (
              <>
                <FilterX size={22} className="mx-auto text-[var(--gold)]" />
                <h2 className="mt-4 text-sm font-bold text-white">No fixtures match these filters</h2>
                <p className="mt-2 text-xs text-[var(--muted)]">Adjust your search or clear the selected filters.</p>
                <button
                  type="button"
                  onClick={resetFilters}
                  aria-label="Clear all results filters"
                  className="mt-4 text-[10px] font-black uppercase tracking-[0.1em] text-[var(--green)] hover:text-white"
                >
                  Clear filters
                </button>
              </>
            ) : result.kind === "ready" ? (
              <>
                <CalendarDays size={22} className="mx-auto text-[var(--muted)]" />
                <h2 className="mt-4 text-sm font-bold text-white">No fixtures listed for this date</h2>
                <p className="mt-2 text-xs text-[var(--muted)]">
                  API-Football returned no fixtures for {formatCasablancaDate(selectedDate)}.
                </p>
              </>
            ) : (
              <>
                <LoaderCircle size={22} className="mx-auto animate-spin text-[var(--green)]" />
                <p className="mt-4 text-xs text-[var(--muted)]">Loading verified match data…</p>
              </>
            )}
          </div>
        )}

        <p className="mt-5 flex items-start gap-2 text-[10px] leading-5 text-[#68756f]">
          <Activity size={13} className="mt-0.5 shrink-0 text-[var(--green)]/70" />
          Scores and fixture records are provided by API-Football. Kickoff times are displayed in
          Africa/Casablanca. A dash means the provider has not supplied a score.
        </p>
      </section>
    </main>
  );
}
