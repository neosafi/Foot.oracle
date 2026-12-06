export type Team = {
  id: string;
  name: string;
  shortName: string;
  color: string;
};

export type Competition = {
  id: string;
  name: string;
  region: string;
  code: string;
};

export type Fixture = {
  id: string;
  homeTeam: Team;
  awayTeam: Team;
  competition: Competition;
  kickoffAt: string;
};
