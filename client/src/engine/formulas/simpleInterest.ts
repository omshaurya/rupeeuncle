import type { FormulaFn, YearlyRow } from "../../types/calculator";
import { formatINR } from "../../utils/formatters";

/** Interest = principal × rate × time. Interest never earns interest. */
export const simpleInterestFormula: FormulaFn = ({ principal = 0, annualInterestRate = 0, years = 0 }) => {
  const interestAfter = (time: number) => (principal * annualInterestRate * time) / 100;
  const totalInterest = Math.round(interestAfter(years));
  const yearlyData: YearlyRow[] = [];
  for (let year = 1; year <= Math.ceil(years); year++) {
    const returns = Math.round(interestAfter(Math.min(year, years)));
    yearlyData.push({ year, invested: principal, returns, balance: principal + returns });
  }
  return {
    outputs: { totalInterest, monthlyInterest: Math.round(interestAfter(1 / 12)), totalAmount: principal + totalInterest },
    yearlyData,
    pieData: [{ name: "Principal", value: principal }, { name: "Interest", value: totalInterest }],
    insights: [`At ${annualInterestRate}% simple interest, ${formatINR(principal)} earns or costs ${formatINR(totalInterest)} over ${years} years.`],
  };
};
