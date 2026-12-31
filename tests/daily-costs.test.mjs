import test from "node:test";
import assert from "node:assert/strict";
import { dailyCosts } from "../app.mjs";

test("daily costs combine repeat days without multiplying by servings", () => {
  assert.equal(dailyCosts([
    { day: "Tue", cost: 0.1, servings: 5 },
    { day: "Thu", cost: 0 },
    { day: "Tue", cost: 0.2 }
  ]), "<li>Tue · $0.30</li><li>Thu · $0.00</li>");
  assert.equal(dailyCosts([]), "");
});
