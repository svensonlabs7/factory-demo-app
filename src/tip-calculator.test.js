import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateTip } from './tip-calculator.js';

test('rounds the tip and total to the nearest cent', () => {
  assert.deepEqual(calculateTip(10, 20), { tip: 2, total: 12 });
  assert.deepEqual(calculateTip(19.99, 15), { tip: 3, total: 22.99 });
  assert.deepEqual(calculateTip(2.25, 94), { tip: 2.12, total: 4.37 });
});

test('treats an empty bill and tip as zero', () => {
  assert.deepEqual(calculateTip('', ''), { tip: 0, total: 0 });
});

test('treats a zero bill and tip as zero', () => {
  assert.deepEqual(calculateTip(0, 0), { tip: 0, total: 0 });
});

test('rejects a negative bill amount with a clear message', () => {
  assert.throws(() => calculateTip(-5, 15), /Bill amount cannot be negative\./);
});

test('rejects a negative tip percent with a clear message', () => {
  assert.throws(() => calculateTip(10, -15), /Tip percent cannot be negative\./);
});

test('rejects a non-numeric bill amount with a clear message', () => {
  assert.throws(() => calculateTip('abc', 15), /Bill amount must be a number\./);
});

test('rejects a non-numeric tip percent with a clear message', () => {
  assert.throws(() => calculateTip(10, 'abc'), /Tip percent must be a number\./);
});
