import assert from "node:assert/strict";
import { test } from "node:test";

import { countWords } from "../src/countWords.mjs";

test("counts words separated by any run of whitespace", () => {
  assert.equal(countWords("  a  b "), 2);
});

test("counts no words in an empty string", () => {
  assert.equal(countWords(""), 0);
});

test("separates words at tabs and newlines, not at punctuation", () => {
  assert.equal(countWords("don't\tstop\nnow"), 3);
});
