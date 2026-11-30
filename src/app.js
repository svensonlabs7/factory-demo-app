import { calculateTip } from "./calc.js";

const billInput = document.getElementById("bill");
const tipInput = document.getElementById("tip");
const tipOutput = document.getElementById("tipOutput");
const totalOutput = document.getElementById("totalOutput");
const errorOutput = document.getElementById("error");

function formatCents(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}

function render() {
  const result = calculateTip(billInput.value, tipInput.value);

  if (result.ok) {
    tipOutput.textContent = formatCents(result.tipCents);
    totalOutput.textContent = formatCents(result.totalCents);
    errorOutput.textContent = "";
  } else {
    errorOutput.textContent = result.error;
  }
}

billInput.addEventListener("input", render);
tipInput.addEventListener("input", render);
