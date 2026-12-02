export function calculateTip(billAmount, tipPercent) {
  const bill = toNumber(billAmount);
  const percent = toNumber(tipPercent);

  if (bill < 0) {
    throw new Error('Bill amount cannot be negative.');
  }
  if (percent < 0) {
    throw new Error('Tip percent cannot be negative.');
  }

  const tip = roundToCents(bill * (percent / 100));
  const total = roundToCents(bill + tip);
  return { tip, total };
}

function toNumber(value) {
  if (value === '' || value == null) return 0;
  const n = Number(value);
  if (Number.isNaN(n)) {
    throw new Error('Bill amount and tip percent must be numbers.');
  }
  return n;
}

function roundToCents(value) {
  return Math.round(value * 100) / 100;
}
