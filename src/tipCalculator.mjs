function parseToNumber(input) {
  if (input === null || input === undefined || input === '') return 0;
  const parsed = Number(input);
  // Non-numeric text parses to 0, same as empty (see docs/why.md).
  return Number.isNaN(parsed) ? 0 : parsed;
}

export function calculateTip(billAmountInput, tipPercentInput) {
  const billAmount = parseToNumber(billAmountInput);
  const tipPercent = parseToNumber(tipPercentInput);

  const billCents = Math.round(billAmount * 100);

  if (billAmount < 0) {
    return { ok: false, error: "Bill amount can't be negative." };
  }

  if (tipPercent < 0) {
    return { ok: false, error: "Tip percent can't be negative." };
  }

  const tipCents = Math.round(billCents * (tipPercent / 100));
  const totalCents = billCents + tipCents;

  return { ok: true, billCents, tipCents, totalCents };
}
