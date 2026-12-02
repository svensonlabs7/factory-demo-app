export function calculateTip(billAmount, tipPercent) {
  const bill = parseAmount(billAmount, 'Bill amount');
  const percent = parseAmount(tipPercent, 'Tip percent');
  const tip = roundToCents(bill * (percent / 100));
  return { tip, total: roundToCents(bill + tip) };
}

function parseAmount(value, label) {
  if (value === '' || value == null) return 0;
  const n = Number(value);
  if (!Number.isFinite(n)) {
    throw new Error(`${label} must be a number.`);
  }
  if (n < 0) {
    throw new Error(`${label} cannot be negative.`);
  }
  return n;
}

function roundToCents(value) {
  return Math.round(value * 100) / 100;
}
