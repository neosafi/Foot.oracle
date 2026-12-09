import "server-only";

import {
  ApiFootballError,
  createApiFootballClient,
  getSafeApiErrorMessage,
} from "./api-client";
import {
  getCasablancaDateWindow,
  toCasablancaDateKey,
  normalizeEvents,
  normalizeFixture,
  normalizeFixtures,
  normalizeLineups,
  normalizeStatistics,
} from "./normalizers";
import type {
  FixtureDetailResult,
  FixtureDetails,
  FixtureFeedResult,
  FootballEvent,
  FootballFixture,
  FootballLineup,
  FootballTeamStatistics,
} from "./types";

const CASABLANCA_TIMEZONE = "Africa/Casablanca";

export async function getFixturesByDate(date: string): Promise<FootballFixture[]> {
  const client = createApiFootballClient();
  if (!client) {
    throw new ApiFootballError(
      "API-Football is not configured. Add API_FOOTBALL_KEY to .env.local.",
      "configuration",
    );
  }

  const today = toCasablancaDateKey(new Date());
  const revalidate = date === today ? 30 : 300;
  const response = await client.request<unknown>(
    "/fixtures",
    { date, timezone: CASABLANCA_TIMEZONE },
    revalidate,
  );
  return normalizeFixtures(response);
}

export async function getFixtureById(fixtureId: number): Promise<FootballFixture | null> {
  const client = createApiFootballClient();
  if (!client) {
    throw new ApiFootballError(
      "API-Football is not configured. Add API_FOOTBALL_KEY to .env.local.",
      "configuration",
    );
  }

  const response = await client.request<unknown[]>(
    "/fixtures",
    { id: fixtureId, timezone: CASABLANCA_TIMEZONE },
    30,
  );
  return normalizeFixture(Array.isArray(response) ? response[0] : null);
}

export async function getFixtureEvents(fixtureId: number): Promise<FootballEvent[]> {
  const client = createApiFootballClient();
  if (!client) {
    throw new ApiFootballError("API-Football is not configured.", "configuration");
  }

  const response = await client.request<unknown>(
    "/fixtures/events",
    { fixture: fixtureId },
    30,
  );
  return normalizeEvents(response);
}

export async function getFixtureStatistics(
  fixtureId: number,
): Promise<FootballTeamStatistics[]> {
  const client = createApiFootballClient();
  if (!client) {
    throw new ApiFootballError("API-Football is not configured.", "configuration");
  }

  const response = await client.request<unknown>(
    "/fixtures/statistics",
    { fixture: fixtureId },
    30,
  );
  return normalizeStatistics(response);
}

export async function getFixtureLineups(fixtureId: number): Promise<FootballLineup[]> {
  const client = createApiFootballClient();
  if (!client) {
    throw new ApiFootballError("API-Football is not configured.", "configuration");
  }

  const response = await client.request<unknown>(
    "/fixtures/lineups",
    { fixture: fixtureId },
    300,
  );
  return normalizeLineups(response);
}

export async function getHeadToHead(
  homeTeamId: number,
  awayTeamId: number,
): Promise<FootballFixture[]> {
  const client = createApiFootballClient();
  if (!client) {
    throw new ApiFootballError("API-Football is not configured.", "configuration");
  }

  const response = await client.request<unknown>(
    "/fixtures/headtohead",
    {
      h2h: `${homeTeamId}-${awayTeamId}`,
      last: 10,
      timezone: CASABLANCA_TIMEZONE,
    },
    300,
  );
  return normalizeFixtures(response);
}

export async function getFixtureFeedForDate(date: string): Promise<FixtureFeedResult> {
  if (!createApiFootballClient()) {
    return {
      kind: "setup-required",
      message: "Add API_FOOTBALL_KEY to .env.local to load verified API-Football fixtures.",
    };
  }

  try {
    return {
      kind: "ready",
      fixtures: await getFixturesByDate(date),
      updatedAt: new Date().toISOString(),
    };
  } catch (error) {
    return { kind: "error", message: getSafeApiErrorMessage(error) };
  }
}

export async function getFixtureFeedWindow(centerDate: string): Promise<FixtureFeedResult> {
  if (!createApiFootballClient()) {
    return {
      kind: "setup-required",
      message: "Add API_FOOTBALL_KEY to .env.local to load verified API-Football fixtures.",
    };
  }

  const dates = getCasablancaDateWindow(centerDate);
  const results = await Promise.allSettled(dates.map((date) => getFixturesByDate(date)));
  const fixtures: FootballFixture[] = [];
  const failures: unknown[] = [];

  results.forEach((result) => {
    if (result.status === "fulfilled") fixtures.push(...result.value);
    else failures.push(result.reason);
  });

  if (failures.length === results.length) {
    return { kind: "error", message: getSafeApiErrorMessage(failures[0]) };
  }

  return {
    kind: "ready",
    fixtures,
    updatedAt: new Date().toISOString(),
    ...(failures.length
      ? {
          warning:
            "Some dates could not be refreshed. Results from available dates are still shown.",
        }
      : {}),
  };
}

export async function getFixtureDetails(fixtureId: number): Promise<FixtureDetailResult> {
  if (!createApiFootballClient()) {
    return {
      kind: "setup-required",
      message: "Add API_FOOTBALL_KEY to .env.local to load verified fixture details.",
    };
  }

  const [fixtureResult, eventsResult, statisticsResult, lineupsResult] = await Promise.allSettled([
    getFixtureById(fixtureId),
    getFixtureEvents(fixtureId),
    getFixtureStatistics(fixtureId),
    getFixtureLineups(fixtureId),
  ]);

  if (fixtureResult.status === "rejected") {
    return { kind: "error", message: getSafeApiErrorMessage(fixtureResult.reason) };
  }
  if (!fixtureResult.value) return { kind: "not-found" };

  const fixture = fixtureResult.value;
  const unavailable: FixtureDetails["unavailable"] = [];

  let events: FootballEvent[] | null = null;
  if (eventsResult.status === "fulfilled") events = eventsResult.value;
  else {
    unavailable.push({
      endpoint: "events",
      message: getSafeApiErrorMessage(eventsResult.reason),
    });
  }

  let statistics: FootballTeamStatistics[] | null = null;
  if (statisticsResult.status === "fulfilled") statistics = statisticsResult.value;
  else {
    unavailable.push({
      endpoint: "statistics",
      message: getSafeApiErrorMessage(statisticsResult.reason),
    });
  }

  let lineups: FootballLineup[] | null = null;
  if (lineupsResult.status === "fulfilled") lineups = lineupsResult.value;
  else {
    unavailable.push({
      endpoint: "lineups",
      message: getSafeApiErrorMessage(lineupsResult.reason),
    });
  }

  let headToHead: FootballFixture[] | null = null;
  try {
    headToHead = await getHeadToHead(fixture.home.id, fixture.away.id);
  } catch (error) {
    unavailable.push({
      endpoint: "head-to-head",
      message: getSafeApiErrorMessage(error),
    });
  }

  return {
    kind: "ready",
    details: {
      fixture,
      events,
      statistics,
      lineups,
      headToHead,
      updatedAt: new Date().toISOString(),
      unavailable,
    },
  };
}
