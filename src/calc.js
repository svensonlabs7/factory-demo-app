function roundToCents(amount) {
  return Math.round(amount * 100) / 100;
}

function parseAmount(input) {
  if (input === "" || input === null || input === undefined) return 0;
  const n = Number(input);
  return Number.isFinite(n) ? n : null;
}

export function computeTip(billInput, tipPercentInput) {
  const bill = parseAmount(billInput);
  if (bill === null) {
    return { ok: false, error: "Enter a valid bill amount." };
  }
  if (bill < 0) {
    return { ok: false, error: "Bill amount cannot be negative." };
  }

  const tipPercent = parseAmount(tipPercentInput);
  if (tipPercent === null) {
    return { ok: false, error: "Enter a valid tip percent." };
  }
  if (tipPercent < 0) {
    return { ok: false, error: "Tip percent cannot be negative." };
  }

  const tip = roundToCents(bill * (tipPercent / 100));
  const total = roundToCents(bill + tip);
  return { ok: true, tip, total };
}
