import type { FormulaFn, YearlyRow } from "../../types/calculator";
import { formatINR } from "../../utils/formatters";
import { firstWhere, monthlyInstalment } from "./loanMath";

/**
 * A flat rate charges interest on the full loan for the whole term.
 * The matching reducing-balance rate is the one that gives the same instalment.
 */
export const flatVsReducingFormula: FormulaFn = ({ loanAmount = 0, flatRate = 0, tenureYears = 1 }) => {
  const months = Math.round(tenureYears * 12);
  const totalInterest = (loanAmount * flatRate * tenureYears) / 100;
  const emi = (loanAmount + totalInterest) / months;
  const reducingRate = firstWhere(0, flatRate * 3 + 1, rate => monthlyInstalment(loanAmount, rate, months) >= emi);
  const reducingEmi = monthlyInstalment(loanAmount, flatRate, months);
  const reducingInterest = reducingEmi * months - loanAmount;

  const yearlyData: YearlyRow[] = [];
  let balance = loanAmount;
  let interestPaid = 0;
  for (let month = 1; month <= months; month++) {
    const interest = (balance * reducingRate) / 1200;
    interestPaid += interest;
    balance = Math.max(0, balance + interest - emi);
    if (month % 12 === 0 || month === months) {
      yearlyData.push({
        year: Math.ceil(month / 12),
        invested: Math.round(loanAmount - balance),
        returns: Math.round(interestPaid),
        balance: Math.round(balance),
      });
    }
  }
  const effectiveRate = Math.round(reducingRate * 100) / 100;
  return {
    outputs: {
      effectiveRate,
      emi: Math.round(emi),
      totalInterest: Math.round(totalInterest),
      reducingInterest: Math.round(reducingInterest),
      extraInterest: Math.round(totalInterest - reducingInterest),
    },
    yearlyData,
    pieData: [{ name: "Loan amount", value: loanAmount }, { name: "Interest", value: Math.round(totalInterest) }],
    insights: [
      `A ${flatRate}% flat rate costs the same as a ${effectiveRate}% reducing-balance loan over ${tenureYears} years.`,
      `If ${flatRate}% were a reducing-balance rate, the EMI would be ${formatINR(reducingEmi)} instead of ${formatINR(emi)}.`,
    ],
  };
};
