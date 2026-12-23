import type { FormulaFn, YearlyRow } from "../../types/calculator";
import { formatINR } from "../../utils/formatters";

/** National Savings Certificate: five years, interest added once a year and paid at maturity. */
export const nscFormula: FormulaFn = ({ principal = 0, annualInterestRate = 0 }) => {
  const yearlyData: YearlyRow[] = [];
  for (let year = 1; year <= 5; year++) {
    const balance = Math.round(principal * Math.pow(1 + annualInterestRate / 100, year));
    yearlyData.push({ year, invested: principal, returns: balance - principal, balance });
  }
  const maturityAmount = yearlyData[4].balance;
  const totalInterest = maturityAmount - principal;
  return {
    outputs: { maturityAmount, totalInterest, principalAmount: principal },
    yearlyData,
    pieData: [{ name: "Deposit", value: principal }, { name: "Interest", value: totalInterest }],
    insights: [
      `${formatINR(principal)} becomes ${formatINR(maturityAmount)} after five years at ${annualInterestRate}%.`,
      "The rate on the day you buy the certificate stays the same for all five years.",
    ],
  };
};
