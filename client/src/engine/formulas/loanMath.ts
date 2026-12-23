/** Monthly instalment that clears `principal` in `months` at a yearly percentage rate. */
export function monthlyInstalment(principal: number, annualRate: number, months: number): number {
  const rate = annualRate / 1200;
  if (rate === 0) return principal / months;
  const factor = Math.pow(1 + rate, months);
  return (principal * rate * factor) / (factor - 1);
}

/** Smallest x in [low, high] for which `reached` is true, given that it stays true from there on. */
export function firstWhere(low: number, high: number, reached: (x: number) => boolean): number {
  for (let i = 0; i < 80; i++) {
    const middle = (low + high) / 2;
    if (reached(middle)) high = middle;
    else low = middle;
  }
  return high;
}
