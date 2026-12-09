import "server-only";

import { ApiFootballError, createApiFootballClient } from "./api-client";

export interface FootballTeamRecord {
  team: { id: number; name: string; code?: string | null; logo?: string | null };
  venue?: { name?: string | null; city?: string | null; capacity?: number | null } | null;
}

export async function getTeam(teamId: number): Promise<FootballTeamRecord | null> {
  const client = createApiFootballClient();
  if (!client) {
    throw new ApiFootballError("API-Football is not configured.", "configuration");
  }

  const response = await client.request<FootballTeamRecord[]>("/teams", { id: teamId });
  return Array.isArray(response) ? response[0] ?? null : null;
}

export async function getTeamsByLeague(
  leagueId: number,
  season: number,
): Promise<FootballTeamRecord[]> {
  const client = createApiFootballClient();
  if (!client) {
    throw new ApiFootballError("API-Football is not configured.", "configuration");
  }

  const response = await client.request<FootballTeamRecord[]>("/teams", {
    league: leagueId,
    season,
  });
  return Array.isArray(response) ? response : [];
}
