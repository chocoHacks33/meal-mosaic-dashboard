import test from "node:test";
import assert from "node:assert/strict";
import { mealCardMarkup, meals } from "../app.mjs";

test("links target stable IDs even when names change", () => {
  for (const meal of meals) {
    const markup = mealCardMarkup({ ...meal, name: "Renamed" });
    assert.ok(markup.includes('id="meal-' + meal.id + '"'));
    assert.ok(markup.includes('href="#meal-' + meal.id + '"'));
  }
  const unusual = mealCardMarkup({ ...meals[0], id: 'a" b' });
  assert.ok(unusual.includes('id="meal-a&quot; b"'));
  assert.ok(unusual.includes('href="#meal-a%22%20b"'));
});
