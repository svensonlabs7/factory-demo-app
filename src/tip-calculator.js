export function calculateTip(billAmount, tipPercent) {
  const bill = parseAmount(billAmount, 'Bill amount');
  const percent = parseAmount(tipPercent, 'Tip percent');
  const billCents = Math.round(bill * 100);
  const tipCents = Math.round((billCents * percent) / 100);
  return { tip: tipCents / 100, total: (billCents + tipCents) / 100 };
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
