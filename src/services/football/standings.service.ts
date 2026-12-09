import "server-only";

import { ApiFootballError, createApiFootballClient } from "./api-client";

export interface FootballStandingRecord {
  rank: number;
  team: { id: number; name: string; logo?: string | null };
  points: number;
  goalsDiff: number;
  group?: string | null;
  form?: string | null;
  status?: string | null;
  description?: string | null;
  all?: {
    played: number;
    win: number;
    draw: number;
    lose: number;
    goals: { for: number; against: number };
  };
}

export async function getStandings(
  leagueId: number,
  season: number,
): Promise<FootballStandingRecord[][]> {
  const client = createApiFootballClient();
  if (!client) {
    throw new ApiFootballError("API-Football is not configured.", "configuration");
  }

  const response = await client.request<
    { league?: { standings?: FootballStandingRecord[][] } }[]
  >("/standings", { league: leagueId, season });
  return Array.isArray(response) ? response[0]?.league?.standings ?? [] : [];
}
