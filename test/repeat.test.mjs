import assert from "node:assert/strict";
import { test } from "node:test";

import { repeat } from "../src/repeat.mjs";

test("repeats with a separator", () => {
  assert.equal(repeat("ab", 3, "-"), "ab-ab-ab");
});
