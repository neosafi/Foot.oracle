import "server-only";

import { ApiFootballError, createApiFootballClient } from "./api-client";

export interface FootballLeagueRecord {
  league: { id: number; name: string; type?: string; logo?: string | null };
  country: { name: string; code?: string | null; flag?: string | null };
  seasons: { year: number; current?: boolean }[];
}

export async function getLeagues(parameters: {
  id?: number;
  country?: string;
  season?: number;
  current?: boolean;
} = {}): Promise<FootballLeagueRecord[]> {
  const client = createApiFootballClient();
  if (!client) {
    throw new ApiFootballError("API-Football is not configured.", "configuration");
  }

  const query: Record<string, string | number> = {};
  for (const [key, value] of Object.entries(parameters)) {
    if (value !== undefined) query[key] = String(value);
  }

  const response = await client.request<FootballLeagueRecord[]>("/leagues", query);
  return Array.isArray(response) ? response : [];
}
