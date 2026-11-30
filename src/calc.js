function parseAmount(input) {
  const value = input === "" ? 0 : Number(input);
  return Number.isFinite(value) ? value : null;
}

export function calculateTip(billInput, tipPercentInput) {
  const bill = parseAmount(billInput);
  if (bill === null) {
    return { ok: false, error: "Enter a valid bill amount." };
  }
  if (bill < 0) {
    return { ok: false, error: "Bill amount can't be negative." };
  }

  const tipPercent = parseAmount(tipPercentInput);
  if (tipPercent === null) {
    return { ok: false, error: "Enter a valid tip percent." };
  }
  if (tipPercent < 0) {
    return { ok: false, error: "Tip percent can't be negative." };
  }

  const billCents = Math.round(bill * 100);
  const tipCents = Math.round((billCents * tipPercent) / 100);
  const totalCents = billCents + tipCents;

  return { ok: true, tipCents, totalCents };
}
