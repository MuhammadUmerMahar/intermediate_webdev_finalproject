/**
 * Calculate simple interest and the final amount.
 * @param {number} principal
 * @param {number} rate Annual interest rate in percent.
 * @param {number} time Time in years.
 * @returns {{simpleInterest: number, totalAmount: number}}
 */
function calculateInterest(principal, rate, time) {
  const p = Number(principal);
  const r = Number(rate);
  const t = Number(time);

  if (![p, r, t].every(Number.isFinite) || p < 0 || r < 0 || t < 0) {
    throw new Error("Please enter valid non-negative numbers.");
  }

  const simpleInterest = (p * r * t) / 100;
  return {
    simpleInterest,
    totalAmount: p + simpleInterest
  };
}

function calculate() {
  const principalInput = document.getElementById("principal");
  const rateInput = document.getElementById("rate");
  const timeInput = document.getElementById("time");
  const result = document.getElementById("result");

  const p = Number(principalInput.value);
  const r = Number(rateInput.value);
  const t = Number(timeInput.value);

  try {
    const calculation = calculateInterest(p, r, t);
    result.innerHTML = `<div>Principal Amount: <span>${p.toFixed(2)}</span></div>
      <div>Total Interest: <span>${calculation.simpleInterest.toFixed(2)}</span></div>
      <div>Total Amount: <span>${calculation.totalAmount.toFixed(2)}</span></div>`;
  } catch (error) {
    result.textContent = error.message;
  }
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("calculate-btn");
    if (button) button.addEventListener("click", calculate);
  });
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { calculateInterest, calculate };
}
