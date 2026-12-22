import { describe, expect, it } from "vitest";
import { getSeasonalGreeting } from "./season";

const at = (s: string) => getSeasonalGreeting(new Date(s));

describe("getSeasonalGreeting", () => {
  it("wishes happy holidays in December, for the current year", () => {
    expect(at("2026-12-01T12:00:00Z")).toEqual({ kind: "holidays", year: 2026 });
    expect(at("2026-12-22T12:00:00Z")).toEqual({ kind: "holidays", year: 2026 });
  });

  it("wishes a happy new year in January", () => {
    expect(at("2027-01-31T12:00:00Z")).toEqual({ kind: "newYear", year: 2027 });
  });

  it("switches at midnight in Paris, not UTC", () => {
    expect(at("2026-11-30T23:30:00Z")).toEqual({ kind: "holidays", year: 2026 });
    expect(at("2026-12-31T22:59:00Z")).toEqual({ kind: "holidays", year: 2026 });
    expect(at("2026-12-31T23:00:00Z")).toEqual({ kind: "newYear", year: 2027 });
    expect(at("2027-01-31T23:00:00Z")).toBeNull();
  });

  it("is empty the rest of the year", () => {
    expect(at("2026-11-30T12:00:00Z")).toBeNull();
    expect(at("2027-02-01T12:00:00Z")).toBeNull();
    expect(at("2027-07-14T12:00:00Z")).toBeNull();
  });
});
