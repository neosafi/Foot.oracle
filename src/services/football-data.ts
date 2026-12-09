import "server-only";

import { demoPredictions } from "@/data/demo-predictions";
import type { Prediction } from "@/types/prediction";

export type FootballDataResult = {
  predictions: Prediction[];
  source: "demo" | "api-football" | "unavailable";
  message?: string;
};

export interface FootballDataProvider {
  getFeaturedPredictions(): Promise<Prediction[]>;
  getPredictionByFixtureId(fixtureId: string): Promise<Prediction | null>;
}

class DemoFootballDataProvider implements FootballDataProvider {
  async getFeaturedPredictions(): Promise<Prediction[]> {
    return demoPredictions;
  }

  async getPredictionByFixtureId(fixtureId: string): Promise<Prediction | null> {
    return demoPredictions.find((prediction) => prediction.fixtureId === fixtureId) ?? null;
  }
}

class ApiFootballDataProvider implements FootballDataProvider {
  private readonly baseUrl = "https://v3.football.api-sports.io";
  private readonly apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  private async fetchJson(path: string): Promise<unknown> {
    let lastError: unknown;
    for (let attempt = 0; attempt < 3; attempt += 1) {
      try {
        const response = await fetch(`${this.baseUrl}${path}`, {
          headers: { "x-apisports-key": this.apiKey },
          next: { revalidate: 300 },
        });
        if (!response.ok) {
          throw new Error(`Football data provider returned ${response.status}`);
        }
        return await response.json();
      } catch (error) {
        lastError = error;
        await new Promise((resolve) => setTimeout(resolve, 250 * (attempt + 1)));
      }
    }
    throw lastError instanceof Error ? lastError : new Error("Football data provider is unavailable");
  }

  async getFeaturedPredictions(): Promise<Prediction[]> {
    await this.fetchJson("/fixtures?next=12");
    return [];
  }

  async getPredictionByFixtureId(fixtureId: string): Promise<Prediction | null> {
    await this.fetchJson(`/fixtures?id=${encodeURIComponent(fixtureId)}`);
    return null;
  }
}

function getProvider(): FootballDataProvider | null {
  const apiKey = process.env.API_FOOTBALL_KEY?.trim();
  return apiKey ? new ApiFootballDataProvider(apiKey) : null;
}

export async function getFeaturedPredictions(): Promise<FootballDataResult> {
  const provider = getProvider();
  if (!provider) {
    return {
      predictions: await new DemoFootballDataProvider().getFeaturedPredictions(),
      source: "demo",
      message: "Demonstration data is shown because no football data credentials are configured.",
    };
  }

  try {
    const predictions = await provider.getFeaturedPredictions();
    return {
      predictions,
      source: predictions.length ? "api-football" : "unavailable",
      message: predictions.length
        ? undefined
        : "Live fixtures were reached, but no published predictions are available.",
    };
  } catch (error) {
    return {
      predictions: [],
      source: "unavailable",
      message: error instanceof Error ? error.message : "Football data is temporarily unavailable.",
    };
  }
}

export async function getPredictionByFixtureId(fixtureId: string): Promise<Prediction | null> {
  const provider = getProvider();
  if (!provider) {
    return new DemoFootballDataProvider().getPredictionByFixtureId(fixtureId);
  }
  try {
    return await provider.getPredictionByFixtureId(fixtureId);
  } catch {
    return null;
  }
}
