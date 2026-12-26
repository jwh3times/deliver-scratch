import assert from "node:assert/strict";
import { test } from "node:test";

import { kebabCase } from "../src/kebabCase.mjs";

test("joins lower-case words with hyphens", () => {
  assert.equal(kebabCase("Hello World"), "hello-world");
});

test("gives an empty string when there are no words", () => {
  assert.equal(kebabCase(""), "");
  assert.equal(kebabCase(" \t\n"), "");
});

test("separates words at runs of whitespace and keeps punctuation", () => {
  assert.equal(kebabCase("  Don't\t stop\nNOW  "), "don't-stop-now");
});
