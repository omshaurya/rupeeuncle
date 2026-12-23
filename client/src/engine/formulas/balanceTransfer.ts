import type { FormulaFn, YearlyRow } from "../../types/calculator";
import { formatINR } from "../../utils/formatters";
import { monthlyInstalment } from "./loanMath";

/** Compares the instalments left on a loan with the same balance and term at another lender. */
export const balanceTransferFormula: FormulaFn = (inputs) => {
  const { outstanding = 0, currentRate = 0, newRate = 0, remainingYears = 1, transferCost = 0 } = inputs;
  const months = Math.round(remainingYears * 12);
  const currentEmi = monthlyInstalment(outstanding, currentRate, months);
  const newEmi = monthlyInstalment(outstanding, newRate, months);
  const monthlySaving = currentEmi - newEmi;
  const netSaving = monthlySaving * months - transferCost;
  const payback = monthlySaving > 0 ? Math.ceil(transferCost / monthlySaving) : -1;
  const breakEvenMonths = payback > months ? -1 : payback;

  const yearlyData: YearlyRow[] = [];
  for (let year = 1; year <= remainingYears; year++) {
    const stay = Math.round(currentEmi * year * 12);
    const move = Math.round(newEmi * year * 12 + transferCost);
    yearlyData.push({ year, invested: stay, returns: move, balance: stay - move });
  }
  return {
    outputs: {
      netSaving: Math.round(netSaving),
      currentEmi: Math.round(currentEmi),
      newEmi: Math.round(newEmi),
      monthlySaving: Math.round(monthlySaving),
      breakEvenMonths,
    },
    yearlyData,
    pieData: [],
    insights: [
      netSaving > 0
        ? `Moving the loan saves ${formatINR(netSaving)} over ${remainingYears} years, after ${formatINR(transferCost)} in costs.`
        : `Moving the loan costs ${formatINR(-netSaving)} more than staying.`,
      ...(breakEvenMonths > 0 ? [`The lower EMI recovers the transfer costs in ${breakEvenMonths} months.`] : []),
      "Ask your current lender for a lower rate first. It is often cheaper than moving.",
    ],
  };
};
