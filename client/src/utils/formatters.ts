import type { CalculatorInputDef, CalculatorOutputDef, FormulaInputs } from "../types/calculator";

/**
 * Formats a number as Indian Rupees using the Indian numbering system
 * (lakh/crore grouping: 12,34,567 not 1,234,567).
 */
export function formatINR(value: number, options?: { decimals?: number }): string {
  const decimals = options?.decimals ?? 0;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: decimals,
    minimumFractionDigits: decimals,
  }).format(value);
}

/** Same as formatINR but without the ₹ symbol — useful for chart axis labels. */
export function formatNumberIN(value: number, decimals = 0): string {
  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: decimals,
    minimumFractionDigits: decimals,
  }).format(value);
}

/** Compact form for chart axes: ₹12.3L, ₹1.2Cr, etc. */
export function formatCompactINR(value: number): string {
  const abs = Math.abs(value);
  const symbol = value < 0 ? "-₹" : "₹";
  const trim = (n: number, digits: number) => String(Number(n.toFixed(digits)));
  if (abs >= 1_00_00_000) return `${symbol}${trim(abs / 1_00_00_000, 2)}Cr`;
  if (abs >= 1_00_000) return `${symbol}${trim(abs / 1_00_000, 2)}L`;
  if (abs >= 1_000) return `${symbol}${trim(abs / 1_000, 1)}K`;
  return `${symbol}${abs.toFixed(0)}`;
}

export function formatResult(key: string, value: number, unit?: string) {
  if (!Number.isFinite(value)) return "Unavailable";
  if (key === "totalMonths" && value === -1) return "Over 50 years";
  if (key === "breakEvenMonths" && value === -1) return "Never";
  if ((key === "breakEvenUnits" || key === "breakEvenRevenue") && value === -1) return "Never";
  if (key === "xirrPercent" && value < -100) return "Unavailable";
  if (key === "breakEvenYear") return value === -1 ? "Not in this period" : `Year ${Math.round(value)}`;
  if (key === "cheaperRegime") return ["Same tax", "New regime", "Old regime"][Math.round(value)] ?? "";
  if (["averagePrice", "breakEvenSellPrice", "totalCharges", "netPnl"].includes(key)) return formatINR(value, { decimals: 2 });
  if (key === "totalPaid" && value === -1) return "Unavailable";
  if (key === "totalInterestPaid" && value === -1) return "Unavailable";
  if (key === "monthsUntilDepleted" && value === -1) return "Lasts the full period";
  if (key === "monthsToTarget" && value === -1) return "Over 20 years";
  if (unit === "₹") return formatINR(value);
  return value.toLocaleString("en-IN") + (unit === "%" ? "%" : unit ? " " + unit : "");
}

/** The label and amount to show for a result. */
export function readOutput(def: CalculatorOutputDef, value: number) {
  return def.negativeLabel && value < 0 ? { label: def.negativeLabel, value: -value } : { label: def.label, value };
}

/** Whether an input applies, given the choices made in the other inputs. */
export function isInputVisible(def: CalculatorInputDef, inputs: FormulaInputs): boolean {
  return !def.showIf || def.showIf.equals.some(value => value === inputs[def.showIf!.key]);
}

/** An input as a person would read it: the chosen option's name, ₹ amounts, or a number with its unit. */
export function formatInput(def: CalculatorInputDef, value: number): string {
  const option = def.options?.find(item => item.value === value);
  if (option) return option.label;
  return def.type === "currency" ? formatINR(value) : formatResult(def.key, value, def.unit);
}

// The formula engine uses the same row keys for schedules with different meanings.
const loanHeaders = ["Year", "Principal paid", "Interest paid", "Outstanding"];
const headers: Record<string, string[]> = {
  emi: loanHeaders,
  prepayment: loanHeaders,
  swp: ["Year", "Initial corpus", "Withdrawn", "Balance"],
  incomeTaxNew: ["Slab", "Lower limit", "Slab tax", "Tax before rebate"],
  tdsOnSalary: ["Month", "", "Monthly TDS", "Total TDS"],
  advanceTax: ["Instalment", "Payment", "", "Total paid"],
  debtPayoff: ["Year", "Debt reduction", "Interest accrued", "Balance"],
  premiumPaymentComparison: ["Year", "Premiums paid", "", "Present value"],
  expenseRatioImpact: ["Year", "Invested", "Cost impact", "Net balance"],
  mutualFundComparison: ["Year", "Invested", "A minus B", "Fund A value"],
  inflation: ["Year", "Cost today", "Added by inflation", "Future cost"],
  scss: ["Year", "Deposit", "Interest paid out", "Total received"],
  postOfficeMis: ["Year", "Deposit", "Interest paid out", "Total received"],
  nsc: ["Year", "Deposit", "Interest", "Value"],
  kvp: ["Year", "Deposit", "Interest", "Value"],
  simpleInterest: ["Year", "Principal", "Interest", "Total"],
  compoundInterest: ["Year", "Principal", "Interest", "Total"],
  flatVsReducing: loanHeaders,
  creditCardPayoff: ["Year", "Total paid", "Interest and GST", "Balance"],
  balanceTransfer: ["Year", "Paid if you stay", "Paid if you move", "Saved so far"],
  rentVsBuy: ["Year", "Renter’s investments", "Buying minus renting", "Buyer’s wealth"],
  presentValue: ["Years", "", "Discount", "Present value"],
};

export function scheduleHeaders(formula: string) {
  return headers[formula] ?? ["Year", "Invested", "Returns", "Balance"];
}

/** Rounded amount in words people say: ₹50.5 lakh, ₹1.2 crore. */
export function formatWords(value: number): string {
  const short = (n: number) => n.toLocaleString("en-IN", { maximumFractionDigits: n < 100 ? 1 : 0 });
  if (value >= 9_995_000) return `₹${short(value / 1_00_00_000)} crore`;
  if (value >= 1_00_000) return `₹${short(value / 1_00_000)} lakh`;
  return formatINR(value);
}
