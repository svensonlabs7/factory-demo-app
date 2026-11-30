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

  tipOutput.textContent = result.ok ? formatCents(result.tipCents) : "—";
  totalOutput.textContent = result.ok ? formatCents(result.totalCents) : "—";
  errorOutput.textContent = result.ok ? "" : result.error;
}

billInput.addEventListener("input", render);
tipInput.addEventListener("input", render);
render();
