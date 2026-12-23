import type { FormulaFn, YearlyRow } from "../../types/calculator";
import { formatINR } from "../../utils/formatters";

/** Amount = P × (1 + r/n)^(n × t), where n is how many times a year interest is added. */
export const compoundInterestFormula: FormulaFn = ({ principal = 0, annualInterestRate = 0, years = 0, frequency = 4 }) => {
  const rate = annualInterestRate / 100;
  const amountAfter = (time: number) => principal * Math.pow(1 + rate / frequency, frequency * time);
  const yearlyData: YearlyRow[] = [];
  for (let year = 1; year <= years; year++) {
    const balance = Math.round(amountAfter(year));
    yearlyData.push({ year, invested: principal, returns: balance - principal, balance });
  }
  const totalAmount = Math.round(amountAfter(years));
  const totalInterest = totalAmount - principal;
  const simpleInterest = Math.round(principal * rate * years);
  const effectiveRate = Math.round((Math.pow(1 + rate / frequency, frequency) - 1) * 10000) / 100;
  return {
    outputs: { totalAmount, totalInterest, extraOverSimple: totalInterest - simpleInterest, effectiveRate },
    yearlyData,
    pieData: [{ name: "Principal", value: principal }, { name: "Interest", value: totalInterest }],
    insights: [
      `${formatINR(principal)} grows to ${formatINR(totalAmount)} in ${years} years.`,
      `Simple interest at the same rate would give ${formatINR(simpleInterest)}. Compounding adds ${formatINR(totalInterest - simpleInterest)}.`,
    ],
  };
};
