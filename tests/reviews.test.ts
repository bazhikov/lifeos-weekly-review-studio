import assert from "node:assert/strict";
import { test } from "node:test";
import { summarizeRatings } from "../src/features/weekly-review/ratings.ts";
import { getWeek, getWeekOverview } from "../src/features/weekly-review/reviews.ts";

test("reviewed weeks preserve a missing day", () => {
  const week = getWeek("3");
  assert.ok(week && week.status === "reviewed");
  assert.equal(week.checkIns.length, 7);
  assert.equal(week.checkIns[4].ratings, null);
  assert.equal(week.checkIns[0].ratings?.work, 6);
});

test("planned weeks expose goals without review observations", () => {
  const week = getWeek("4");
  assert.ok(week && week.status === "planned");
  assert.ok(week.goals.length > 0);
  assert.equal("checkIns" in week, false);
});

test("invalid or noncanonical week IDs do not resolve", () => {
  for (const input of ["0", "13", "3x", "03", "", " 3", "-1"]) {
    assert.equal(getWeek(input), undefined, input);
  }
});

test("the overview spans exactly twelve weeks with three reviews", () => {
  const weeks = getWeekOverview();
  assert.equal(weeks.length, 12);
  assert.deepEqual(weeks.filter((week) => week.status === "reviewed").map((week) => week.number), [1, 2, 3]);
  assert.equal(weeks.at(-1)?.number, 12);
});

test("metric averages exclude missing days, while zero remains a real rating", () => {
  assert.deepEqual(summarizeRatings([6, 0, null, 9]), { average: 5, ratedDays: 3 });
  assert.deepEqual(summarizeRatings([null]), { average: null, ratedDays: 0 });
});
