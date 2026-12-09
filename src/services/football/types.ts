export type FixtureStatus =
  | "live"
  | "finished"
  | "upcoming"
  | "postponed"
  | "cancelled"
  | "other";

export type FixtureStatusFilter = "all" | "live" | "finished" | "upcoming" | "other";

export interface FootballTeam {
  id: number;
  name: string;
  logo: string | null;
}

export interface FootballLeague {
  id: number;
  name: string;
  country: string;
  countryCode: string | null;
  logo: string | null;
  flag: string | null;
  season: number | null;
  round: string | null;
}

export interface FootballFixture {
  id: number;
  kickoffAt: string;
  dateKey: string;
  status: FixtureStatus;
  statusCode: string;
  statusLabel: string;
  elapsed: number | null;
  home: FootballTeam;
  away: FootballTeam;
  league: FootballLeague;
  goals: {
    home: number | null;
    away: number | null;
    halftime: {
      home: number | null;
      away: number | null;
    };
  };
}

export interface FootballEvent {
  elapsed: number | null;
  extraTime: number | null;
  teamName: string | null;
  playerName: string | null;
  assistName: string | null;
  type: string;
  detail: string;
  comments: string | null;
}

export interface FootballStatistic {
  type: string;
  value: string | number | null;
}

export interface FootballTeamStatistics {
  teamId: number | null;
  teamName: string;
  statistics: FootballStatistic[];
}

export interface FootballLineup {
  teamName: string;
  coachName: string | null;
  formation: string | null;
  startXI: FootballLineupPlayer[];
  substitutes: FootballLineupPlayer[];
}

export interface FootballLineupPlayer {
  id: number | null;
  name: string;
}

export interface FixtureDetails {
  fixture: FootballFixture;
  events: FootballEvent[] | null;
  statistics: FootballTeamStatistics[] | null;
  lineups: FootballLineup[] | null;
  headToHead: FootballFixture[] | null;
  updatedAt: string;
  unavailable: {
    endpoint: "events" | "statistics" | "head-to-head" | "lineups";
    message: string;
  }[];
}

export type FixtureFeedResult =
  | {
      kind: "ready";
      fixtures: FootballFixture[];
      updatedAt: string;
      warning?: string;
    }
  | {
      kind: "setup-required";
      message: string;
    }
  | {
      kind: "error";
      message: string;
    };

export type FixtureDetailResult =
  | { kind: "ready"; details: FixtureDetails }
  | { kind: "setup-required"; message: string }
  | { kind: "not-found" }
  | { kind: "error"; message: string };

export interface ApiFootballEnvelope<T> {
  response?: T;
  errors?: unknown;
}
