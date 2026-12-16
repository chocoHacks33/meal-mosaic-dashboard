import test from "node:test";
import assert from "node:assert/strict";
import { mealCardMarkup, meals } from "../app.mjs";

test("Escape all meal card facts before HTML insertion", () => {
  for (const field of ["servings", "protein", "prepMinutes", "name", "status", "cuisine", "day", "type"]) {
    const card = mealCardMarkup({ ...meals[0], [field]: "<b>A & B</b>" });
    assert.ok(!card.includes("<b>"), field);
    assert.ok(card.includes("&lt;b&gt;A &amp; B&lt;/b&gt;"), field);
  }
});
