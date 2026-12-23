import type { FormulaFn, YearlyRow } from "../../types/calculator";
import { formatINR } from "../../utils/formatters";

/**
 * Kisan Vikas Patra pays exactly double after a notified number of months.
 * In between, value = deposit × 2^(months held ÷ doubling months).
 */
export const kvpFormula: FormulaFn = ({ principal = 0, doublingMonths = 115 }) => {
  const yearlyData: YearlyRow[] = [];
  for (let year = 1; year <= Math.ceil(doublingMonths / 12); year++) {
    const months = Math.min(year * 12, doublingMonths);
    const balance = Math.round(principal * Math.pow(2, months / doublingMonths));
    yearlyData.push({ year, invested: principal, returns: balance - principal, balance });
  }
  const impliedRate = Math.round((Math.pow(2, 12 / doublingMonths) - 1) * 1000) / 10;
  const years = Math.floor(doublingMonths / 12);
  const months = doublingMonths % 12;
  return {
    outputs: { maturityAmount: principal * 2, totalInterest: principal, impliedRate },
    yearlyData,
    pieData: [{ name: "Deposit", value: principal }, { name: "Interest", value: principal }],
    insights: [
      `${formatINR(principal)} doubles to ${formatINR(principal * 2)} in ${years} years${months ? ` and ${months} months` : ""}. That works out to ${impliedRate}% a year.`,
      "The values for the years in between show steady growth. The amount paid on early closure is set by the scheme’s own table.",
    ],
  };
};
