import assert from "node:assert/strict";
import { test } from "node:test";

import { countVowels } from "../src/countVowels.mjs";

test("counts each occurrence of a, e, i, o and u in either case", () => {
  assert.equal(countVowels("Audio x"), 4);
  assert.equal(countVowels("aeiou AEIOU"), 10);
  assert.equal(countVowels("Rhythm, café!"), 1);
  assert.equal(countVowels("xyz 123"), 0);
  assert.equal(countVowels(""), 0);
});
