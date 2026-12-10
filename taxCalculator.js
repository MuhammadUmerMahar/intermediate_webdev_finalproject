// Compatibility entry point required by the Docker packaging task.
// The calculator's browser entry point remains script.js, as referenced by index.html.
// This file exposes the same calculation function for environments that load it directly.
function calculateTaxInterest(principal, rate, time) {
  const p = Number(principal);
  const r = Number(rate);
  const t = Number(time);
  if (![p, r, t].every(Number.isFinite) || p < 0 || r < 0 || t < 0) {
    throw new Error("Please enter valid non-negative numbers.");
  }
  const simpleInterest = (p * r * t) / 100;
  return { simpleInterest, totalAmount: p + simpleInterest };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { calculateTaxInterest };
}
