import test from "node:test";
import assert from "node:assert/strict";
import { proteinRange } from "../app.mjs";

test("Show protein spread across recipes alongside the average", () => {
  const rows = [
    { protein: 21 },
    { protein: 9 },
    { protein: 15 }
  ];
  assert.equal(proteinRange(rows), "9–21 g per serving");
  assert.equal(proteinRange([]), "No recipes");
});
