import type { FormulaFn, YearlyRow } from "../../types/calculator";
import { formatINR } from "../../utils/formatters";

/** Post Office Monthly Income Scheme: interest is paid out every month for five years. A single account holds up to ₹9 lakh and a joint one ₹15 lakh. */
export const postOfficeMisFormula: FormulaFn = ({ amount = 0, accountType = 1, annualInterestRate = 0 }) => {
  const limit = accountType === 2 ? 1500000 : 900000;
  const deposit = Math.min(amount, limit);
  const totalInterest = Math.round((deposit * annualInterestRate * 5) / 100);
  const yearlyData: YearlyRow[] = [];
  for (let year = 1; year <= 5; year++) {
    const returns = Math.round((deposit * annualInterestRate * year) / 100);
    yearlyData.push({ year, invested: deposit, returns, balance: deposit + returns });
  }
  return {
    outputs: { monthlyIncome: Math.round((deposit * annualInterestRate) / 1200), yearlyIncome: Math.round((deposit * annualInterestRate) / 100), totalInterest, depositReturned: deposit },
    yearlyData,
    pieData: [{ name: "Deposit returned", value: deposit }, { name: "Interest paid out", value: totalInterest }],
    insights: [
      `You receive ${formatINR(Math.round((deposit * annualInterestRate) / 1200))} every month for five years, and then your ${formatINR(deposit)} back.`,
      ...(amount > limit ? [`A ${accountType === 2 ? "joint" : "single"} account can hold ${formatINR(limit)} at most, so the result uses that amount.`] : []),
      "Interest is taxable at your slab rate. The amounts here are before tax.",
    ],
  };
};
