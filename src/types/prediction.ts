export type PredictionProbability = {
  outcome: "home" | "draw" | "away";
  value: number;
};

export type Prediction = {
  id: string;
  fixtureId: string;
  homeTeam: string;
  awayTeam: string;
  homeCode: string;
  awayCode: string;
  competition: string;
  kickoffAt: string;
  predictedHomeGoals: number;
  predictedAwayGoals: number;
  homeWinProbability: number;
  drawProbability: number;
  awayWinProbability: number;
  scoreProbabilities: PredictionProbability[];
  explanation: string;
  publishedAt: string;
  status: "demo" | "preview";
};

export type MatchStatistics = {
  form: string[];
  goalsScored: number;
  goalsConceded: number;
  homeAway: string;
};

export type PredictionResult = {
  id: string;
  fixture: string;
  publishedAt: string;
  predictedScore: string;
  finalScore: string;
  outcome: "exact" | "incorrect" | "pending";
  model: string;
};
