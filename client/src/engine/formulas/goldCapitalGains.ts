import type { FormulaFn } from "../../types/calculator";
import { cessNote } from "./newRegimeTax";

/**
 * Physical gold, coins and jewellery sold on or after 23 July 2024.
 *
 * Held > 24 months: 12.5% without indexation, whenever it was bought. The choice of 20%
 * with indexation for older purchases covers only land and buildings, not gold.
 * Held ≤ 24 months: taxed at the slab rate.
 *
 * Not for Sovereign Gold Bonds, gold ETFs or gold mutual funds, which have other rules.
 */
export const goldCapitalGainsFormula: FormulaFn = (inputs) => {
  const purchasePrice = inputs.purchasePrice ?? 0;
  const salePrice = inputs.salePrice ?? 0;
  const holdingPeriodMonths = inputs.holdingPeriodMonths ?? 24;
  const slabRate = inputs.slabRate ?? 30;

  const totalGain = salePrice - purchasePrice;
  const isLongTerm = holdingPeriodMonths > 24;

  const taxAmount = totalGain <= 0 ? 0 : totalGain * (isLongTerm ? 0.125 : slabRate / 100);

  const netProceedsAfterTax = salePrice - Math.round(taxAmount);

  const pieData =
    totalGain > 0
      ? [
          { name: "Purchase Cost", value: Math.round(purchasePrice) },
          { name: "Tax Payable", value: Math.round(taxAmount) },
          { name: "Net Gain (after tax)", value: Math.round(totalGain - taxAmount) },
        ]
      : [{ name: "Capital Loss", value: Math.round(Math.abs(totalGain)) }];

  const insights: string[] = [];
  if (totalGain <= 0) {
    insights.push(`You have a capital loss of ₹${Math.abs(Math.round(totalGain)).toLocaleString("en-IN")}.`);
  } else if (!isLongTerm) {
    insights.push(
      `Held for ${holdingPeriodMonths} months (short-term, ≤24 months), your gain is taxed at your slab rate (${slabRate}%), giving a tax of ₹${Math.round(taxAmount).toLocaleString("en-IN")}.`
    );
  } else {
    insights.push(
      `Held for more than 24 months, your gain is long-term and taxed at 12.5% without indexation, giving a tax of ₹${Math.round(taxAmount).toLocaleString("en-IN")}. This applies even to gold bought before 23 July 2024.`
    );
  }
  insights.push(
    "This calculator is for physical gold, coins, and jewelry only — Sovereign Gold Bonds and Gold ETFs/Mutual Funds follow different rules and aren't covered here."
  );

  if (taxAmount > 0) insights.push(cessNote(taxAmount));

  return {
    outputs: {
      totalGain: Math.round(totalGain),
      taxAmount: Math.round(taxAmount),
      netProceedsAfterTax: Math.round(netProceedsAfterTax),
    },
    yearlyData: [],
    pieData,
    insights,
  };
};
