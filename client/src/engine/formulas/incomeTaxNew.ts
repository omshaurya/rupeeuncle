import type { FormulaFn, YearlyRow } from "../../types/calculator";
import { NEW_REGIME_SLABS, NEW_REGIME_STANDARD_DEDUCTION, newRegimeTax } from "./newRegimeTax";

/**
 * Income Tax Calculator — New Tax Regime (Section 115BAC), FY 2026-27.
 * The slabs are the same as for FY 2025-26.
 *
 * Slabs (annual taxable income, after standard deduction):
 *   ₹0 – ₹4,00,000        : Nil
 *   ₹4,00,000 – ₹8,00,000  : 5%
 *   ₹8,00,000 – ₹12,00,000 : 10%
 *   ₹12,00,000 – ₹16,00,000: 15%
 *   ₹16,00,000 – ₹20,00,000: 20%
 *   ₹20,00,000 – ₹24,00,000: 25%
 *   above ₹24,00,000       : 30%
 *
 * Standard deduction for salaried individuals: ₹75,000
 * Section 87A rebate: full tax rebate (up to ₹60,000) if taxable income ≤ ₹12,00,000,
 *   making effective tax-free threshold ₹12,75,000 gross salary for salaried taxpayers.
 * Health & education cess: 4% on tax after rebate.
 *
 * Surcharge above ₹50 lakh, with marginal relief, comes from newRegimeTax.ts.
 */

export const incomeTaxNewRegimeFormula: FormulaFn = (inputs) => {
  const grossAnnualIncome = inputs.grossAnnualIncome ?? 0;
  const employerNpsContribution = inputs.employerNpsContribution ?? 0; // Sec 80CCD(2), allowed even in new regime

  const taxableIncome = Math.max(
    0,
    grossAnnualIncome - NEW_REGIME_STANDARD_DEDUCTION - employerNpsContribution
  );

  const { relief: rebateApplied, surcharge, total } = newRegimeTax(taxableIncome);
  const totalTaxPayable = Math.round(total);
  const inHandIncome = Math.round(grossAnnualIncome - totalTaxPayable);

  // "Yearly" data here represents slab-wise breakdown rather than a multi-year projection,
  // since income tax is a single-year calculation, not a compounding one.
  const yearlyData: YearlyRow[] = [];
  let lowerBound = 0;
  let cumulativeTax = 0;
  for (const slab of NEW_REGIME_SLABS) {
    if (taxableIncome <= lowerBound) break;
    const taxableInThisSlab = Math.min(taxableIncome, slab.upTo) - lowerBound;
    const taxInThisSlab = taxableInThisSlab * slab.rate;
    cumulativeTax += taxInThisSlab;
    yearlyData.push({
      year: yearlyData.length + 1,
      invested: Math.round(lowerBound),
      returns: Math.round(taxInThisSlab),
      balance: Math.round(cumulativeTax),
      slabRate: slab.rate * 100,
      slabUpTo: slab.upTo === Infinity ? lowerBound + taxableInThisSlab : slab.upTo,
    });
    lowerBound = slab.upTo;
  }

  const pieData = [
    { name: "In-Hand Income", value: inHandIncome },
    { name: "Total Tax Payable", value: totalTaxPayable },
  ];

  const insights: string[] = [];
  if (rebateApplied > 0 && totalTaxPayable > 0) {
    insights.push(
      `Your taxable income is just over ₹12,00,000, so marginal relief takes ₹${Math.round(rebateApplied).toLocaleString("en-IN")} off the slab tax.`
    );
  } else if (rebateApplied > 0) {
    insights.push(
      `Your taxable income of ₹${taxableIncome.toLocaleString("en-IN")} qualifies for a full Section 87A rebate, making your tax liability nil.`
    );
  }
  if (surcharge > 0) {
    insights.push(`Taxable income above ₹50,00,000 attracts a surcharge. It adds ₹${Math.round(surcharge).toLocaleString("en-IN")} here, before cess.`);
  }
  insights.push(
    `On a gross annual income of ₹${grossAnnualIncome.toLocaleString("en-IN")}, your taxable income after standard deduction is ₹${taxableIncome.toLocaleString("en-IN")}, resulting in a total tax payable of ₹${totalTaxPayable.toLocaleString("en-IN")} (including 4% cess).`
  );

  return {
    outputs: {
      taxableIncome: Math.round(taxableIncome),
      totalTaxPayable,
      inHandIncome,
      rebateApplied: Math.round(rebateApplied),
    },
    yearlyData,
    pieData,
    insights,
  };
};
