import assert from "node:assert/strict";
import { test } from "node:test";

import { banner } from "../src/banner.mjs";

test("centres the text between two lines of width equals signs", () => {
  assert.equal(banner("ab", 6), "======\n  ab  \n======");
  assert.equal(banner("abc", 8), "========\n  abc   \n========");
});
