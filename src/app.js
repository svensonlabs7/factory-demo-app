import { calculateTip, formatCents } from "./calc.js";

const billInput = document.getElementById("bill");
const tipInput = document.getElementById("tip");
const tipOutput = document.getElementById("tipOutput");
const totalOutput = document.getElementById("totalOutput");
const errorOutput = document.getElementById("error");

const fieldInputs = { bill: billInput, tip: tipInput };

function render() {
  const result = calculateTip(billInput.value, tipInput.value);

  tipOutput.textContent = result.ok ? formatCents(result.tipCents) : "—";
  totalOutput.textContent = result.ok ? formatCents(result.totalCents) : "—";
  errorOutput.textContent = result.ok ? "" : result.error;

  for (const input of [billInput, tipInput]) {
    input.removeAttribute("aria-invalid");
    input.removeAttribute("aria-describedby");
  }

  if (!result.ok) {
    const invalidInput = fieldInputs[result.field];
    invalidInput.setAttribute("aria-invalid", "true");
    invalidInput.setAttribute("aria-describedby", "error");
  }
}

billInput.addEventListener("input", render);
tipInput.addEventListener("input", render);
render();
