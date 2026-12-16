import test from "node:test";
import assert from "node:assert/strict";
import { renderDashboard, meals } from "../app.mjs";

test("Keep the meal count and empty state in sync", () => {
  const nodes = {};
  const root = { querySelector: key => nodes[key] ??= {} };
  renderDashboard(root, [meals[0]]);
  assert.equal(nodes["#plan-count"].textContent, "1 meal ready");
  renderDashboard(root, []);
  assert.equal(nodes["#plan-count"].textContent, "0 meals ready");
  assert.match(nodes["#meal-list"].innerHTML, /No meals planned/);
});
