import type { FormulaFn } from "../../types/calculator";
import { formatINR } from "../../utils/formatters";

/**
 * HRA (House Rent Allowance) exemption, old tax regime only.
 * Rule 279 of the Income-tax Rules, 2026 (earlier Section 10(13A) with Rule 2A).
 *
 * The exempt amount is the lowest of:
 *   1. HRA received
 *   2. 50% of salary in the cities below, 40% anywhere else
 *   3. Rent paid − 10% of salary
 * where salary = basic + dearness allowance that counts towards retirement benefits.
 *
 * cityGroup (input key isMetroCity, kept so that old shared links still work):
 *   1 = Delhi, Mumbai, Kolkata, Chennai: 50% in every year
 *   2 = Bengaluru, Hyderabad, Pune, Ahmedabad: 50% from FY 2026-27, 40% before
 *   0 = anywhere else: 40%
 */
export const hraFormula: FormulaFn = (inputs) => {
  const { basicSalaryAnnual = 0, dearnessAllowanceAnnual = 0, hraReceivedAnnual = 0, rentPaidAnnual = 0, isMetroCity: cityGroup = 1, taxYear = 2026 } = inputs;

  const salary = basicSalaryAnnual + dearnessAllowanceAnnual;
  const cityPercent = cityGroup === 1 || (cityGroup === 2 && taxYear >= 2026) ? 50 : 40;

  const salaryLimit = Math.round((salary * cityPercent) / 100);
  const rentLimit = Math.max(0, Math.round(rentPaidAnnual - salary * 0.1));
  const received = Math.round(hraReceivedAnnual);
  const exemptHra = Math.min(received, salaryLimit, rentLimit);
  const taxableHra = received - exemptHra;

  const reason =
    received === 0 ? "Enter the HRA shown on your payslip to see how much of it is exempt."
    : rentLimit === 0 ? "Your rent is not more than 10% of your salary, so none of your HRA is exempt."
    : exemptHra === received ? "All of your HRA is exempt, because it is the lowest of the three limits."
    : exemptHra === rentLimit ? `Your exemption is ${formatINR(exemptHra)} a year. The lowest limit is rent minus 10% of salary, so a higher rent would raise it.`
    : `Your exemption is ${formatINR(exemptHra)} a year. The lowest limit is ${cityPercent}% of salary, so a higher rent would not raise it.`;

  return {
    outputs: { exemptHra, taxableHra, actualHraReceived: received, salaryLimit, rentLimit },
    yearlyData: [],
    pieData: [
      { name: "Exempt HRA", value: exemptHra },
      { name: "Taxable HRA", value: taxableHra },
    ],
    insights: [
      reason,
      `The city limit used is ${cityPercent}% of your salary of ${formatINR(salary)}.${salaryLimit > exemptHra ? " It is not the lowest limit here, so it does not decide the result." : ""}`,
      "You can claim this only in the old tax regime. In the new regime all of your HRA is taxable.",
    ],
  };
};
