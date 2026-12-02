import assert from "node:assert/strict";
import { test } from "node:test";
import { greeting } from "./cli.ts";

test("the oracle greets you and promises mathematics", () => {
  assert.match(greeting(), /mathematics/);
});
