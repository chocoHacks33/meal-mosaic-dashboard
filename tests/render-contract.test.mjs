import test from "node:test";
import assert from "node:assert/strict";
import { renderDashboard, meals } from "../app.mjs";

import { readFileSync } from "node:fs";

test("render replaces cards and metrics using real template IDs", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const nodes = new Map([...html.matchAll(/id="([^"]+)"/g)].map(([, id]) => ["#" + id, {}]));
  const page = { querySelector: selector => nodes.get(selector) };
  renderDashboard(page, meals);
  assert.equal(nodes.get("#total-cost").textContent, "$85.50");
  assert.equal(nodes.get("#total-servings").textContent, "25");
  assert.equal(nodes.get("#total-prep").textContent, "152 min");
  assert.equal(nodes.get("#meal-list").innerHTML.match(/<article/g).length, meals.length);

  renderDashboard(page, [meals[0]]);
  assert.equal(nodes.get("#average-protein").textContent, "18 g");
  assert.equal(nodes.get("#total-cost").textContent, "$8.40");
  assert.equal(nodes.get("#meal-list").innerHTML.match(/<article/g).length, 1);
  assert.ok(!nodes.get("#meal-list").innerHTML.includes(meals[1].name));
});
