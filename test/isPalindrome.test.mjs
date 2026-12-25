import assert from "node:assert/strict";
import { test } from "node:test";

import { isPalindrome } from "../src/isPalindrome.mjs";

test("tells whether the text reads the same both ways, ignoring case and spaces", () => {
  assert.equal(isPalindrome("Never odd or even"), true);
  assert.equal(isPalindrome("ab"), false);
});

test("is true for an empty text", () => {
  assert.equal(isPalindrome(""), true);
});

test("ignores tabs and newlines, but not punctuation", () => {
  assert.equal(isPalindrome("ab\tb\na"), true);
  assert.equal(isPalindrome("aba!"), false);
});

test("compares by code point, so an emoji stays whole", () => {
  assert.equal(isPalindrome("😀a😀"), true);
});

test("ignores case where a letter has two lower-case forms", () => {
  assert.equal(isPalindrome("σας"), true);
});
