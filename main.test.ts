import assert from "node:assert/strict";
import test from "node:test";

import { LINE } from "./main.ts";

test("line is a single line", () => {
  assert.equal(LINE.includes("\n"), false);
  assert.equal(LINE.trim(), LINE);
});

test("line is exactly one sentence", () => {
  const terminators = LINE.match(/[.!?]/g) ?? [];
  assert.equal(terminators.length, 1);
  assert.match(LINE, /[.!?]$/);
});

test("line fits the 1-240 character gate", () => {
  assert.ok(LINE.length >= 1);
  assert.ok(LINE.length <= 240);
});
