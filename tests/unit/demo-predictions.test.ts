import { describe, expect, it } from "vitest";

import { demoPredictions } from "../../src/data/demo-predictions";

describe("demo predictions", () => {
  it("keeps every probability distribution balanced to 100 percent", () => {
    for (const prediction of demoPredictions) {
      expect(
        prediction.homeWinProbability +
          prediction.drawProbability +
          prediction.awayWinProbability,
      ).toBe(100);
    }
  });

  it("marks demo fixtures explicitly", () => {
    expect(demoPredictions.length).toBeGreaterThan(0);
    for (const prediction of demoPredictions) {
      expect(prediction.status).toBeTruthy();
    }
  });
});
