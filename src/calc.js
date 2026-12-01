function roundToCents(amount) {
  return Math.round(amount * 100) / 100;
}

function parseAmount(input) {
  if (input === "" || input === null || input === undefined) return 0;
  const n = Number(input);
  return Number.isFinite(n) ? n : 0;
}

export function computeTip(billInput, tipPercentInput) {
  const bill = parseAmount(billInput);
  if (bill < 0) {
    return { ok: false, error: "Bill amount cannot be negative." };
  }

  const tipPercent = parseAmount(tipPercentInput);
  if (tipPercent < 0) {
    return { ok: false, error: "Tip percent cannot be negative." };
  }

  const tip = roundToCents(bill * (tipPercent / 100));
  const total = roundToCents(bill + tip);
  return { ok: true, tip, total };
}
