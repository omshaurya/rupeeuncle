import type { FormulaFn } from "../../types/calculator";
import { formatINR } from "../../utils/formatters";

/** Average price = total amount paid ÷ total shares, across up to three purchases. */
export const stockAverageFormula: FormulaFn = (inputs) => {
  const buys = [1, 2, 3].map(n => ({ shares: inputs[`shares${n}`] ?? 0, price: inputs[`price${n}`] ?? 0 }));
  const currentPrice = inputs.currentPrice ?? 0;
  const totalShares = buys.reduce((sum, buy) => sum + buy.shares, 0);
  const cost = buys.reduce((sum, buy) => sum + buy.shares * buy.price, 0);
  const averagePrice = totalShares > 0 ? cost / totalShares : 0;
  const profit = totalShares * currentPrice - cost;
  const change = cost > 0 ? (profit / cost) * 100 : 0;
  return {
    outputs: {
      averagePrice: Math.round(averagePrice * 100) / 100,
      totalShares,
      totalInvested: Math.round(cost),
      profit: Math.round(profit),
      profitPercent: Math.round(change * 100) / 100,
    },
    yearlyData: [],
    pieData: buys
      .map((buy, i) => ({ name: `Purchase ${i + 1}`, value: Math.round(buy.shares * buy.price) }))
      .filter(part => part.value > 0),
    insights: totalShares > 0
      ? [`The share price has to be above ${formatINR(averagePrice, { decimals: 2 })} for the ${totalShares.toLocaleString("en-IN")} shares to be in profit, before brokerage and taxes.`]
      : [],
  };
};
