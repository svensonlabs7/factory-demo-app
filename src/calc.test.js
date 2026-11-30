import { test } from "node:test";
import assert from "node:assert/strict";
import { calculateTip, formatCents } from "./calc.js";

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
  assert.equal(result.field, "bill");
});

test("a negative tip percent is rejected with a clear message", () => {
  const result = calculateTip("20", "-5");
  assert.equal(result.ok, false);
  assert.equal(result.error, "Tip percent can't be negative.");
  assert.equal(result.field, "tip");
});

test("a non-numeric bill is rejected with a clear message", () => {
  const result = calculateTip("abc", "15");
  assert.equal(result.ok, false);
  assert.equal(result.error, "Enter a valid bill amount.");
  assert.equal(result.field, "bill");
});

test("a non-numeric tip percent is rejected with a clear message", () => {
  const result = calculateTip("20", "abc");
  assert.equal(result.ok, false);
  assert.equal(result.error, "Enter a valid tip percent.");
  assert.equal(result.field, "tip");
});

test("a hex-notation bill is rejected as invalid, not parsed", () => {
  const result = calculateTip("0x10", "15");
  assert.equal(result.ok, false);
  assert.equal(result.error, "Enter a valid bill amount.");
  assert.equal(result.field, "bill");
});

test("an exponent-notation tip percent is rejected as invalid, not parsed", () => {
  const result = calculateTip("20", "1e3");
  assert.equal(result.ok, false);
  assert.equal(result.error, "Enter a valid tip percent.");
  assert.equal(result.field, "tip");
});

test("a whitespace-only bill is rejected as invalid, not treated as zero", () => {
  const result = calculateTip("   ", "15");
  assert.equal(result.ok, false);
  assert.equal(result.error, "Enter a valid bill amount.");
  assert.equal(result.field, "bill");
});

test("a bill amount over the sanity cap is rejected with a clear message", () => {
  const result = calculateTip("2000000000", "15");
  assert.equal(result.ok, false);
  assert.equal(result.error, "Bill amount is too large.");
  assert.equal(result.field, "bill");
});

test("a tip percent over the sanity cap is rejected with a clear message", () => {
  const result = calculateTip("20", "5000");
  assert.equal(result.ok, false);
  assert.equal(result.error, "Tip percent is too large.");
  assert.equal(result.field, "tip");
});

test("formatCents renders a dollar amount with two decimal places", () => {
  assert.equal(formatCents(360), "$3.60");
});

test("formatCents renders zero cents as $0.00", () => {
  assert.equal(formatCents(0), "$0.00");
});
