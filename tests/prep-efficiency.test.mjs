import test from "node:test";
import assert from "node:assert/strict";
import { prepEfficiency } from "../app.mjs";

test("Estimate active prep minutes per portion", () => {
  const rows = [
    { prepMinutes: 10, servings: 2 },
    { prepMinutes: 21, servings: 3 }
  ];
  assert.equal(prepEfficiency(rows), "6.2 min per portion");
  assert.equal(prepEfficiency([]), "No portions planned");
});
