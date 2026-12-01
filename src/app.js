import { computeTip } from "./calc.js";

const billInput = document.getElementById("bill");
const tipPercentInput = document.getElementById("tipPercent");
const tipOutput = document.getElementById("tip");
const totalOutput = document.getElementById("total");
const errorOutput = document.getElementById("error");

function formatDollars(amount) {
  return `$${amount.toFixed(2)}`;
}

function render() {
  const result = computeTip(billInput.value, tipPercentInput.value);

  if (!result.ok) {
    errorOutput.textContent = result.error;
    tipOutput.textContent = formatDollars(0);
    totalOutput.textContent = formatDollars(0);
    return;
  }

  errorOutput.textContent = "";
  tipOutput.textContent = formatDollars(result.tip);
  totalOutput.textContent = formatDollars(result.total);
}

billInput.addEventListener("input", render);
tipPercentInput.addEventListener("input", render);

render();
