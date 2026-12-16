import test from "node:test";
import assert from "node:assert/strict";
import { portionPrice, summarizeMeals, meals, mealCardMarkup } from "../app.mjs";

test("Compare recipe and weekly costs per portion", () => {
  assert.equal(portionPrice(summarizeMeals(meals)), "$3.42 per portion");
  assert.ok(mealCardMarkup(meals[0]).includes("$2.80 per portion"));
  assert.equal(portionPrice(summarizeMeals([])), "");
});
