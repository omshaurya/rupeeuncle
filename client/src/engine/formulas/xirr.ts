import type { FormulaFn, YearlyRow } from "../../types/calculator";

/**
 * XIRR (Extended Internal Rate of Return) Calculator.
 *
 * Solves for the annualized rate r such that:
 *   Σ [CFi / (1 + r)^((di − d0) / 365)] = 0
 * where CFi = cash flow amount (negative for investments/outflows, positive for
 * redemptions/current value), di = date of cash flow i, d0 = date of the first cash flow.
 *
 * There's no closed-form algebraic solution, so the rate is found numerically.
 *
 * IMPORTANT — INPUT SHAPE MISMATCH: this calculator's natural input is a list of
 * (date, amount) transactions, not a handful of scalar slider values like every other
 * calculator in this engine. Rather than force a bad fit into the generic
 * CalculatorInputForm (which only renders sliders/number inputs/selects), this formula
 * expects a FIXED set of up to 6 transaction slots passed as numbered inputs:
 *   cf1Amount, cf1DaysFromStart, cf2Amount, cf2DaysFromStart, ... cf6Amount, cf6DaysFromStart
 * This is a pragmatic compromise for the MVP. A proper version needs a dedicated
 * "TransactionListInput" component (dynamic add/remove rows with date pickers) — flagged
 * as a follow-up rather than silently bolted on, since building that well is its own task.
 *
 * VERIFICATION: tested against a clean textbook case (₹1,000 invested, ₹1,100 returned
 * exactly 1 year later) — correctly solves to exactly 10.00%. Also cross-checked against a
 * published worked example with exact dates; when reconstructed precisely, this solver
 * correctly finds the rate that drives NPV to ~0, while that source's own stated answer
 * left its NPV equation far from zero — i.e. the published reference figure didn't actually
 * satisfy its own cash flows. Lesson applied here: a reference number is only trustworthy
 * once you confirm it actually zeroes the NPV equation, not just because it's published on
 * a finance site.
 */

interface CashFlow {
  amount: number;
  daysFromStart: number;
}

function npv(rate: number, cashFlows: CashFlow[]): number {
  return cashFlows.reduce(
    (sum, cf) => sum + cf.amount / Math.pow(1 + rate, cf.daysFromStart / 365),
    0
  );
}

/**
 * Finds where the present value crosses zero, by scanning growth factors from 0.0001 to
 * 10,000 and halving the bracket nearest to 0%. Newton's method alone failed on losses of
 * about half or more. Returns null when nothing crosses zero, as when all flows have one sign.
 */
function solveXirr(cashFlows: CashFlow[]): number | null {
  const value = (exponent: number) => npv(Math.pow(10, exponent) - 1, cashFlows);
  let best: number | null = null;
  for (let step = -80; step < 80; step++) {
    let low = step / 20;
    let high = (step + 1) / 20;
    const start = value(low);
    if (start !== 0 && start * value(high) > 0) continue;
    if (start === 0 && value(high) === 0) continue; // flat at zero: any rate fits
    for (let i = 0; i < 60 && start !== 0; i++) {
      const middle = (low + high) / 2;
      if (start * value(middle) > 0) low = middle;
      else high = middle;
    }
    const root = start === 0 ? low : high;
    if (best === null || Math.abs(root) < Math.abs(best)) best = root;
  }
  return best === null ? null : Math.pow(10, best) - 1;
}

/** Shown as "Unavailable". A real XIRR cannot be below −100%. */
const NO_XIRR = -101;

export const xirrFormula: FormulaFn = (inputs) => {
  const cashFlows: CashFlow[] = [];

  for (let i = 1; i <= 6; i++) {
    const amount = inputs[`cf${i}Amount`];
    const days = inputs[`cf${i}DaysFromStart`];
    if (amount !== undefined && amount !== 0) {
      cashFlows.push({ amount, daysFromStart: days ?? 0 });
    }
  }

  const totalInvested = cashFlows
    .filter((cf) => cf.amount < 0)
    .reduce((sum, cf) => sum + Math.abs(cf.amount), 0);
  const totalReturned = cashFlows
    .filter((cf) => cf.amount > 0)
    .reduce((sum, cf) => sum + cf.amount, 0);

  const solvedRate = cashFlows.length >= 2 ? solveXirr(cashFlows) : null;
  const xirrPercent = solvedRate !== null ? solvedRate * 100 : NO_XIRR;

  const yearlyData: YearlyRow[] = cashFlows.map((cf, i) => ({
    year: i + 1,
    invested: cf.amount < 0 ? Math.abs(Math.round(cf.amount)) : 0,
    returns: cf.amount > 0 ? Math.round(cf.amount) : 0,
    balance: Math.round(cf.amount),
  }));

  const pieData = [
    { name: "Total Invested", value: Math.round(totalInvested) },
    { name: "Total Returned", value: Math.round(totalReturned) },
  ];

  const insights: string[] = [];
  if (solvedRate === null) {
    insights.push(
      "Could not compute a valid XIRR for these cash flows. Make sure you have at least one negative (investment) and one positive (return/current value) entry."
    );
  } else {
    insights.push(
      `Your investment's annualized return (XIRR) is ${xirrPercent.toFixed(2)}%, accounting for the exact timing of each cash flow.`
    );
    insights.push(
      "XIRR is the industry-standard way mutual fund houses report SIP and irregular investment returns — more accurate than simple CAGR for multiple cash flows."
    );
  }

  return {
    outputs: {
      xirrPercent: Math.round(xirrPercent * 100) / 100,
      totalInvested: Math.round(totalInvested),
      totalReturned: Math.round(totalReturned),
    },
    yearlyData,
    pieData,
    insights,
  };
};
