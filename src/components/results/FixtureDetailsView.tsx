import Link from "next/link";
import { ArrowLeft, AlertCircle, Activity, Clock3, Trophy } from "lucide-react";
import {
  formatCasablancaDate,
  formatCasablancaDateTime,
  formatCasablancaTime,
} from "@/services/football/normalizers";
import type {
  FixtureDetails,
  FixtureDetailResult,
  FootballFixture,
  FootballLineupPlayer,
  FootballStatistic,
} from "@/services/football/types";
import { playerPhotoUrl } from "@/services/football/assets";
import { RetryButton } from "./RetryButton";

function ScorePair({ fixture }: { fixture: FootballFixture }) {
  return (
    <span className="font-mono text-3xl font-black tabular-nums text-white sm:text-4xl">
      {fixture.goals.home ?? "–"}
      <span className="mx-3 text-white/20">:</span>
      {fixture.goals.away ?? "–"}
    </span>
  );
}

function ScoreState({ result }: { result: FixtureDetailResult }) {
  if (result.kind === "setup-required") {
    return (
      <div className="mt-8 border border-[var(--gold)]/25 bg-[var(--gold)]/[0.04] p-6 sm:p-8">
        <p className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.16em] text-[var(--gold)]">
          <AlertCircle size={14} /> Setup required
        </p>
        <h2 className="display mt-4 text-2xl">Connect live fixture data</h2>
        <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{result.message}</p>
        <p className="mt-5 border-l-2 border-[var(--gold)]/50 pl-3 font-mono text-xs text-[#d8c28e]">
          API_FOOTBALL_KEY=your_server_side_key
        </p>
        <p className="mt-3 text-xs leading-5 text-[var(--muted)]">
          Set the key in <code>.env.local</code> on the server and restart the app. No example match
          data is shown.
        </p>
      </div>
    );
  }

  if (result.kind === "error") {
    return (
      <div className="mt-8 border border-rose-300/20 bg-rose-300/[0.035] p-6 sm:p-8" role="alert">
        <p className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.16em] text-[#e9a2a2]">
          <AlertCircle size={14} /> Fixture unavailable
        </p>
        <h2 className="display mt-4 text-2xl">We couldn&apos;t load this fixture</h2>
        <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{result.message}</p>
        <RetryButton />
      </div>
    );
  }

  return null;
}

function TeamName({ name, logo, tone }: { name: string; logo: string | null; tone: "home" | "away" }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <span
        aria-hidden="true"
        className={`grid h-10 w-10 shrink-0 place-items-center border text-sm font-black ${
          tone === "home"
            ? "border-[var(--green)]/25 bg-[var(--green)]/[0.06] text-[var(--green)]"
            : "border-[var(--gold)]/25 bg-[var(--gold)]/[0.06] text-[var(--gold)]"
        }`}
      >
        {logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={logo} alt="" className="h-7 w-7 object-contain" loading="lazy" />
        ) : (
          name.slice(0, 1).toUpperCase()
        )}
      </span>
      <span className="truncate text-sm font-black leading-5 text-white sm:text-base">{name}</span>
    </div>
  );
}

function valueFor(stat: FootballStatistic | undefined): string {
  if (!stat || stat.value === null) return "—";
  return String(stat.value);
}

function LineupPlayers({
  players,
  emptyLabel,
}: {
  players: FootballLineupPlayer[];
  emptyLabel: string;
}) {
  if (!players.length) {
    return <p className="mt-2 text-xs leading-5 text-[#bdc6c1]">{emptyLabel}</p>;
  }

  return (
    <ul className="mt-2 space-y-1.5">
      {players.map((player, index) => {
        const photo = playerPhotoUrl(player.id);
        return (
          <li key={player.id ?? `${player.name}-${index}`} className="flex min-w-0 items-center gap-2.5">
            <span className="grid h-8 w-8 shrink-0 place-items-center overflow-hidden rounded-full border border-white/10 bg-white/[0.04] text-[10px] font-black text-[var(--green)]">
              {photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={photo} alt="" className="h-full w-full object-cover" loading="lazy" />
              ) : (
                player.name.slice(0, 1).toUpperCase()
              )}
            </span>
            <span className="truncate text-xs text-[#bdc6c1]">{player.name}</span>
          </li>
        );
      })}
    </ul>
  );
}

