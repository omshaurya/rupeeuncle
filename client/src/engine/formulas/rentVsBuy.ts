import type { FormulaFn, YearlyRow } from "../../types/calculator";
import { formatINR } from "../../utils/formatters";
import { monthlyInstalment } from "./loanMath";

/**
 * Two people start with the same cash and spend the same each month. One buys; the other
 * rents and invests the down payment and purchase costs. Whoever has the lower monthly
 * cost invests the difference. After the chosen period we compare what each one owns.
 */
export const rentVsBuyFormula: FormulaFn = (inputs) => {
  const {
    homePrice = 0, downPaymentPercent = 0, purchaseCostPercent = 0, loanRate = 0, loanYears = 1,
    monthlyRent = 0, rentIncrease = 0, homeGrowth = 0, upkeepPercent = 0, investmentReturn = 0, years = 1,
  } = inputs;
  const downPayment = (homePrice * downPaymentPercent) / 100;
  const upfront = downPayment + (homePrice * purchaseCostPercent) / 100;
  const emi = monthlyInstalment(homePrice - downPayment, loanRate, loanYears * 12);
  const growth = 1 + investmentReturn / 1200;

  let loan = homePrice - downPayment;
  let renterFund = upfront;
  let buyerFund = 0;
  let breakEvenYear = -1;
  const yearlyData: YearlyRow[] = [];
  for (let month = 1; month <= years * 12; month++) {
    const yearsPassed = Math.floor((month - 1) / 12);
    const rent = monthlyRent * Math.pow(1 + rentIncrease / 100, yearsPassed);
    const upkeep = (homePrice * Math.pow(1 + homeGrowth / 100, yearsPassed) * upkeepPercent) / 1200;
    const ownerCost = (month <= loanYears * 12 ? emi : 0) + upkeep;
    renterFund = (renterFund + Math.max(0, ownerCost - rent)) * growth;
    buyerFund = (buyerFund + Math.max(0, rent - ownerCost)) * growth;
    loan = month >= loanYears * 12 ? 0 : loan * (1 + loanRate / 1200) - emi;
    if (month % 12 === 0) {
      const year = month / 12;
      const buyer = Math.round(homePrice * Math.pow(1 + homeGrowth / 100, year) - loan + buyerFund);
      const renter = Math.round(renterFund);
      if (breakEvenYear < 0 && buyer >= renter) breakEvenYear = year;
      yearlyData.push({ year, invested: renter, returns: buyer - renter, balance: buyer });
    }
  }
  const { invested: renterWealth, balance: buyerWealth, returns: buyingAhead } = yearlyData[yearlyData.length - 1];
  return {
    outputs: { buyingAhead, buyerWealth, renterWealth, breakEvenYear, emi: Math.round(emi), upfrontCash: Math.round(upfront) },
    yearlyData,
    pieData: [],
    insights: [
      buyingAhead >= 0
        ? `After ${years} years, buying leaves you ${formatINR(buyingAhead)} better off than renting.`
        : `After ${years} years, renting and investing the difference leaves you ${formatINR(-buyingAhead)} better off than buying.`,
      "The result depends heavily on home price growth and investment returns. Try lower and higher values for both.",
      "Income tax, capital gains tax and the cost of selling the home are not included.",
    ],
  };
};
