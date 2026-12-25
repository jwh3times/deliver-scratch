import assert from "node:assert/strict";
import { test } from "node:test";

import { capitalize } from "../src/capitalize.mjs";

test("puts the first letter in upper case and leaves the rest unchanged", () => {
  assert.equal(capitalize("aBC"), "ABC");
  assert.equal(capitalize("ada lovelace"), "Ada lovelace");
});

test("gives an empty string for an empty text", () => {
  assert.equal(capitalize(""), "");
});

test("skips what is not a letter", () => {
  assert.equal(capitalize("(3) élan"), "(3) Élan");
});

test("handles a letter outside the basic plane", () => {
  assert.equal(capitalize("𐐨𐐨"), "𐐀𐐨");
});
