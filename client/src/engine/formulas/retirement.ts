import type { FormulaFn, YearlyRow } from "../../types/calculator";
import { formatINR } from "../../utils/formatters";

/**
 * Corpus = first year's expenses at retirement, paid at the start of each year and rising
 * with inflation, discounted at the return earned after retirement.
 * The monthly investment fills whatever today's savings will not cover.
 */
export const retirementFormula: FormulaFn = (inputs) => {
  const { currentAge = 30, monthlyExpenses = 0, inflationRate = 0, currentSavings = 0, returnBefore = 0, returnAfter = 0 } = inputs;
  const retirementAge = Math.max(currentAge + 1, inputs.retirementAge ?? 60);
  const lifeExpectancy = Math.max(retirementAge + 1, inputs.lifeExpectancy ?? 85);
  const yearsToGo = retirementAge - currentAge;
  const yearsRetired = lifeExpectancy - retirementAge;

  const firstYearExpenses = monthlyExpenses * 12 * Math.pow(1 + inflationRate / 100, yearsToGo);
  const step = (1 + inflationRate / 100) / (1 + returnAfter / 100);
  let corpus = 0;
  for (let year = 0; year < yearsRetired; year++) corpus += firstYearExpenses * Math.pow(step, year);

  const growth = 1 + returnBefore / 1200;
  const months = yearsToGo * 12;
  const savingsLater = currentSavings * Math.pow(growth, months);
  let perRupee = 0; // what ₹1 invested at the start of every month grows to
  for (let month = 0; month < months; month++) perRupee = (perRupee + 1) * growth;
  const monthlyInvestment = Math.max(0, corpus - savingsLater) / perRupee;

  const yearlyData: YearlyRow[] = [];
  let balance = currentSavings;
  for (let month = 1; month <= months; month++) {
    balance = (balance + monthlyInvestment) * growth;
    if (month % 12 === 0) {
      const invested = Math.round(currentSavings + monthlyInvestment * month);
      yearlyData.push({ year: month / 12, invested, returns: Math.round(balance) - invested, balance: Math.round(balance) });
    }
  }
  const last = yearlyData[yearlyData.length - 1];
  const adjusted = retirementAge !== inputs.retirementAge || lifeExpectancy !== inputs.lifeExpectancy;
  return {
    outputs: {
      corpusNeeded: Math.round(corpus),
      monthlyInvestment: Math.round(monthlyInvestment),
      monthlyExpensesAtRetirement: Math.round(firstYearExpenses / 12),
      savingsAtRetirement: Math.round(savingsLater),
    },
    yearlyData,
    pieData: [{ name: "You put in", value: last.invested }, { name: "Growth", value: last.returns }],
    insights: [
      ...(adjusted ? [`The ages have to be in order, so this uses retirement at ${retirementAge} and planning until ${lifeExpectancy}.`] : []),
      `Expenses of ${formatINR(monthlyExpenses)} a month today become ${formatINR(firstYearExpenses / 12)} a month by age ${retirementAge}.`,
      monthlyInvestment > 0
        ? `Investing ${formatINR(monthlyInvestment)} a month for ${yearsToGo} years gets you to ${formatINR(corpus)}, along with what you have saved.`
        : "At this return, what you have already saved covers the full amount.",
    ],
  };
};
