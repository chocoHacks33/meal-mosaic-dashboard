import test from "node:test";
import assert from "node:assert/strict";
import { start } from "../startup.mjs";

test("keeps placeholders hidden on failure and reveals a successful render", async t => {
  t.mock.method(console, "error", () => {});
  const main = { hidden: true };
  const status = { remove() { this.removed = true; } };
  const page = { querySelector: selector => selector === "main" ? main : status };
  await start(page, async () => { throw new Error("offline"); });
  assert.equal(main.hidden, true);
  assert.match(status.textContent, /reload/);
  await start(page, async () => {});
  assert.equal(main.hidden, false);
  assert.equal(status.removed, true);
});
