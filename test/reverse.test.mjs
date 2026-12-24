import assert from "node:assert/strict";
import { test } from "node:test";

import { reverse } from "../src/reverse.mjs";

test("reverses by code point", () => {
  assert.equal(reverse("ab😀"), "😀ba");
});
