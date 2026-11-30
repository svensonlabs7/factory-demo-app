import { test } from "node:test";
import assert from "node:assert/strict";
import { calculateTip } from "./calc.js";

test("rounds a fractional tip to the nearest cent", () => {
  const result = calculateTip("19.99", "18");
  assert.equal(result.ok, true);
  assert.equal(result.tipCents, 360);
  assert.equal(result.totalCents, 2359);
});

test("a zero bill produces a zero tip and zero total", () => {
  const result = calculateTip("0", "20");
  assert.equal(result.ok, true);
  assert.equal(result.tipCents, 0);
  assert.equal(result.totalCents, 0);
});

test("an empty bill is treated as zero", () => {
  const result = calculateTip("", "20");
  assert.equal(result.ok, true);
  assert.equal(result.tipCents, 0);
  assert.equal(result.totalCents, 0);
});

test("an empty tip percent is treated as zero, leaving the total equal to the bill", () => {
  const result = calculateTip("50", "");
  assert.equal(result.ok, true);
  assert.equal(result.tipCents, 0);
  assert.equal(result.totalCents, 5000);
});

test("a negative bill is rejected with a clear message", () => {
  const result = calculateTip("-5", "15");
  assert.equal(result.ok, false);
  assert.equal(result.error, "Bill amount can't be negative.");
});

test("a negative tip percent is rejected with a clear message", () => {
  const result = calculateTip("20", "-5");
  assert.equal(result.ok, false);
  assert.equal(result.error, "Tip percent can't be negative.");
});

test("a non-numeric bill is rejected with a clear message", () => {
  const result = calculateTip("abc", "15");
  assert.equal(result.ok, false);
  assert.equal(result.error, "Enter a valid bill amount.");
});

test("a non-numeric tip percent is rejected with a clear message", () => {
  const result = calculateTip("20", "abc");
  assert.equal(result.ok, false);
  assert.equal(result.error, "Enter a valid tip percent.");
});
