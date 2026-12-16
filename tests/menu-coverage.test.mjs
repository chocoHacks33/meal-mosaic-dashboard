import test from "node:test";
import assert from "node:assert/strict";
import { coverageNote, meals } from "../app.mjs";

test("Identify weekdays missing from the meal plan", () => {
  assert.equal(coverageNote([...meals, meals[0]]), "No meals planned for Saturday.");
  assert.equal(coverageNote([...meals, { day: "Saturday" }]), "All seven days covered.");
  assert.match(coverageNote([]), /Monday, Tuesday/);
});
