const MAX_BILL = 1e9; // far above any restaurant bill; keeps bill * 100 exact
const MAX_PERCENT = 1e3; // bounds the product so roundToCents stays under 2^53

function roundToCents(amount) {
  return Math.round(amount * 100) / 100;
}

function parseField(input, { invalid, negative }, max) {
  if (input === "" || input === null || input === undefined) return { ok: true, value: 0 };
  const n = Number(input);
  if (!Number.isFinite(n) || n > max) return { ok: false, error: invalid };
  if (n < 0) return { ok: false, error: negative };
  return { ok: true, value: n };
}

const BILL = { invalid: "Enter a valid bill amount.", negative: "Bill amount cannot be negative." };
const PERCENT = { invalid: "Enter a valid tip percent.", negative: "Tip percent cannot be negative." };

export function computeTip(billInput, tipPercentInput) {
  const bill = parseField(billInput, BILL, MAX_BILL);
  if (!bill.ok) return bill;

  const tipPercent = parseField(tipPercentInput, PERCENT, MAX_PERCENT);
  if (!tipPercent.ok) return tipPercent;

  const tip = roundToCents(bill.value * (tipPercent.value / 100));
  const total = roundToCents(bill.value + tip);
  return { ok: true, tip, total };
}
