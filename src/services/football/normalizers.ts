import type {
  FixtureStatus,
  FootballEvent,
  FootballFixture,
  FootballLineup,
  FootballLineupPlayer,
  FootballTeamStatistics,
} from "./types";
import {
  competitionLogoUrl,
  countryFlagUrl,
  teamLogoUrl,
} from "./assets";

type ApiObject = Record<string, unknown>;

function asObject(value: unknown): ApiObject | null {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as ApiObject)
    : null;
}

function asText(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function asId(value: unknown): number | null {
  return typeof value === "number" && Number.isSafeInteger(value) && value > 0
    ? value
    : null;
}

function asElapsed(value: unknown): number | null {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0
    ? value
    : null;
}

export function normalizeScore(value: unknown): number | null {
  if (typeof value === "number") {
    return Number.isSafeInteger(value) && value >= 0 ? value : null;
  }

  if (typeof value === "string" && /^\d+$/.test(value.trim())) {
    const parsed = Number(value);
    return Number.isSafeInteger(parsed) ? parsed : null;
  }

  return null;
}

export function normalizeFixtureStatus(
  statusValue: unknown,
): { status: FixtureStatus; code: string; label: string; elapsed: number | null } {
  const status = asObject(statusValue);
  const code = (asText(status?.short) ?? "").toUpperCase();
  const longLabel = asText(status?.long);
  const normalizedLabel = (longLabel ?? "").toLowerCase();
  const elapsed = asElapsed(status?.elapsed);

  if (
    ["1H", "HT", "2H", "ET", "BT", "P", "INT", "LIVE"].includes(code) ||
    normalizedLabel.includes("in progress") ||
    normalizedLabel.includes("half-time")
  ) {
    return { status: "live", code, label: longLabel ?? (code || "Live"), elapsed };
  }

  if (
    ["FT", "AET", "PEN", "AWD", "WO"].includes(code) ||
    normalizedLabel.includes("match finished") ||
    normalizedLabel.includes("finished")
  ) {
    return { status: "finished", code, label: longLabel ?? (code || "Finished"), elapsed };
  }

  if (
    ["NS", "TBD"].includes(code) ||
    normalizedLabel.includes("not started") ||
    normalizedLabel.includes("scheduled")
  ) {
    return { status: "upcoming", code, label: longLabel ?? (code || "Not started"), elapsed };
  }

  if (code === "PST" || normalizedLabel.includes("postponed")) {
    return { status: "postponed", code, label: longLabel ?? (code || "Postponed"), elapsed };
  }

  if (
    ["CANC", "ABD"].includes(code) ||
    normalizedLabel.includes("cancelled") ||
    normalizedLabel.includes("canceled") ||
    normalizedLabel.includes("abandoned")
  ) {
    return { status: "cancelled", code, label: longLabel ?? (code || "Cancelled"), elapsed };
  }

  return {
    status: "other",
    code,
    label: longLabel ?? (code || "Status unavailable"),
    elapsed,
  };
}

export function toCasablancaDateKey(value: string | Date): string | null {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Casablanca",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((item) => item.type === type)?.value;
  const year = part("year");
  const month = part("month");
  const day = part("day");
  return year && month && day ? `${year}-${month}-${day}` : null;
}

export function shiftDateKey(dateKey: string, days: number): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateKey);
  if (!match || !Number.isInteger(days)) {
    throw new RangeError("A valid YYYY-MM-DD date and whole-day offset are required.");
  }

  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  if (
    date.getUTCFullYear() !== Number(match[1]) ||
    date.getUTCMonth() !== Number(match[2]) - 1 ||
    date.getUTCDate() !== Number(match[3])
  ) {
    throw new RangeError("A valid calendar date is required.");
  }

  date.setUTCDate(date.getUTCDate() + days);
  return [
    date.getUTCFullYear().toString().padStart(4, "0"),
    (date.getUTCMonth() + 1).toString().padStart(2, "0"),
    date.getUTCDate().toString().padStart(2, "0"),
  ].join("-");
}

export function getCasablancaDateWindow(centerDate: string): string[] {
  return [-1, 0, 1].map((offset) => shiftDateKey(centerDate, offset));
}

export function formatCasablancaDate(dateKey: string, options?: Intl.DateTimeFormatOptions): string {
  const date = new Date(`${dateKey}T12:00:00.000Z`);
  if (Number.isNaN(date.getTime())) return dateKey;
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Casablanca",
    weekday: "short",
    day: "numeric",
    month: "short",
    ...options,
  }).format(date);
}

export function formatCasablancaTime(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Time unavailable";
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Casablanca",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(date);
}

export function formatCasablancaDateTime(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Update time unavailable";
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Casablanca",
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(date);
}

