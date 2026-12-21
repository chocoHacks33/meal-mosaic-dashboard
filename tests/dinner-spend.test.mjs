import test from "node:test";
import assert from "node:assert/strict";
import { dinnerSpend } from "../app.mjs";

test("Break out dinner costs under planned spend", () => {
  const rows = [
    { type: "Dinner", cost: 3.5 },
    { type: "Lunch", cost: 9 },
    { type: "Dinner", cost: 2 }
  ];
  assert.equal(dinnerSpend(rows), "$5.50 for dinners");
  assert.equal(dinnerSpend([]), "$0.00 for dinners");
});
