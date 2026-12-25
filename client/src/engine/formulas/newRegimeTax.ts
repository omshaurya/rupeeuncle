import { formatINR } from "../../utils/formatters";

/**
 * New tax regime, resident individuals. Same slabs for FY 2025-26 and FY 2026-27.
 * Income up to ₹12 lakh after the standard deduction is tax-free (Section 87A rebate).
 * Just above it, marginal relief limits the tax to the income over ₹12 lakh.
 * Surcharge starts above ₹50 lakh, with its own marginal relief at each step.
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
const SURCHARGE_STEPS = [
  { above: 5000000, rate: 0.1 },
  { above: 10000000, rate: 0.15 },
  { above: 20000000, rate: 0.25 },
];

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

/** Tax plus surcharge. Crossing a step never costs more than the income above it. */
function withSurcharge(income: number): number {
  const tax = slabTax(income, NEW_REGIME_SLABS);
  const step = SURCHARGE_STEPS.filter(({ above }) => income > above).at(-1);
  if (!step) return tax;
  return Math.min(tax * (1 + step.rate), withSurcharge(step.above) + income - step.above);
}

export function newRegimeTax(taxableIncome: number) {
  const slabs = slabTax(taxableIncome, NEW_REGIME_SLABS);
  const afterRebate = Math.min(slabs, Math.max(0, taxableIncome - REBATE_THRESHOLD));
  const surcharge = withSurcharge(taxableIncome) - slabs;
  return { relief: slabs - afterRebate, surcharge, total: (afterRebate + surcharge) * (1 + CESS_RATE) };
}

/** The capital gains calculators show tax before cess, so they say what it comes to with cess. */
export const cessNote = (tax: number) =>
  `The tax shown is before the 4% health and education cess. With cess it comes to ${formatINR(tax * (1 + CESS_RATE))}. Any surcharge is extra.`;
