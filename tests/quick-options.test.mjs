import test from "node:test";
import assert from "node:assert/strict";
import { quickDays } from "../app.mjs";

test("List days with at least one meal requiring at most 20 minutes of prep", () => {
  const rows = [
    { day: "Monday", prepMinutes: 20 },
    { day: "Monday", prepMinutes: 10 },
    { day: "Friday", prepMinutes: 21 }
  ];
  assert.equal(quickDays(rows), "Prep in 20 min or less on Monday");
  assert.equal(quickDays([]), "No meals with prep in 20 minutes or less");
});
