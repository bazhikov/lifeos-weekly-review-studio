import { dayNames, habits, plan, reviewFixtures, type Task } from "./fixtures.ts";
import type { Ratings } from "./ratings.ts";

export type CheckIn = { day: (typeof dayNames)[number]; ratings: Ratings | null };
type WeekBase = { number: number; dateRange: string; goals: readonly string[] };
type PlannedWeek = WeekBase & { status: "planned" };
export type ReviewedWeek = WeekBase & {
  status: "reviewed";
  checkIns: readonly CheckIn[];
  focus: string;
  tasks: readonly Task[];
  habits: ReadonlyArray<{ label: string; completed: number; goal: number }>;
};
export type Week = PlannedWeek | ReviewedWeek;

const dayMs = 86_400_000;
const cycleStart = Date.UTC(2026, 9, 4);
const dateFormat = new Intl.DateTimeFormat("en", { month: "short", day: "numeric", timeZone: "UTC" });

const weeks: readonly Week[] = plan.map((goals, index): Week => {
  const number = index + 1;
  const start = cycleStart + index * 7 * dayMs;
  const base = { number, dateRange: dateFormat.formatRange(start, start + 6 * dayMs), goals };
  const review = reviewFixtures[number];
  if (!review) return { ...base, status: "planned" };

  const checkIns = review.ratings.map((row, day): CheckIn => ({
    day: dayNames[day],
    ratings: row === null ? null : { work: row[0], mood: row[1], training: row[2], social: row[3] },
  }));

  return {
    ...base,
    status: "reviewed",
    focus: review.focus,
    checkIns,
    tasks: review.tasks,
    habits: habits.map(({ id, label, goal }) => ({ label, completed: review.completed[id].length, goal })),
  };
});

export function getWeek(rawWeek: string): Week | undefined {
  if (!/^(?:[1-9]|1[0-2])$/.test(rawWeek)) return undefined;
  return weeks[Number(rawWeek) - 1];
}

export function getWeekOverview(): readonly Week[] {
  return weeks;
}
