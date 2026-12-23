import type { FormulaFn, YearlyRow } from "../../types/calculator";
import { formatINR } from "../../utils/formatters";

/** Senior Citizens Savings Scheme: interest is paid out every quarter for five years, so it does not compound. */
export const scssFormula: FormulaFn = ({ deposit = 0, annualInterestRate = 0 }) => {
  const totalInterest = Math.round((deposit * annualInterestRate * 5) / 100);
  const yearlyData: YearlyRow[] = [];
  for (let year = 1; year <= 5; year++) {
    const returns = Math.round((deposit * annualInterestRate * year) / 100);
    yearlyData.push({ year, invested: deposit, returns, balance: deposit + returns });
  }
  return {
    outputs: { quarterlyIncome: Math.round((deposit * annualInterestRate) / 400), yearlyIncome: Math.round((deposit * annualInterestRate) / 100), totalInterest, depositReturned: deposit },
    yearlyData,
    pieData: [{ name: "Deposit returned", value: deposit }, { name: "Interest paid out", value: totalInterest }],
    insights: [
      `You receive ${formatINR(Math.round((deposit * annualInterestRate) / 400))} every quarter for five years, and then your ${formatINR(deposit)} back.`,
      "Interest is taxable at your slab rate. The amounts here are before tax.",
    ],
  };
};
