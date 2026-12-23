import type { FormulaFn, YearlyRow } from "../../types/calculator";
import { formatINR } from "../../utils/formatters";

/** Future cost = cost today × (1 + inflation)^years. Buying power divides by the same factor. */
export const inflationFormula: FormulaFn = ({ amountToday = 0, inflationRate = 0, years = 0 }) => {
  const factor = Math.pow(1 + inflationRate / 100, years);
  const futureCost = Math.round(amountToday * factor);
  const buyingPower = Math.round(amountToday / factor);
  const yearlyData: YearlyRow[] = [];
  for (let year = 1; year <= years; year++) {
    const balance = Math.round(amountToday * Math.pow(1 + inflationRate / 100, year));
    yearlyData.push({ year, invested: amountToday, returns: balance - amountToday, balance });
  }
  return {
    outputs: { futureCost, extraCost: futureCost - amountToday, buyingPower },
    yearlyData,
    pieData: [{ name: "Cost today", value: amountToday }, { name: "Added by inflation", value: futureCost - amountToday }],
    insights: [
      `Something that costs ${formatINR(amountToday)} today would cost ${formatINR(futureCost)} in ${years} years.`,
      `${formatINR(amountToday)} kept as cash would buy only what ${formatINR(buyingPower)} buys today.`,
    ],
  };
};
