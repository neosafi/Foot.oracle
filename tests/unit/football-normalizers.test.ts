import { describe, expect, it } from "vitest";
import {
  getCasablancaDateWindow,
  normalizeFixture,
  normalizeFixtureStatus,
  normalizeScore,
  shiftDateKey,
  toCasablancaDateKey,
} from "../../src/services/football/normalizers";

describe("football result normalization", () => {
  it("accepts valid zero and integer scores without inventing malformed values", () => {
    expect(normalizeScore(0)).toBe(0);
    expect(normalizeScore("2")).toBe(2);
    expect(normalizeScore(null)).toBeNull();
    expect(normalizeScore(-1)).toBeNull();
    expect(normalizeScore(1.5)).toBeNull();
    expect(normalizeScore("2 goals")).toBeNull();
  });

  it("normalizes API-Football statuses into display filters", () => {
    expect(normalizeFixtureStatus({ short: "2H", long: "Second Half", elapsed: 63 }).status).toBe("live");
    expect(normalizeFixtureStatus({ short: "FT", long: "Match Finished" }).status).toBe("finished");
    expect(normalizeFixtureStatus({ short: "NS", long: "Not Started" }).status).toBe("upcoming");
    expect(normalizeFixtureStatus({ short: "PST", long: "Match Postponed" }).status).toBe("postponed");
    expect(normalizeFixtureStatus({ short: "CANC", long: "Match Cancelled" }).status).toBe("cancelled");
    expect(normalizeFixtureStatus({ short: "XYZ", long: "Provider status" }).status).toBe("other");
  });

  it("groups a UTC kickoff under its Casablanca calendar date", () => {
    expect(toCasablancaDateKey("2026-01-15T23:30:00.000Z")).toBe("2026-01-16");
    expect(toCasablancaDateKey("not-a-date")).toBeNull();
  });

  it("shifts date windows across month and year boundaries", () => {
    expect(shiftDateKey("2024-02-28", 1)).toBe("2024-02-29");
    expect(shiftDateKey("2026-12-31", 1)).toBe("2027-01-01");
    expect(getCasablancaDateWindow("2026-06-01")).toEqual([
      "2026-05-31",
      "2026-06-01",
      "2026-06-02",
    ]);
    expect(() => shiftDateKey("2026-02-30", 1)).toThrow(RangeError);
  });

  it("normalizes actual fixture scores while rejecting incomplete fixture records", () => {
    const rawFixture = {
      fixture: {
        id: 501,
        date: "2026-01-15T23:30:00.000Z",
        status: { short: "FT", long: "Match Finished", elapsed: 90 },
      },
      league: { id: 61, name: "Competition", country: "Country", season: 2026, round: "Round 1" },
      teams: {
        home: { id: 10, name: "Home Club" },
        away: { id: 11, name: "Away Club" },
      },
      goals: { home: 0, away: 2 },
    };

    expect(normalizeFixture(rawFixture)).toMatchObject({
      id: 501,
      dateKey: "2026-01-16",
      status: "finished",
      goals: { home: 0, away: 2 },
      home: { id: 10, name: "Home Club" },
    });
    expect(normalizeFixture({ ...rawFixture, goals: { home: "?", away: -1 } })?.goals).toEqual({
      home: null,
      away: null,
      halftime: { home: null, away: null },
    });
    expect(normalizeFixture({ ...rawFixture, teams: {} })).toBeNull();
  });
});
