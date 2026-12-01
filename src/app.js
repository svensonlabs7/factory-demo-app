import { computeTip } from "./calc.js";

const billInput = document.getElementById("bill");
const tipPercentInput = document.getElementById("tipPercent");
const tipOutput = document.getElementById("tip");
const totalOutput = document.getElementById("total");
const errorOutput = document.getElementById("error");

function formatDollars(amount) {
  return `$${amount.toFixed(2)}`;
}

function renderError(message) {
  errorOutput.textContent = message;
  tipOutput.textContent = formatDollars(0);
  totalOutput.textContent = formatDollars(0);
}

function render() {
  // type="number" sanitizes unparseable text to "" before calc.js ever sees it,
  // so junk input ("abc", "$10") can only be caught here, via the DOM validity API.
  if (billInput.validity.badInput) {
    renderError("Enter a valid bill amount.");
    return;
  }
  if (tipPercentInput.validity.badInput) {
    renderError("Enter a valid tip percent.");
    return;
  }

  const result = computeTip(billInput.value, tipPercentInput.value);

  if (!result.ok) {
    renderError(result.error);
    return;
  }

  errorOutput.textContent = "";
  tipOutput.textContent = formatDollars(result.tip);
  totalOutput.textContent = formatDollars(result.total);
}

billInput.addEventListener("input", render);
tipPercentInput.addEventListener("input", render);

render();
