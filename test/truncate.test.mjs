import assert from "node:assert/strict";
import { test } from "node:test";

import { truncate } from "../src/truncate.mjs";

test("cuts a long text to max characters, ending in an ellipsis", () => {
  assert.equal(truncate("abcdef", 4), "abc…");
});

test("leaves a text of at most max characters alone", () => {
  assert.equal(truncate("abc", 4), "abc");
  assert.equal(truncate("abcd", 4), "abcd");
});

test("counts by code point, so an emoji stays whole", () => {
  assert.equal(truncate("😀😀", 2), "😀😀");
  assert.equal(truncate("a😀bc", 3), "a😀…");
});

test("never exceeds a max too small for any text", () => {
  assert.equal(truncate("abc", 1), "…");
  assert.equal(truncate("abc", 0), "");
});
