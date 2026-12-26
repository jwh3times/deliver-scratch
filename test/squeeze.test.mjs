import assert from "node:assert/strict";
import { test } from "node:test";

import { squeeze } from "../src/squeeze.mjs";

test("trims whitespace and replaces each internal run with one space", () => {
  assert.equal(squeeze("  a   b "), "a b");
  assert.equal(squeeze("\tHello,\n  world!\tAgain.\n"), "Hello, world! Again.");
  assert.equal(squeeze(""), "");
  assert.equal(squeeze(" \t\n"), "");
});
