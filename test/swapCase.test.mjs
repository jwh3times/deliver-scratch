import assert from "node:assert/strict";
import { test } from "node:test";

import { swapCase } from "../src/swapCase.mjs";

test("swaps upper and lower case", () => {
  assert.equal(swapCase("aBc"), "AbC");
});

test("gives an empty string for empty text", () => {
  assert.equal(swapCase(""), "");
});

test("swaps Unicode letters and keeps spaces, digits and punctuation", () => {
  assert.equal(swapCase("Été 𐐨42!"), "éTÉ 𐐀42!");
});
