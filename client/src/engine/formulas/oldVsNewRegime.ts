import type { FormulaFn } from "../../types/calculator";
import { formatINR } from "../../utils/formatters";
import { firstWhere } from "./loanMath";
import { CESS_RATE, NEW_REGIME_STANDARD_DEDUCTION, newRegimeTax, slabTax } from "./newRegimeTax";

const OLD_STANDARD_DEDUCTION = 50000;
const OLD_REBATE_THRESHOLD = 500000;

/** ageGroup 0: under 60, 1: 60 to 79, 2: 80 and over. Only the tax-free limit differs. */
export function oldRegimeTax(taxableIncome: number, ageGroup: number): number {
  if (taxableIncome <= OLD_REBATE_THRESHOLD) return 0; // Section 87A rebate covers all of it
  const taxFree = [250000, 300000, 500000][ageGroup] ?? 250000;
  return slabTax(taxableIncome, [
    { upTo: taxFree, rate: 0 },
    { upTo: 500000, rate: 0.05 },
    { upTo: 1000000, rate: 0.2 },
    { upTo: Infinity, rate: 0.3 },
  ]) * (1 + CESS_RATE);
}

export const oldVsNewRegimeFormula: FormulaFn = (inputs) => {
  const { grossSalary = 0, ageGroup = 0, section80C = 0, section80D = 0, hraExemption = 0, homeLoanInterest = 0, otherDeductions = 0 } = inputs;
  const deductions = section80C + section80D + hraExemption + homeLoanInterest + otherDeductions;
  const oldTaxWith = (amount: number) => oldRegimeTax(Math.max(0, grossSalary - OLD_STANDARD_DEDUCTION - amount), ageGroup);

  const newTax = Math.round(newRegimeTax(Math.max(0, grossSalary - NEW_REGIME_STANDARD_DEDUCTION)).total);
  const oldTax = Math.round(oldTaxWith(deductions));
  const saving = Math.abs(newTax - oldTax);
  const cheaperRegime = newTax < oldTax ? 1 : oldTax < newTax ? 2 : 0;
  const needed = oldTaxWith(0) <= newTax ? 0 : Math.ceil(firstWhere(0, grossSalary, amount => oldTaxWith(amount) <= newTax));
  const tax = Math.min(newTax, oldTax);
  return {
    outputs: { cheaperRegime, taxSaving: saving, newRegimeTax: newTax, oldRegimeTax: oldTax, deductionsNeeded: needed },
    yearlyData: [],
    pieData: [{ name: "Salary after tax", value: grossSalary - tax }, { name: "Income tax", value: tax }],
    insights: [
      cheaperRegime === 0
        ? `Both regimes give the same tax: ${formatINR(newTax)}.`
        : `The ${cheaperRegime === 1 ? "new" : "old"} regime costs ${formatINR(saving)} less for the year.`,
      `You entered ${formatINR(deductions)} of deductions. The old regime matches the new one once they reach about ${formatINR(needed)}, on top of its ${formatINR(OLD_STANDARD_DEDUCTION)} standard deduction.`,
    ],
  };
};
