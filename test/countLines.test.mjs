import assert from "node:assert/strict";
import { test } from "node:test";

import { countLines } from "../src/countLines.mjs";

test("counts the lines in a text", () => {
  assert.equal(countLines("a\nb"), 2);
  assert.equal(countLines("one\ntwo"), 2);
});

test("counts no lines in an empty string", () => {
  assert.equal(countLines(""), 0);
});

test("counts blank lines, but no extra line after a trailing line break", () => {
  assert.equal(countLines("a\n\nb"), 3);
  assert.equal(countLines("a\n"), 1);
  assert.equal(countLines("\n"), 1);
});

test("counts a Windows line break once", () => {
  assert.equal(countLines("a\r\nb\r\n"), 2);
});
