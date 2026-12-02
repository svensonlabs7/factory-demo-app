import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateTip } from './tipCalculator.mjs';

test('rounds to the nearest cent instead of drifting', () => {
  const result = calculateTip('19.99', '15');
  assert.deepEqual(result, {
    ok: true,
    billCents: 1999,
    tipCents: 300,
    totalCents: 2299,
  });
});

test('zero bill and zero tip produce all-zero cents', () => {
  const result = calculateTip('0', '0');
  assert.deepEqual(result, {
    ok: true,
    billCents: 0,
    tipCents: 0,
    totalCents: 0,
  });
});

test('empty strings behave the same as zero input', () => {
  const result = calculateTip('', '');
  assert.deepEqual(result, {
    ok: true,
    billCents: 0,
    tipCents: 0,
    totalCents: 0,
  });
});

test('negative bill amount is rejected with its own error', () => {
  const result = calculateTip('-5', '15');
  assert.deepEqual(result, {
    ok: false,
    error: "Bill amount can't be negative.",
  });
});

test('negative tip percent is rejected with its own error', () => {
  const result = calculateTip('20', '-10');
  assert.deepEqual(result, {
    ok: false,
    error: "Tip percent can't be negative.",
  });
});