function unavailableMessage(details: FixtureDetails, endpoint: string): string | null {
  return details.unavailable.find((item) => item.endpoint === endpoint)?.message ?? null;
}

export function FixtureDetailsView({ details }: { details: FixtureDetails }) {
  const { fixture } = details;
  const statusTone =
    fixture.status === "live"
      ? "border-[var(--green)]/35 bg-[var(--green)]/10 text-[var(--green)]"
      : fixture.status === "finished"
        ? "border-white/10 bg-white/[0.04] text-[#d0d7d3]"
        : "border-[var(--gold)]/25 bg-[var(--gold)]/[0.06] text-[var(--gold)]";
  const eventsUnavailable = unavailableMessage(details, "events");
  const statsUnavailable = unavailableMessage(details, "statistics");
  const h2hUnavailable = unavailableMessage(details, "head-to-head");
  const lineupsUnavailable = unavailableMessage(details, "lineups");
  const teamStats = details.statistics;

  return (
    <main className="min-h-[65vh] pt-[68px]">
      <section className="border-b border-white/8 bg-[radial-gradient(ellipse_at_50%_0%,rgba(0,245,138,.08),transparent_36rem)]">
        <div className="container-shell py-8 sm:py-12">
          <Link
            href="/results"
            className="inline-flex items-center gap-2 text-xs font-bold text-[var(--muted)] transition hover:text-[var(--green)]"
          >
            <ArrowLeft size={14} /> All results
          </Link>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <p className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.16em] text-[var(--gold)]">
              {fixture.league.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={fixture.league.logo} alt="" className="h-5 w-5 object-contain" />
              ) : (
                <Trophy size={13} />
              )}
              {fixture.league.name}
            </p>
            <span className="flex items-center gap-1.5 text-[10px] text-[#68756f]">
              {fixture.league.flag && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={fixture.league.flag} alt="" className="h-3 w-4 object-cover" />
              )}
              {fixture.league.country || "Country unavailable"}
            </span>
          </div>
          <h1 className="sr-only">
            {fixture.home.name} versus {fixture.away.name} fixture details
          </h1>
          <div className="mt-7 border border-white/10 bg-[var(--surface)] p-4 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/8 pb-4">
              <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.13em] text-[var(--muted)]">
                <Clock3 size={13} className="text-[var(--gold)]" />
                {formatCasablancaDate(fixture.dateKey, { weekday: "long", year: "numeric" })} ·{" "}
                {formatCasablancaTime(fixture.kickoffAt)} Casablanca
              </p>
              <span className={`inline-flex items-center gap-2 border px-2.5 py-1.5 text-[9px] font-black uppercase tracking-[0.08em] ${statusTone}`}>
                {fixture.status === "live" && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />}
                {fixture.status === "live" && fixture.elapsed !== null
                  ? `${fixture.statusLabel} · ${fixture.elapsed}'`
                  : fixture.statusLabel}
              </span>
            </div>
            <div className="grid items-center gap-5 pt-6 sm:grid-cols-[1fr_auto_1fr] sm:gap-8">
              <TeamName name={fixture.home.name} logo={fixture.home.logo} tone="home" />
              <div className="order-first flex flex-col items-center sm:order-none">
                <ScorePair fixture={fixture} />
                <span className="mt-2 text-[8px] font-black uppercase tracking-[0.17em] text-[var(--muted)]">
                  API-Football score
                </span>
                {(fixture.goals.halftime.home !== null || fixture.goals.halftime.away !== null) && (
                  <span className="mt-1 text-[9px] text-[var(--muted)]">
                    HT {fixture.goals.halftime.home ?? "–"} : {fixture.goals.halftime.away ?? "–"}
                  </span>
                )}
              </div>
              <TeamName name={fixture.away.name} logo={fixture.away.logo} tone="away" />
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[9px] font-bold uppercase tracking-[0.12em] text-[#68756f]">
            <span>Fixture ID {fixture.id}</span>
            {fixture.league.round && <span>{fixture.league.round}</span>}
            <span>{fixture.league.season ?? "Season unavailable"}</span>
          </div>
        </div>
      </section>

      <section className="container-shell grid gap-5 py-8 lg:grid-cols-[1.05fr_.95fr]">
        <section className="border border-white/10 bg-[var(--surface)]">
          <div className="flex items-center justify-between border-b border-white/8 px-4 py-4 sm:px-5">
            <div>
              <p className="text-[9px] font-black uppercase tracking-[0.17em] text-[var(--green)]">Match timeline</p>
              <h2 className="mt-1 text-sm font-black">Events</h2>
            </div>
            {details.events && (
              <span className="text-[9px] font-bold uppercase tracking-[0.1em] text-[var(--muted)]">
                {details.events.length} event{details.events.length === 1 ? "" : "s"}
              </span>
            )}
          </div>
          {eventsUnavailable ? (
            <div className="p-5 text-xs leading-5 text-[#e0b0a7]" role="status">
              <span className="font-bold">Events unavailable.</span> {eventsUnavailable}
            </div>
          ) : details.events?.length ? (
            <ol className="divide-y divide-white/[0.055]">
              {details.events.map((event, index) => (
                <li key={`${event.elapsed}-${event.type}-${index}`} className="grid grid-cols-[48px_minmax(0,1fr)] gap-3 px-4 py-4 sm:px-5">
                  <span className="font-mono text-xs font-black text-[var(--green)]">
                    {event.elapsed === null
                      ? "—"
                      : `${event.elapsed}${event.extraTime ? `+${event.extraTime}` : ""}'`}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-bold text-white">
                      {event.type}{event.detail ? ` · ${event.detail}` : ""}
                    </span>
                    <span className="mt-1 block truncate text-[10px] text-[var(--muted)]">
                      {[event.playerName, event.teamName].filter(Boolean).join(" · ") || "Event details unavailable"}
                    </span>
                    {event.assistName && (
                      <span className="mt-1 block text-[9px] text-[#77847d]">Assist: {event.assistName}</span>
                    )}
                  </span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="p-5 text-xs leading-5 text-[var(--muted)]">
              API-Football returned no event records for this fixture.
            </p>
          )}
        </section>

        <section className="border border-white/10 bg-[var(--surface)]">
          <div className="border-b border-white/8 px-4 py-4 sm:px-5">
            <p className="text-[9px] font-black uppercase tracking-[0.17em] text-[var(--green)]">Match data</p>
            <h2 className="mt-1 text-sm font-black">Statistics</h2>
          </div>
          {statsUnavailable ? (
            <div className="p-5 text-xs leading-5 text-[#e0b0a7]" role="status">
              <span className="font-bold">Statistics unavailable.</span> {statsUnavailable}
            </div>
          ) : teamStats?.length ? (
            <>
              <div className="grid grid-cols-[minmax(0,1fr)_auto_auto] gap-3 border-b border-white/[0.055] px-4 py-3 text-[9px] font-bold text-[var(--muted)] sm:px-5">
                <span>Metric</span>
                <span className="max-w-[84px] truncate text-right">{teamStats[0]?.teamName}</span>
                <span className="max-w-[84px] truncate text-right">{teamStats[1]?.teamName}</span>
              </div>
              {teamStats[0]?.statistics.map((statistic, index) => (
                <div
                  key={`${statistic.type}-${index}`}
                  className="grid grid-cols-[minmax(0,1fr)_auto_auto] gap-3 border-b border-white/[0.045] px-4 py-3 text-xs last:border-b-0 sm:px-5"
                >
                  <span className="text-[var(--muted)]">{statistic.type}</span>
                  <span className="min-w-[34px] text-right font-mono font-bold text-white">
                    {valueFor(statistic)}
                  </span>
                  <span className="min-w-[34px] text-right font-mono font-bold text-white">
                    {valueFor(teamStats[1]?.statistics[index])}
                  </span>
                </div>
              ))}
            </>
          ) : (
            <p className="p-5 text-xs leading-5 text-[var(--muted)]">
              API-Football returned no statistics for this fixture.
            </p>
          )}
        </section>

        <section className="border border-white/10 bg-[var(--surface)] lg:col-span-2">
          <div className="border-b border-white/8 px-4 py-4 sm:px-5">
            <p className="text-[9px] font-black uppercase tracking-[0.17em] text-[var(--gold)]">Team selections</p>
            <h2 className="mt-1 text-sm font-black">Lineups</h2>
          </div>
          {lineupsUnavailable ? (
            <div className="p-5 text-xs leading-5 text-[#e0b0a7]" role="status">
              <span className="font-bold">Lineups unavailable.</span> {lineupsUnavailable}
            </div>
          ) : details.lineups?.length ? (
            <div className="grid gap-px bg-white/[0.06] md:grid-cols-2">
              {details.lineups.map((lineup) => (
                <div key={lineup.teamName} className="bg-[var(--surface)] p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xs font-black text-white">{lineup.teamName}</h3>
                    {lineup.formation && (
                      <span className="border border-white/10 px-2 py-1 text-[9px] font-bold text-[var(--gold)]">
                        {lineup.formation}
                      </span>
                    )}
                  </div>
                  {lineup.coachName && (
                    <p className="mt-2 text-[10px] text-[var(--muted)]">Coach: {lineup.coachName}</p>
                  )}
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-[var(--green)]">Starting XI</p>
                      <LineupPlayers players={lineup.startXI} emptyLabel="Not provided" />
                    </div>
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-[var(--gold)]">Substitutes</p>
                      <LineupPlayers players={lineup.substitutes} emptyLabel="Not provided" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="p-5 text-xs leading-5 text-[var(--muted)]">
              API-Football returned no lineups for this fixture.
            </p>
          )}
        </section>

        <section className="border border-white/10 bg-[var(--surface)] lg:col-span-2">
          <div className="flex items-center justify-between border-b border-white/8 px-4 py-4 sm:px-5">
            <div>
              <p className="text-[9px] font-black uppercase tracking-[0.17em] text-[var(--gold)]">Previous meetings</p>
              <h2 className="mt-1 text-sm font-black">Head-to-head</h2>
            </div>
            {details.headToHead && (
              <span className="text-[9px] font-bold uppercase tracking-[0.1em] text-[var(--muted)]">
                {details.headToHead.length} records
              </span>
            )}
          </div>
          {h2hUnavailable ? (
            <div className="p-5 text-xs leading-5 text-[#e0b0a7]" role="status">
              <span className="font-bold">Head-to-head unavailable.</span> {h2hUnavailable}
            </div>
          ) : details.headToHead?.length ? (
            <div className="grid gap-px bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-3">
              {details.headToHead.map((meeting) => (
                <div key={meeting.id} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 bg-[var(--surface)] p-4">
                  <span className="min-w-0">
                    <span className="block truncate text-xs font-bold text-white">
                      {meeting.home.name} <span className="text-[var(--muted)]">vs</span> {meeting.away.name}
                    </span>
                    <span className="mt-1 block text-[9px] text-[var(--muted)]">
                      {formatCasablancaDate(meeting.dateKey)} · {meeting.league.name}
                    </span>
                  </span>
                  <span className="text-right">
                    <span className="block font-mono text-sm font-black tabular-nums text-white">
                      {meeting.goals.home ?? "–"} : {meeting.goals.away ?? "–"}
                    </span>
                    <span className="mt-1 block text-[8px] uppercase text-[var(--muted)]">
                      {meeting.statusLabel}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="p-5 text-xs leading-5 text-[var(--muted)]">
              API-Football returned no previous meetings for these teams.
            </p>
          )}
        </section>
      </section>

      <div className="container-shell pb-8">
        <p className="flex items-start gap-2 text-[10px] leading-5 text-[#68756f]">
          <Activity size={13} className="mt-0.5 shrink-0 text-[var(--green)]/70" />
          Fixture, events, statistics and head-to-head records are supplied by API-Football.
          Last retrieved {formatCasablancaDateTime(details.updatedAt)} Casablanca time.
          Endpoint failures are shown individually and do not imply missing match events.
        </p>
      </div>
    </main>
  );
}

export function FixtureDetailState({ result }: { result: FixtureDetailResult }) {
  return (
    <main className="min-h-[65vh] pt-[68px]">
      <section className="container-shell py-10 sm:py-14">
        <Link
          href="/results"
          className="inline-flex items-center gap-2 text-xs font-bold text-[var(--muted)] transition hover:text-[var(--green)]"
        >
          <ArrowLeft size={14} /> All results
        </Link>
        <ScoreState result={result} />
      </section>
    </main>
  );
}
