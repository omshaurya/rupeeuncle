import type { FormulaFn, YearlyRow } from "../../types/calculator";

/**
 * EPF (Employee Provident Fund) Calculator.
 *
 * Both employee and employer contribute monthly based on Basic Salary + DA:
 *   - Employee contribution: 12% of (Basic + DA) → goes fully to EPF
 *   - Employer contribution: 12% of (Basic + DA), split in two:
 *       EPS (pension, not part of this corpus): 8.33% of wages up to the wage ceiling
 *       EPF: the rest
 * The wage ceiling is ₹25,000 a month from 17 September 2026 (S.O. 5109(E)); it was ₹15,000.
 * Up to the ceiling the employer's EPF share is 3.67%. Above it the share is larger,
 * because the pension part stops growing.
 *
 * Interest is worked out every month on the opening balance but added once a year, so it
 * does not compound monthly.
 *
 * Also assumes annual salary increments, since EPF accumulates over a full career.
 */
const EPS_WAGE_CEILING = 25000;

export const epfFormula: FormulaFn = (inputs) => {
  const currentBasicSalaryMonthly = inputs.currentBasicSalaryMonthly ?? 0;
  const annualSalaryIncrementPercent = inputs.annualSalaryIncrementPercent ?? 0;
  const currentAge = inputs.currentAge ?? 25;
  const retirementAge = inputs.retirementAge ?? 60;
  const epfInterestRate = inputs.epfInterestRate ?? 8.25;
  const existingEpfBalance = inputs.existingEpfBalance ?? 0;

  const employeeContributionRate = 0.12;
  const employerContributionRate = 0.12;
  const pensionRate = 0.0833;

  const monthlyInterestRate = epfInterestRate / 12 / 100;
  const totalYears = Math.max(0, retirementAge - currentAge);
  const totalMonths = Math.round(totalYears * 12);

  let balance = existingEpfBalance;
  let interestDue = 0;
  let totalEmployeeContribution = 0;
  let totalEmployerContribution = 0;
  let currentBasicSalary = currentBasicSalaryMonthly;

  const yearlyData: YearlyRow[] = [];

  for (let month = 1; month <= totalMonths; month++) {
    // Apply annual increment at the start of each new year (every 12 months)
    if (month > 1 && (month - 1) % 12 === 0) {
      currentBasicSalary *= 1 + annualSalaryIncrementPercent / 100;
    }

    const employeeContribution = currentBasicSalary * employeeContributionRate;
    const employerContribution =
      currentBasicSalary * employerContributionRate - Math.min(currentBasicSalary, EPS_WAGE_CEILING) * pensionRate;
    const monthlyContribution = employeeContribution + employerContribution;

    // A contribution starts earning in the month after it is paid.
    interestDue += balance * monthlyInterestRate;
    balance += monthlyContribution;
    if (month % 12 === 0) {
      balance += interestDue;
      interestDue = 0;
    }

    totalEmployeeContribution += employeeContribution;
    totalEmployerContribution += employerContribution;

    if (month % 12 === 0 || month === totalMonths) {
      const year = Math.ceil(month / 12);
      const totalContribution = totalEmployeeContribution + totalEmployerContribution;
      yearlyData.push({
        year,
        invested: Math.round(totalContribution),
        returns: Math.round(balance - totalContribution - existingEpfBalance),
        balance: Math.round(balance),
      });
    }
  }

  const maturityAmount = Math.round(balance);
  const totalContribution = Math.round(totalEmployeeContribution + totalEmployerContribution);
  const totalInterestEarned = maturityAmount - totalContribution - Math.round(existingEpfBalance);

  const pieData = [
    { name: "Employee Contribution", value: Math.round(totalEmployeeContribution) },
    { name: "Employer Contribution", value: Math.round(totalEmployerContribution) },
    { name: "Interest Earned", value: Math.max(0, totalInterestEarned) },
    { name: "Existing Balance", value: Math.round(existingEpfBalance) },
  ];

  const insights: string[] = [
    `At retirement (age ${retirementAge}), your EPF corpus is estimated at ₹${maturityAmount.toLocaleString("en-IN")}.`,
    "Your employer also pays 12%. Of that, 8.33% of your pay up to ₹25,000 a month (₹2,083 at most) goes to the pension scheme (EPS), which is not included here. The rest goes into your EPF.",
    "If you are not a member of EPS, the employer’s full 12% goes into EPF and your balance will be higher than this.",
    "EPF enjoys EEE tax status: contributions (up to ₹1.5 lakh under Section 80C), interest, and withdrawal after 5 years of continuous service are all tax-free.",
  ];

  return {
    outputs: {
      maturityAmount,
      totalContribution,
      totalInterestEarned: Math.max(0, totalInterestEarned),
    },
    yearlyData,
    pieData,
    insights,
  };
};
