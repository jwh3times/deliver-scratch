import assert from "node:assert/strict";
import { test } from "node:test";

import { initials } from "../src/initials.mjs";

test("takes the upper-case first letter of each word", () => {
  assert.equal(initials("ada lovelace"), "AL");
});

test("gives an empty string for an empty name", () => {
  assert.equal(initials(""), "");
});

test("separates words at any run of whitespace, not at punctuation", () => {
  assert.equal(initials("  mary-jane\to'neil\n"), "MO");
});

test("skips what is not a letter", () => {
  assert.equal(initials("(ada) 3 élan"), "AÉ");
});
