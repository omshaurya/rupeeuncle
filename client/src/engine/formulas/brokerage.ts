import type { FormulaFn } from "../../types/calculator";
import { formatINR } from "../../utils/formatters";
import { firstWhere } from "./loanMath";

/**
 * Brokerage & Trading Charges Calculator — Equity Delivery and Intraday.
 *
 * DELIVERY:
 *   STT          = 0.1% × (Buy Value + Sell Value), both legs
 *   Stamp Duty   = 0.015% × Buy Value (buy side only)
 *   DP Charges   = flat fee per scrip on sell side (CDSL/NSDL, delivery only)
 * INTRADAY:
 *   STT          = 0.025% × Sell Value only
 *   Stamp Duty   = 0.003% × Buy Value
 *   No DP charges (no delivery into demat account)
 * BOTH:
 *   Transaction  = 0.00307% × Turnover (NSE rate)
 *   SEBI Charges = 0.0001% × Turnover (₹10 per crore)
 *   GST          = 18% × (Brokerage + Transaction + SEBI Charges), NOT charged on STT/stamp duty
 * BROKERAGE:
 *   Discount broker    = nothing on delivery; 0.03% or ₹20 per order, whichever is lower, on intraday
 *   Traditional broker = 0.3% on both sides
 */
export const brokerageFormula: FormulaFn = (inputs) => {
  const buyPrice = inputs.buyPrice ?? 0;
  const sellPrice = inputs.sellPrice ?? 0;
  const quantity = inputs.quantity ?? 0;
  const brokerageType = inputs.brokerageType ?? 0; // 0 = discount broker, 1 = traditional 0.3%
  const tradeType = inputs.tradeType ?? 0; // 0 = delivery, 1 = intraday
  const dpChargePerScrip = inputs.dpChargePerScrip ?? 15.34;

  const buyValue = buyPrice * quantity;
  const isIntraday = tradeType === 1;
  const dpCharges = isIntraday ? 0 : dpChargePerScrip; // no delivery into demat for intraday
  const orderBrokerage = (value: number) =>
    brokerageType === 1 ? value * 0.003 : isIntraday ? Math.min(20, value * 0.0003) : 0;

  const chargesAt = (price: number) => {
    const sellValue = price * quantity;
    const turnover = buyValue + sellValue;
    const brokerage = orderBrokerage(buyValue) + orderBrokerage(sellValue);
    const stt = isIntraday ? sellValue * 0.00025 : turnover * 0.001;
    const transactionCharges = turnover * 0.0000307;
    const sebiCharges = turnover * 0.000001;
    const stampDuty = isIntraday ? buyValue * 0.00003 : buyValue * 0.00015;
    const gst = (brokerage + transactionCharges + sebiCharges) * 0.18;
    const total = brokerage + stt + transactionCharges + sebiCharges + stampDuty + gst + dpCharges;
    return { sellValue, turnover, brokerage, stt, transactionCharges, sebiCharges, stampDuty, gst, total };
  };
  const { sellValue, turnover, brokerage, stt, transactionCharges, sebiCharges, stampDuty, gst, total: totalCharges } = chargesAt(sellPrice);
  const grossPnl = sellValue - buyValue;
  const netPnl = grossPnl - totalCharges;

  // Charges depend on the sell price too, so search for the price that leaves exactly zero.
  const breakEvenSellPrice = quantity > 0
    ? firstWhere(buyPrice, buyPrice * 1.1 + 100, price => price * quantity - buyValue >= chargesAt(price).total)
    : 0;

  const pieData = [
    { name: "Brokerage", value: Math.round(brokerage) },
    { name: "STT", value: Math.round(stt) },
    { name: "Transaction + SEBI", value: Math.round(transactionCharges + sebiCharges) },
    { name: "GST", value: Math.round(gst) },
    { name: "Stamp Duty + DP", value: Math.round(stampDuty + dpCharges) },
  ].filter((d) => d.value > 0);

  const insights: string[] = [
    `Total charges for this ${isIntraday ? "intraday" : "delivery"} trade: ₹${totalCharges.toFixed(2)} (${((totalCharges / turnover) * 100).toFixed(3)}% of turnover).`,
    `Gross P&L: ${formatINR(grossPnl, { decimals: 2 })} | Net P&L after all charges: ${formatINR(netPnl, { decimals: 2 })}.`,
    `You need to sell at ₹${breakEvenSellPrice.toFixed(2)} per share just to cover your costs (breakeven price).`,
    "STT, SEBI charges, and stamp duty are government-mandated and cannot be reduced regardless of broker. Brokerage is the only negotiable/avoidable component.",
  ];

  return {
    outputs: {
      totalCharges: Math.round(totalCharges * 100) / 100,
      netPnl: Math.round(netPnl * 100) / 100,
      breakEvenSellPrice: Math.round(breakEvenSellPrice * 100) / 100,
    },
    yearlyData: [],
    pieData,
    insights,
  };
};
