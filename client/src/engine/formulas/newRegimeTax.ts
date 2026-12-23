/**
 * New tax regime, resident individuals. Same slabs for FY 2025-26 and FY 2026-27.
 * Income up to ₹12 lakh after the standard deduction is tax-free (Section 87A rebate).
 * Just above it, marginal relief limits the tax to the income over ₹12 lakh.
 * Surcharge, which starts above ₹50 lakh, is not included.
 */
export const NEW_REGIME_SLABS = [
  { upTo: 400000, rate: 0 },
  { upTo: 800000, rate: 0.05 },
  { upTo: 1200000, rate: 0.1 },
  { upTo: 1600000, rate: 0.15 },
  { upTo: 2000000, rate: 0.2 },
  { upTo: 2400000, rate: 0.25 },
  { upTo: Infinity, rate: 0.3 },
];
export const NEW_REGIME_STANDARD_DEDUCTION = 75000;
export const CESS_RATE = 0.04;
const REBATE_THRESHOLD = 1200000;

export function slabTax(income: number, slabs: { upTo: number; rate: number }[]): number {
  let tax = 0;
  let lower = 0;
  for (const slab of slabs) {
    if (income <= lower) break;
    tax += (Math.min(income, slab.upTo) - lower) * slab.rate;
    lower = slab.upTo;
  }
  return tax;
}

export function newRegimeTax(taxableIncome: number) {
  const beforeRelief = slabTax(taxableIncome, NEW_REGIME_SLABS);
  const beforeCess = Math.min(beforeRelief, Math.max(0, taxableIncome - REBATE_THRESHOLD));
  return { relief: beforeRelief - beforeCess, total: beforeCess * (1 + CESS_RATE) };
}
