import assert from "node:assert/strict";
import { test } from "node:test";

import { padCenter } from "../src/padCenter.mjs";

test("pads both sides to width, with any extra space on the right", () => {
  assert.equal(padCenter("ab", 6), "  ab  ");
  assert.equal(padCenter("ab", 5), " ab  ");
});

test("leaves a text of at least width characters unchanged", () => {
  assert.equal(padCenter("abc", 2), "abc");
  assert.equal(padCenter("abc", 3), "abc");
});

test("counts by code point, so an emoji is one character", () => {
  assert.equal(padCenter("😀", 3), " 😀 ");
});
