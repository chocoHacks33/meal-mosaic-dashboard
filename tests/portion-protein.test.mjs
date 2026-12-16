import test from "node:test";
import assert from "node:assert/strict";
import { summarizeMeals, meals } from "../app.mjs";

test("Weight average protein by planned servings", () => {
  const small = { ...meals[0], servings: 1, protein: 10 };
  const large = { ...meals[1], servings: 3, protein: 30 };
  const result = summarizeMeals([small, large]);
  assert.equal(result.protein, 100);
  assert.equal(result.averageProtein, 25);
  assert.equal(summarizeMeals([{ ...small, servings: 0 }]).averageProtein, 0);
});
