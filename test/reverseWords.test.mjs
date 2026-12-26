import assert from "node:assert/strict";
import { test } from "node:test";

import { reverseWords } from "../src/reverseWords.mjs";

test("reverses the order of words", () => {
  assert.equal(reverseWords("a b c"), "c b a");
});

test("preserves words and joins them with one space", () => {
  assert.equal(reverseWords("  Hello,\t  world!\n"), "world! Hello,");
});

test("returns an empty string when there are no words", () => {
  assert.equal(reverseWords(""), "");
  assert.equal(reverseWords(" \t\n"), "");
});
