import test from "node:test";
import assert from "node:assert/strict";
import { advancePrep } from "../app.mjs";

test("prep session skips fresh meals and counts each recipe once", () => {
  const item = { name: "A & B", day: "Monday", prepMinutes: 15, servings: 4 };
  const queue = advancePrep(["Prep ahead", "Cook fresh", "Batch cook"].map(status => ({ ...item, status })));
  assert.equal(queue.label, "30 min of active preparation");
  assert.equal(queue.list.match(/A &amp; B/g).length, 2);
  assert.deepEqual(advancePrep([]), { label: "No advance prep scheduled", list: "" });
});