export function normalizeFixture(value: unknown): FootballFixture | null {
  const root = asObject(value);
  const fixture = asObject(root?.fixture);
  const league = asObject(root?.league);
  const teams = asObject(root?.teams);
  const home = asObject(teams?.home);
  const away = asObject(teams?.away);
  const apiStatus = asObject(fixture?.status);
  const id = asId(fixture?.id);
  const kickoffAt = asText(fixture?.date);
  const homeId = asId(home?.id);
  const awayId = asId(away?.id);
  const homeName = asText(home?.name);
  const awayName = asText(away?.name);
  const leagueId = asId(league?.id);
  const leagueName = asText(league?.name);
  const country = asText(league?.country);
  const countryCode = asText(league?.countryCode);
  const leagueLogo = asText(league?.logo);
  const countryFlag = asText(league?.flag);
  const dateKey = kickoffAt ? toCasablancaDateKey(kickoffAt) : null;

  if (
    !id ||
    !kickoffAt ||
    !dateKey ||
    !homeId ||
    !awayId ||
    !homeName ||
    !awayName ||
    !leagueId ||
    !leagueName
  ) {
    return null;
  }

  const normalizedStatus = normalizeFixtureStatus(apiStatus);
  const season = asElapsed(league?.season);
  const score = asObject(root?.score);
  const halftime = asObject(score?.halftime);

  return {
    id,
    kickoffAt,
    dateKey,
    status: normalizedStatus.status,
    statusCode: normalizedStatus.code,
    statusLabel: normalizedStatus.label,
    elapsed: normalizedStatus.elapsed,
    home: { id: homeId, name: homeName, logo: teamLogoUrl(homeId) },
    away: { id: awayId, name: awayName, logo: teamLogoUrl(awayId) },
    league: {
      id: leagueId,
      name: leagueName,
      country: country ?? "",
      countryCode,
      logo: competitionLogoUrl(leagueId) ?? leagueLogo,
      flag: countryFlagUrl(countryCode, countryFlag),
      season,
      round: asText(league?.round),
    },
    goals: {
      home: normalizeScore(root?.goals && asObject(root.goals)?.home),
      away: normalizeScore(root?.goals && asObject(root.goals)?.away),
      halftime: {
        home: normalizeScore(halftime?.home),
        away: normalizeScore(halftime?.away),
      },
    },
  };
}

export function normalizeFixtures(value: unknown): FootballFixture[] {
  if (!Array.isArray(value)) return [];
  return value
    .map(normalizeFixture)
    .filter((fixture): fixture is FootballFixture => fixture !== null);
}

export function normalizeLineups(value: unknown): FootballLineup[] {
  if (!Array.isArray(value)) return [];

  return value.flatMap((item) => {
    const lineup = asObject(item);
    const team = asObject(lineup?.team);
    const coach = asObject(lineup?.coach);
    const teamName = asText(team?.name);
    if (!teamName) return [];

    const normalizePlayers = (entries: unknown): FootballLineupPlayer[] =>
      Array.isArray(entries)
        ? entries.flatMap((entry) => {
            const playerRecord = asObject(entry);
            const player = asObject(playerRecord?.player);
            const name = asText(player?.name);
            return name ? [{ id: asId(player?.id), name }] : [];
          })
        : [];

    const startXI = normalizePlayers(lineup?.startXI);
    const substitutes = normalizePlayers(lineup?.substitutes);

    return [{
      teamName,
      coachName: asText(coach?.name),
      formation: asText(lineup?.formation),
      startXI,
      substitutes,
    }];
  });
}

export function normalizeEvents(value: unknown): FootballEvent[] {
  if (!Array.isArray(value)) return [];

  return value.flatMap((item) => {
    const event = asObject(item);
    if (!event) return [];

    const time = asObject(event.time);
    const team = asObject(event.team);
    const player = asObject(event.player);
    const assist = asObject(event.assist);
    const type = asText(event.type);
    const detail = asText(event.detail);
    if (!type && !detail) return [];

    return [{
      elapsed: asElapsed(time?.elapsed),
      extraTime: asElapsed(time?.extra),
      teamName: asText(team?.name),
      playerName: asText(player?.name),
      assistName: asText(assist?.name),
      type: type ?? "Event",
      detail: detail ?? "",
      comments: asText(event.comments),
    }];
  });
}

export function normalizeStatistics(value: unknown): FootballTeamStatistics[] {
  if (!Array.isArray(value)) return [];

  return value.flatMap((item) => {
    const team = asObject(item);
    const teamName = asText(team?.team && asObject(team.team)?.name);
    if (!teamName || !Array.isArray(team?.statistics)) return [];

    const statistics = team.statistics.flatMap((entry) => {
      const statistic = asObject(entry);
      const type = asText(statistic?.type);
      if (!type) return [];
      const rawValue = statistic?.value;
      const normalizedValue =
        typeof rawValue === "string" || (typeof rawValue === "number" && Number.isFinite(rawValue))
          ? rawValue
          : null;
      return [{ type, value: normalizedValue }];
    });

    return [{
      teamId: asId(team?.team && asObject(team.team)?.id),
      teamName,
      statistics,
    }];
  });
}
