import assert from "node:assert/strict";
import { test } from "node:test";

import { firstWord } from "../src/firstWord.mjs";

test("keeps the case and punctuation of the first word", () => {
  assert.equal(firstWord("  Hello, world"), "Hello,");
});

test("treats tabs and newlines as word boundaries", () => {
  assert.equal(firstWord("\nred\tblue"), "red");
  assert.equal(firstWord("\tred\nblue"), "red");
});

test("returns a single word unchanged", () => {
  assert.equal(firstWord("Solo"), "Solo");
});

test("returns an empty string when there are no words", () => {
  assert.equal(firstWord(""), "");
  assert.equal(firstWord(" \t\n "), "");
});
