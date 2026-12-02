import { calculateTip } from './tip-calculator.js';

const billInput = document.getElementById('bill');
const tipInput = document.getElementById('tip');
const tipOutput = document.getElementById('tip-output');
const totalOutput = document.getElementById('total-output');
const errorOutput = document.getElementById('error');

function formatCurrency(amount) {
  return `$${amount.toFixed(2)}`;
}

function update() {
  try {
    const { tip, total } = calculateTip(billInput.value, tipInput.value);
    tipOutput.textContent = formatCurrency(tip);
    totalOutput.textContent = formatCurrency(total);
    errorOutput.textContent = '';
  } catch (err) {
    tipOutput.textContent = '—';
    totalOutput.textContent = '—';
    errorOutput.textContent = err.message;
  }
}

billInput.addEventListener('input', update);
tipInput.addEventListener('input', update);
update();
