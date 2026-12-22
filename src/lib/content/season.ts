import { getBuildNow } from "../dates";

export interface SeasonalGreeting {
  kind: "holidays" | "newYear";
  /** Calendar year in Paris: the year ending for "holidays", the year starting for "newYear" */
  year: number;
}

/** Greeting for the home page when no evening is planned: December and January (Paris time), otherwise null. */
export function getSeasonalGreeting(now: Date = getBuildNow()): SeasonalGreeting | null {
  const parts = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "numeric",
    timeZone: "Europe/Paris",
  }).formatToParts(now);
  const pick = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  const year = pick("year");
  const month = pick("month");
  if (month === 12) return { kind: "holidays", year };
  if (month === 1) return { kind: "newYear", year };
  return null;
}
