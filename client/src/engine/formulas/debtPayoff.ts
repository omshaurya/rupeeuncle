import type { FormulaFn, YearlyRow } from "../../types/calculator";

interface Debt {
  name: string;
  balance: number;
  annualRate: number;
  minPayment: number;
}

/**
 * Debt Payoff Calculator — Snowball vs Avalanche methods.
 *
 * Both methods make minimum payments on every debt, then direct ALL extra payment budget
 * toward ONE target debt:
 *   - Snowball: target the smallest BALANCE first (psychological quick wins)
 *   - Avalanche: target the highest INTEREST RATE first (mathematically optimal)
 * Once the target debt is paid off, its entire payment (minimum + rollover) "snowballs"
 * onto the next target debt. This is simulated month-by-month using standard monthly
 * interest accrual (same convention as the EMI calculator's amortization, already verified).
 *
 * Supports up to 4 debts for this MVP — covers the common case (credit card + 2-3 loans)
 * without needing a dynamic add/remove row UI.
 */
function simulatePayoff(
  debts: Debt[],
  extraPayment: number,
  method: "snowball" | "avalanche"
) {
  const working = debts.map(d => ({ ...d }));
  const budget = debts.reduce((sum, debt) => sum + debt.minPayment, extraPayment);
  const principal = debts.reduce((sum, debt) => sum + debt.balance, 0);
  const yearlyData: YearlyRow[] = [];
  const payoffOrder: string[] = [];
  let totalInterestPaid = 0;
  let month = 0;
  let outstanding = principal;
  while (outstanding > 0.01 && month < 600) {
    month++;
    const active = working.filter(d => d.balance > 0.01).sort((a, b) =>
      method === "snowball" ? a.balance - b.balance : b.annualRate - a.annualRate
    );
    let available = budget;
    // Pay each minimum first. All freed payments roll over, including within a month.
    for (const debt of active) {
      const interest = debt.balance * debt.annualRate / 1200;
      totalInterestPaid += interest;
      debt.balance += interest;
      const payment = Math.min(debt.minPayment, debt.balance);
      debt.balance -= payment;
      available -= payment;
    }
    for (const debt of active) {
      const extra = Math.min(debt.balance, Math.max(0, available));
      debt.balance -= extra;
      available -= extra;
      if (debt.balance <= 0.01) {
        debt.balance = 0;
        payoffOrder.push(debt.name);
      }
    }
    outstanding = working.reduce((sum, debt) => sum + debt.balance, 0);
    if (month % 12 === 0 || outstanding <= 0.01) {
      yearlyData.push({
        year: Math.ceil(month / 12),
        invested: Math.round(principal - outstanding),
        returns: Math.round(totalInterestPaid),
        balance: Math.round(outstanding),
      });
    }
  }
  return { totalMonths: outstanding > 0.01 ? -1 : month, totalInterestPaid: Math.round(totalInterestPaid), payoffOrder, yearlyData };
}

export const debtPayoffFormula: FormulaFn = (inputs) => {
  const debts: Debt[] = [];
  for (let i = 1; i <= 4; i++) {
    const balance = inputs[`debt${i}Balance`];
    if (balance && balance > 0) {
      debts.push({
        name: `Debt ${i}`,
        balance,
        annualRate: inputs[`debt${i}Rate`] ?? 0,
        minPayment: inputs[`debt${i}MinPayment`] ?? 0,
      });
    }
  }

  const extraPayment = inputs.extraMonthlyPayment ?? 0;
  const useSnowball = (inputs.method ?? 0) === 0; // 0 = snowball, 1 = avalanche

  if (debts.length === 0) {
    return {
      outputs: { totalMonths: 0, totalInterestPaid: 0, totalDebt: 0 },
      yearlyData: [],
      pieData: [],
      insights: ["Enter at least one debt to see your payoff plan."],
    };
  }

  const totalDebt = debts.reduce((sum, d) => sum + d.balance, 0);
  const result = simulatePayoff(debts, extraPayment, useSnowball ? "snowball" : "avalanche");

  // Also compute the OTHER method for comparison in insights
  const otherResult = simulatePayoff(
    debts,
    extraPayment,
    useSnowball ? "avalanche" : "snowball"
  );

  const { yearlyData } = result;
  if (result.totalMonths === -1) {
    return {
      outputs: { totalMonths: -1, totalInterestPaid: -1, totalDebt: Math.round(totalDebt) },
      yearlyData: [],
      pieData: [],
      insights: ["This payment budget does not clear the debts within 50 years. Try increasing the monthly payment."],
    };
  }

  const pieData = [
    { name: "Principal", value: Math.round(totalDebt) },
    { name: "Total Interest Paid", value: result.totalInterestPaid },
  ];

  const methodName = useSnowball ? "Snowball" : "Avalanche";
  const otherMethodName = useSnowball ? "Avalanche" : "Snowball";
  const interestDiff = result.totalInterestPaid - otherResult.totalInterestPaid;

  const insights: string[] = [
    `Using the ${methodName} method, you'll be debt-free in ${result.totalMonths} months, paying ₹${result.totalInterestPaid.toLocaleString("en-IN")} in total interest.`,
    `Payoff order: ${result.payoffOrder.join(" → ")}.`,
  ];

  if (otherResult.totalMonths !== -1 && Math.abs(interestDiff) > 100) {
    insights.push(
      interestDiff > 0
        ? `The ${otherMethodName} method would save you ₹${Math.abs(interestDiff).toLocaleString("en-IN")} in interest, though ${methodName} may help you stay motivated with faster early wins.`
        : `${methodName} also saves you ₹${Math.abs(interestDiff).toLocaleString("en-IN")} compared to ${otherMethodName} in this case.`
    );
  }

  return {
    outputs: {
      totalMonths: result.totalMonths,
      totalInterestPaid: result.totalInterestPaid,
      totalDebt: Math.round(totalDebt),
    },
    yearlyData,
    pieData,
    insights,
  };
};
