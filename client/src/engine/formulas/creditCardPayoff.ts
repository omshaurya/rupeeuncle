import type { FormulaFn, YearlyRow } from "../../types/calculator";
import { formatINR } from "../../utils/formatters";

const MAX_MONTHS = 600;
const SMALLEST_MINIMUM_DUE = 500;

/**
 * Each month interest (plus GST on it) is added to the balance, then a payment is made.
 * paymentMode 0 pays a fixed amount; 1 pays a percentage of the balance, but at least ₹500.
 */
export const creditCardPayoffFormula: FormulaFn = (inputs) => {
  const { cardBalance = 0, monthlyRate = 0, gstOnInterest = 0, paymentMode = 0, monthlyPayment = 0, minimumDuePercent = 5 } = inputs;
  const rate = (monthlyRate / 100) * (1 + gstOnInterest / 100);

  let balance = cardBalance;
  let interestPaid = 0;
  let paid = 0;
  let months = 0;
  let firstPayment = 0;
  const yearlyData: YearlyRow[] = [];
  while (balance > 0.005 && months < MAX_MONTHS) {
    months++;
    const interest = balance * rate;
    const due = balance + interest;
    const planned = paymentMode === 1 ? Math.max(SMALLEST_MINIMUM_DUE, (due * minimumDuePercent) / 100) : monthlyPayment;
    const payment = Math.min(due, planned);
    if (months === 1) firstPayment = payment;
    // A payment that doesn't cover the interest never clears the card.
    if (payment <= interest) break;
    interestPaid += interest;
    paid += payment;
    balance = due - payment;
    if (months % 12 === 0 || balance <= 0.005) {
      yearlyData.push({
        year: Math.ceil(months / 12),
        invested: Math.round(paid),
        returns: Math.round(interestPaid),
        balance: Math.round(balance),
      });
    }
  }
  const cleared = balance <= 0.005;
  const firstInterest = cardBalance * rate;
  return {
    outputs: {
      totalMonths: cleared ? months : -1,
      totalInterestPaid: cleared ? Math.round(interestPaid) : -1,
      totalPaid: cleared ? Math.round(paid) : -1,
      firstPayment: Math.round(firstPayment),
    },
    yearlyData: cleared ? yearlyData : [],
    pieData: cleared ? [{ name: "Card balance", value: cardBalance }, { name: "Interest and GST", value: Math.round(interestPaid) }] : [],
    insights: cleared
      ? [
          `Clearing ${formatINR(cardBalance)} takes ${months} months and costs ${formatINR(interestPaid)} in interest and GST.`,
          "This assumes no new spending on the card and no late fees.",
        ]
      : [`The payment is too low to clear the card. The first month’s interest and GST alone come to ${formatINR(firstInterest)}.`],
  };
};
