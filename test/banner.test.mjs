import assert from "node:assert/strict";
import { test } from "node:test";

import { banner } from "../src/banner.mjs";

test("centres the text between two lines of width equals signs", () => {
  assert.equal(banner("ab", 6), "======\n  ab  \n======");
  assert.equal(banner("abc", 8), "========\n  abc   \n========");
});

test("keeps the lines at width when the text is longer", () => {
  assert.equal(banner("abc", 2), "==\nabc\n==");
});
