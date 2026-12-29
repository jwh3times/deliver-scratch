import assert from "node:assert/strict";
import { test } from "node:test";

import { isBlank } from "../src/isBlank.mjs";

test("is true for an empty text", () => {
  assert.equal(isBlank(""), true);
});

test("is true for a text of only whitespace", () => {
  assert.equal(isBlank(" \n\t"), true);
});

test("is false when anything but whitespace is in the text", () => {
  assert.equal(isBlank(" a "), false);
});
