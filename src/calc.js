const MAX_BILL = 1_000_000_000;
const MAX_TIP_PERCENT = 1000;

const DECIMAL_PATTERN = /^-?\d+(\.\d+)?$/;

function parseAmount(input, field, { invalid, negative, tooLarge, max }) {
  if (input === "") {
    return { ok: true, value: 0 };
  }

  const trimmed = input.trim();
  if (!DECIMAL_PATTERN.test(trimmed)) {
    return { ok: false, error: invalid, field };
  }

  const value = Number(trimmed);

  if (value < 0) {
    return { ok: false, error: negative, field };
  }
  if (value > max) {
    return { ok: false, error: tooLarge, field };
  }

  return { ok: true, value };
}

export function calculateTip(billInput, tipPercentInput) {
  const bill = parseAmount(billInput, "bill", {
    invalid: "Enter a valid bill amount.",
    negative: "Bill amount can't be negative.",
    tooLarge: "Bill amount is too large.",
    max: MAX_BILL,
  });
  if (!bill.ok) {
    return bill;
  }

  const tip = parseAmount(tipPercentInput, "tip", {
    invalid: "Enter a valid tip percent.",
    negative: "Tip percent can't be negative.",
    tooLarge: "Tip percent is too large.",
    max: MAX_TIP_PERCENT,
  });
  if (!tip.ok) {
    return tip;
  }

  const billCents = Math.round(bill.value * 100);
  const tipCents = Math.round((billCents * tip.value) / 100);

  return { ok: true, tipCents, totalCents: billCents + tipCents };
}

export function formatCents(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}
