import { calculateTip } from './tipCalculator.mjs';

const billInput = document.getElementById('bill-amount');
const tipInput = document.getElementById('tip-percent');
const tipOutput = document.getElementById('tip-amount');
const totalOutput = document.getElementById('total-amount');
const errorOutput = document.getElementById('error');

function toDollarString(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}

function render() {
  const result = calculateTip(billInput.value, tipInput.value);

  if (result.ok) {
    tipOutput.textContent = toDollarString(result.tipCents);
    totalOutput.textContent = toDollarString(result.totalCents);
    errorOutput.textContent = '';
  } else {
    errorOutput.textContent = result.error;
  }
}

billInput.addEventListener('input', render);
tipInput.addEventListener('input', render);
render();
