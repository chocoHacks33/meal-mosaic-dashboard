import test from "node:test";
import assert from "node:assert/strict";
import { renderDashboard } from "../app.mjs";

import { readFileSync } from "node:fs";

test("readiness follows a successful render", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  assert.match(html, /Waiting for menu/);
  assert.match(html, /<noscript>/);
  assert.doesNotMatch(html, /6 meals ready|\$0\.00/);
  const status = {};
  const page = { querySelector: id => id === "#menu-status" ? status : {} };
  renderDashboard(page);
  assert.equal(status.textContent, "Menu loaded");
});
