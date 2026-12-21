import test from "node:test";
import assert from "node:assert/strict";
import { batchPortions } from "../app.mjs";

test("Show how many portions come from batch cooking", () => {
  const rows = [
    { status: "Batch cook", servings: 5 },
    { status: "Cook fresh", servings: 3 }
  ];
  assert.equal(batchPortions(rows), "5 from batch cooking");
  assert.equal(batchPortions([]), "0 from batch cooking");
});
