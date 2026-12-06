import type { Prediction, PredictionResult } from "@/types/prediction";

export const demoPredictions: Prediction[] = [
  {
    id: "demo-1",
    fixtureId: "demo-rma-bar",
    homeTeam: "Real Madrid",
    awayTeam: "Barcelona",
    homeCode: "RM",
    awayCode: "BC",
    competition: "La Liga",
    kickoffAt: "2027-03-14T20:00:00Z",
    predictedHomeGoals: 2,
    predictedAwayGoals: 1,
    homeWinProbability: 48,
    drawProbability: 27,
    awayWinProbability: 25,
    scoreProbabilities: [
      { outcome: "home", value: 48 },
      { outcome: "draw", value: 27 },
      { outcome: "away", value: 25 },
    ],
    explanation:
      "Demonstration scenario: a compact profile where recent attacking form and home advantage create a slight edge.",
    publishedAt: "2027-03-12T10:00:00Z",
    status: "demo",
  },
  {
    id: "demo-2",
    fixtureId: "demo-mci-ars",
    homeTeam: "Manchester City",
    awayTeam: "Arsenal",
    homeCode: "MC",
    awayCode: "AR",
    competition: "Premier League",
    kickoffAt: "2027-04-03T17:30:00Z",
    predictedHomeGoals: 1,
    predictedAwayGoals: 1,
    homeWinProbability: 41,
    drawProbability: 32,
    awayWinProbability: 27,
    scoreProbabilities: [
      { outcome: "home", value: 41 },
      { outcome: "draw", value: 32 },
      { outcome: "away", value: 27 },
    ],
    explanation:
      "Demonstration scenario: strong defensive profiles and narrow margins point toward a balanced forecast.",
    publishedAt: "2027-04-01T09:30:00Z",
    status: "demo",
  },
  {
    id: "demo-3",
    fixtureId: "demo-int-nap",
    homeTeam: "Inter",
    awayTeam: "Napoli",
    homeCode: "IN",
    awayCode: "NA",
    competition: "Serie A",
    kickoffAt: "2027-04-18T18:45:00Z",
    predictedHomeGoals: 2,
    predictedAwayGoals: 0,
    homeWinProbability: 54,
    drawProbability: 24,
    awayWinProbability: 22,
    scoreProbabilities: [
      { outcome: "home", value: 54 },
      { outcome: "draw", value: 24 },
      { outcome: "away", value: 22 },
    ],
    explanation:
      "Demonstration scenario: a fictional low-risk defensive projection with a modest home advantage.",
    publishedAt: "2027-04-16T11:15:00Z",
    status: "demo",
  },
];

export const verifiedHistoryPreview: PredictionResult[] = [];
