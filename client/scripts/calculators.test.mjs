import assert from "node:assert/strict";
import { after, test } from "node:test";
import { createServer } from "vite";

const vite = await createServer({
  configFile: false,
  server: { middlewareMode: true, ws: false, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});
after(() => vite.close());
const { sampleCalculatorConfigs: configs } = await vite.ssrLoadModule("/src/data/calculatorConfigs/sampleConfigs.ts");
const { getFormula } = await vite.ssrLoadModule("/src/engine/formulaRegistry.ts");
const { inputHash, readInputs } = await vite.ssrLoadModule("/src/utils/calculatorLinks.ts");
const { formatResult, readOutput } = await vite.ssrLoadModule("/src/utils/formatters.ts");

test("Every calculator has finite default results and shareable inputs", () => {
  assert.equal(Object.keys(configs).length, 70);
  for (const config of Object.values(configs)) {
    const inputs = readInputs(config.inputs, "", "");
    assert.deepEqual(readInputs(config.inputs, "", inputHash(inputs)), inputs);
    const result = getFormula(config.formulaKey)(inputs);
    for (const { key } of config.outputs) {
      assert.ok(Number.isFinite(result.outputs[key]), config.slug + " / " + key);
    }
  }
});

test("Shared SIP inputs restore valid values and discard unknown or unsafe fields", () => {
  const defs = configs["sip-calculator"].inputs;
  const restored = readInputs(defs, "?monthlyInvestment=25000&annualReturnRate=Infinity&investmentPeriodYears=9999999&extra=1", "");
  assert.deepEqual(restored, { monthlyInvestment: 25000, annualReturnRate: 12, investmentPeriodYears: 10 });
  assert.equal(getFormula("sip")(restored).outputs.totalInvestedAmount, 3000000);
  assert.equal(readInputs(configs["debt-payoff-calculator"].inputs, "?method=37", "").method, 0);
});

test("All three repayment examples in the home loan guide match the calculator", () => {
  for (const [loanTenureYears, emi, totalInterest] of [[10, 37196, 1463485], [15, 29542, 2317594], [20, 26035, 3248327]]) {
    const result = getFormula("emi")({ loanAmount: 3000000, annualInterestRate: 8.5, loanTenureYears });
    assert.equal(result.outputs.emi, emi);
    assert.equal(result.outputs.totalInterest, totalInterest);
    assert.equal(result.yearlyData.at(-1).balance, 0);
  }
});

test("Debt repayment rolls unused minimums over and flags unpaid balances", () => {
  const payoff = getFormula("debtPayoff");
  const debts = { debt1Balance: 50, debt1MinPayment: 100, debt2Balance: 350, debt2MinPayment: 100 };
  assert.equal(payoff(debts).outputs.totalMonths, 2);
  assert.equal(payoff({ debt1Balance: 1000, debt1Rate: 12 }).outputs.totalMonths, -1);
  assert.equal(formatResult("totalMonths", 3, "months"), "3 months");
  assert.equal(formatResult("monthsUntilDepleted", -1, "months"), "Lasts the full period");
  assert.equal(getFormula("emergencyFund")({ monthlyEssentialExpenses: 50000, monthlyContribution: 1 }).outputs.monthsToTarget, -1);
});

test("Tax schedules handle the advance-tax threshold and reconcile rounding", () => {
  const tax = getFormula("advanceTax");
  assert.equal(tax({ estimatedAnnualTaxLiability: 9999 }).outputs.firstInstallment, 0);
  assert.equal(tax({ estimatedAnnualTaxLiability: 10000 }).outputs.firstInstallment, 1500);
  const tds = getFormula("tdsOnSalary")({ annualGrossSalary: 1500000, remainingMonthsInYear: 7 });
  assert.equal(tds.yearlyData.at(-1).balance, tds.outputs.totalAnnualTax);
});

test("Marginal relief limits tax just above the rebate threshold", () => {
  const tax = salary => getFormula("incomeTaxNew")({ grossAnnualIncome: salary }).outputs.totalTaxPayable;
  assert.equal(tax(1275000), 0);
  assert.equal(tax(1285000), 10400); // ₹10,000 over the limit, plus 4% cess
  assert.equal(tax(1375000), 78000); // relief has ended: ₹75,000 slab tax plus cess
  assert.equal(getFormula("tdsOnSalary")({ annualGrossSalary: 1285000, remainingMonthsInYear: 12 }).outputs.totalAnnualTax, 10400);
});

// Each expected figure was worked out by hand from the scheme rules or the textbook formula.
const run = (slug, changes = {}) => {
  const config = configs[slug];
  return getFormula(config.formulaKey)({ ...readInputs(config.inputs, "", ""), ...changes });
};
const expectOutputs = (slug, changes, expected) => {
  const { outputs } = run(slug, changes);
  for (const [key, value] of Object.entries(expected)) assert.equal(outputs[key], value, `${slug} / ${key}`);
};

test("Post office schemes match their published payouts", () => {
  expectOutputs("nsc-calculator", { principal: 1000 }, { maturityAmount: 1449 });
  expectOutputs("nsc-calculator", {}, { maturityAmount: 144903 });
  expectOutputs("kvp-calculator", {}, { maturityAmount: 200000, impliedRate: 7.5 });
  expectOutputs("scss-calculator", { deposit: 3000000 }, { quarterlyIncome: 61500 });
  expectOutputs("scss-calculator", {}, { quarterlyIncome: 30750, totalInterest: 615000 });
  expectOutputs("post-office-mis-calculator", {}, { monthlyIncome: 5550 });
  expectOutputs("post-office-mis-calculator", { amount: 1500000, accountType: 2 }, { monthlyIncome: 9250 });
  expectOutputs("post-office-mis-calculator", { amount: 1500000 }, { depositReturned: 900000 });
});

test("Interest, inflation and share averages match worked examples", () => {
  expectOutputs("simple-interest-calculator", {}, { totalInterest: 30000, monthlyInterest: 833, totalAmount: 130000 });
  expectOutputs("compound-interest-calculator", {}, { totalAmount: 220804, extraOverSimple: 40804, effectiveRate: 8.24 });
  expectOutputs("inflation-calculator", {}, { futureCost: 119828, buyingPower: 20863 });
  expectOutputs("stock-average-calculator", {}, { averagePrice: 450, totalInvested: 90000, profit: 2000, profitPercent: 2.22 });
  expectOutputs("stock-average-calculator", { shares1: 0, shares2: 0 }, { averagePrice: 0, profit: 0 });
});

test("Loan comparisons agree with the EMI calculator", () => {
  const flat = run("flat-vs-reducing-rate-calculator").outputs;
  assert.equal(flat.emi, 13750);
  assert.equal(flat.totalInterest, 160000);
  const same = getFormula("emi")({ loanAmount: 500000, annualInterestRate: flat.effectiveRate, loanTenureYears: 4 }).outputs;
  assert.ok(Math.abs(same.emi - 13750) <= 1);

  const move = run("home-loan-balance-transfer-calculator").outputs;
  const emi = rate => getFormula("emi")({ loanAmount: 4000000, annualInterestRate: rate, loanTenureYears: 15 }).outputs.emi;
  assert.equal(move.currentEmi, emi(9.2));
  assert.equal(move.newEmi, emi(8.4));
  expectOutputs("home-loan-balance-transfer-calculator", { newRate: 9.5 }, { breakEvenMonths: -1 });
});

test("Credit card balances clear, or say that they never will", () => {
  // Month by month: 50000 -> 47065 -> 44008.78 -> ... -> 0
  let balance = 50000, months = 0, paid = 0;
  while (balance > 0) { const due = balance * 1.0413; const pay = Math.min(5000, due); balance = due - pay; paid += pay; months++; }
  expectOutputs("credit-card-payoff-calculator", {}, { totalMonths: months, totalPaid: Math.round(paid), totalInterestPaid: Math.round(paid - 50000) });
  expectOutputs("credit-card-payoff-calculator", { monthlyPayment: 2000 }, { totalMonths: -1, totalPaid: -1 });
  assert.ok(run("credit-card-payoff-calculator", { paymentMode: 1 }).outputs.totalMonths > 100);
});

test("Retirement savings last exactly to the planned age", () => {
  const { outputs, yearlyData } = run("retirement-calculator");
  assert.equal(outputs.monthlyExpensesAtRetirement, 287175);
  assert.ok(Math.abs(yearlyData.at(-1).balance - outputs.corpusNeeded) <= 1);
  let left = outputs.corpusNeeded, expenses = 600000 * 1.06 ** 30;
  for (let year = 0; year < 25; year++) { left = (left - expenses) * 1.07; expenses *= 1.06; }
  assert.ok(Math.abs(left) < 10);
});

test("Rent and buy give the same wealth when their costs and returns are the same", () => {
  const equal = { downPaymentPercent: 90, purchaseCostPercent: 0, loanRate: 5, homeGrowth: 0, upkeepPercent: 0, investmentReturn: 0, rentIncrease: 0, monthlyRent: 0, years: 20 };
  const { outputs } = run("rent-vs-buy-calculator", equal);
  // Nothing grows: the renter keeps 90% of the price plus every EMI, the buyer owns the home.
  const emi = getFormula("emi")({ loanAmount: 750000, annualInterestRate: 5, loanTenureYears: 20 }).outputs;
  assert.equal(outputs.buyerWealth, 7500000);
  assert.ok(Math.abs(outputs.renterWealth - (6750000 + emi.totalPayment)) <= 1);
  expectOutputs("rent-vs-buy-calculator", {}, { emi: 52069, upfrontCash: 2025000 });
});

test("Old and new regime tax match hand calculations", () => {
  const slug = "old-vs-new-tax-regime-calculator";
  expectOutputs(slug, {}, { newRegimeTax: 150800, oldRegimeTax: 296400, cheaperRegime: 1 });
  expectOutputs(slug, { grossSalary: 1275000 }, { newRegimeTax: 0 });
  // 10,50,000 - 50,000 = 10,00,000: under 60 pays 1,12,500; 60 to 79 pays 1,10,000; 80+ pays 1,00,000 (plus cess)
  const none = { grossSalary: 1050000, section80C: 0, section80D: 0 };
  for (const [ageGroup, tax] of [[0, 117000], [1, 114400], [2, 104000]]) expectOutputs(slug, { ...none, ageGroup }, { oldRegimeTax: tax });
  const { deductionsNeeded, newRegimeTax } = run(slug).outputs;
  expectOutputs(slug, { section80C: 0, section80D: 0, otherDeductions: deductionsNeeded }, { oldRegimeTax: newRegimeTax });
});

test("Every calculator gives sensible numbers at its lowest and highest settings", () => {
  for (const config of Object.values(configs)) {
    for (const end of ["min", "max"]) {
      const inputs = Object.fromEntries(config.inputs.map(def => [def.key,
        def.type === "select" ? def.options.at(end === "min" ? 0 : -1).value : def[end] ?? def.defaultValue]));
      const result = getFormula(config.formulaKey)(inputs);
      const numbers = [...Object.values(result.outputs), ...result.yearlyData.flatMap(row => [row.invested, row.returns, row.balance]), ...result.pieData.map(part => part.value)];
      assert.ok(numbers.every(Number.isFinite), `${config.slug} at ${end}`);
    }
  }
});

test("The list of guides matches the guides themselves", async () => {
  const { posts, loadNote } = await vite.ssrLoadModule("/src/data/blogPosts/posts.ts");
  const guides = posts.filter(post => post.isNote);
  assert.ok(guides.length > 0);
  for (const { slug, title, excerpt, relatedCalculators } of guides) {
    const note = await loadNote(slug);
    assert.equal(note.title, title);
    assert.equal(note.definition, excerpt);
    assert.deepEqual(relatedCalculators.map(calculator => calculator.slug), note.calculators);
    for (const block of note.sections.flatMap(section => section.body)) {
      if (block.table) assert.ok(block.table.every(row => row.length === block.table[0].length), `Uneven table in ${slug}`);
    }
  }
});

test("HRA uses the lowest of the three limits", () => {
  const slug = "hra-exemption-calculator";
  expectOutputs(slug, {}, { exemptHra: 156000, taxableHra: 84000, actualHraReceived: 240000, salaryLimit: 300000, rentLimit: 156000 });
  expectOutputs(slug, { rentPaidAnnual: 60000 }, { exemptHra: 0, taxableHra: 240000, rentLimit: 0 });
  expectOutputs(slug, { rentPaidAnnual: 600000 }, { exemptHra: 240000, taxableHra: 0 });
  // Dearness allowance counts as salary: 10% of 7,00,000 comes off the rent.
  expectOutputs(slug, { dearnessAllowanceAnnual: 100000 }, { exemptHra: 146000, salaryLimit: 350000 });
});

test("HRA uses 50% or 40% by city and financial year", () => {
  // Salary 6,00,000. Rent is high enough for the city limit to decide.
  const high = { hraReceivedAnnual: 400000, rentPaidAnnual: 600000 };
  for (const [isMetroCity, taxYear, exemptHra] of [[1, 2026, 300000], [1, 2025, 300000], [2, 2026, 300000], [2, 2025, 240000], [0, 2026, 240000], [0, 2025, 240000]]) {
    expectOutputs("hra-exemption-calculator", { ...high, isMetroCity, taxYear }, { exemptHra });
  }
  const cities = configs["hra-exemption-calculator"].inputs.find(input => input.key === "isMetroCity").options;
  for (const city of ["Delhi", "Mumbai", "Kolkata", "Chennai"]) assert.ok(cities.find(option => option.value === 1).label.includes(city), city);
  for (const city of ["Bengaluru", "Hyderabad", "Pune", "Ahmedabad"]) assert.ok(cities.find(option => option.value === 2).label.includes(city), city);
});

test("Gold and older debt funds are taxed at 12.5% without indexation after 24 months", () => {
  expectOutputs("gold-capital-gains-calculator", {}, { taxAmount: 87500 });
  expectOutputs("gold-capital-gains-calculator", { holdingPeriodMonths: 24, slabRate: 20 }, { taxAmount: 140000 });
  expectOutputs("debt-fund-capital-gains-calculator", { purchasedAfterApril2023: 0 }, { taxAmount: 50000 });
  expectOutputs("debt-fund-capital-gains-calculator", { purchasedAfterApril2023: 0, holdingPeriodMonths: 24 }, { taxAmount: 120000 });
  expectOutputs("debt-fund-capital-gains-calculator", {}, { taxAmount: 120000 });
  expectOutputs("real-estate-capital-gains-calculator", { holdingPeriodMonths: 12, slabRate: 20 }, { taxAmount: 1600000 });
});

test("EPF interest is added once a year and the pension share stops at the wage ceiling", () => {
  // ₹30,000 a month: 3,600 + (3,600 - 2,082.50) = 5,117.50. Each deposit earns from the next month.
  const oneYear = { currentAge: 59, retirementAge: 60 };
  expectOutputs("epf-calculator", oneYear, { totalContribution: 61410, totalInterestEarned: Math.round(5117.5 * 66 * 0.0825 / 12) });
  // At the ceiling or below it, the employer adds 3.67%.
  expectOutputs("epf-calculator", { ...oneYear, currentBasicSalaryMonthly: 20000 }, { totalContribution: Math.round(20000 * 0.1567 * 12) });
  // Money already in the account grows by exactly the yearly rate.
  const grown = run("epf-calculator", { ...oneYear, existingEpfBalance: 1000000 }).outputs.maturityAmount - run("epf-calculator", oneYear).outputs.maturityAmount;
  assert.ok(Math.abs(grown - 1082500) <= 1);
});

test("NPS taxes the part of the lump sum above 60%", () => {
  const { totalCorpus, lumpSumWithdrawal, taxableLumpSum } = run("nps-calculator", { annuityPercent: 20 }).outputs;
  assert.ok(Math.abs(lumpSumWithdrawal - totalCorpus * 0.8) <= 1);
  assert.ok(Math.abs(taxableLumpSum - totalCorpus * 0.2) <= 1);
  expectOutputs("nps-calculator", {}, { taxableLumpSum: 0 });
});

test("XIRR finds losses as well as gains", () => {
  const flows = (amount, days = 365) => ({ cf2Amount: 0, cf4Amount: amount, cf4DaysFromStart: days });
  for (const [amount, rate] of [[110000, 10], [50000, -50], [10000, -90], [300000, 200]]) expectOutputs("xirr-calculator", flows(amount), { xirrPercent: rate });
  expectOutputs("xirr-calculator", flows(400000, 730), { xirrPercent: 100 });
  assert.equal(formatResult("xirrPercent", run("xirr-calculator", flows(-5000)).outputs.xirrPercent, "%"), "Unavailable");
});

test("Surcharge applies above 50 lakh with marginal relief", () => {
  const tax = taxable => run("income-tax-calculator-new-regime", { grossAnnualIncome: taxable + 75000 }).outputs.totalTaxPayable;
  assert.equal(tax(5000000), 1123200); // 10,80,000 plus cess
  assert.equal(tax(5010000), 1133600); // only the extra 10,000, plus cess
  assert.equal(tax(8000000), Math.round(1980000 * 1.1 * 1.04));
  assert.equal(tax(30000000), Math.round(8580000 * 1.25 * 1.04));
  let last = tax(4850000);
  for (let income = 4900000; income < 25000000; income += 50000) {
    const now = tax(income);
    assert.ok(now >= last && now - last <= 50000 * 1.04 + 1, String(income));
    last = now;
  }
});

test("Schedules end on the headline result", () => {
  const savings = { goalPlanning: "existingSavings", fire: "existingCorpus" };
  for (const config of Object.values(configs).filter(({ formulaKey }) => savings[formulaKey])) {
    const { outputs, yearlyData } = run(config.slug, { [savings[config.formulaKey]]: 50000 });
    assert.ok(Math.abs(yearlyData.at(-1).balance - (outputs.inflatedTarget ?? outputs.fireNumber)) <= 1, config.slug);
  }
  assert.ok(run("emergency-fund-calculator").yearlyData.at(-1).balance >= 240000);
});

test("Charges, loans, gratuity and premiums follow their rules", () => {
  // At the breakeven price the trade makes nothing, whatever the broker or trade type.
  for (const tradeType of [0, 1]) for (const brokerageType of [0, 1]) for (const quantity of [1, 5000]) {
    const trade = { tradeType, brokerageType, quantity };
    const { breakEvenSellPrice } = run("brokerage-calculator", trade).outputs;
    assert.ok(Math.abs(run("brokerage-calculator", { ...trade, sellPrice: breakEvenSellPrice }).outputs.netPnl) <= 0.006 * quantity + 0.01);
  }
  // More gold never gives a smaller loan.
  let last = 0;
  for (let grams = 1; grams < 100; grams++) {
    const { eligibleLoanAmount } = run("gold-loan-calculator", { goldWeightGrams: grams }).outputs;
    assert.ok(eligibleLoanAmount >= last);
    last = eligibleLoanAmount;
  }
  expectOutputs("gratuity-calculator", { monthsInExtraYear: 8 }, { gratuityAmount: Math.round(50000 * 15 * 11 / 26) });
  expectOutputs("gratuity-calculator", { monthsInExtraYear: 8, isActCovered: 0 }, { gratuityAmount: 250000 });
  // The first premium is paid today, so one premium costs exactly itself.
  expectOutputs("premium-payment-comparison-calculator", { premiumPayingYears: 1 }, { presentValueOfRegularPremiums: 20000 });
  // Five years at ₹12,000 to ₹15,000 of interest: ₹10,000 is exempt in each year.
  const { totalInterestEarned, taxableInterest } = run("savings-interest-calculator", { averageBalance: 400000, tenureYears: 5 }).outputs;
  assert.equal(totalInterestEarned - taxableInterest, 50000);
  assert.equal(formatResult("breakEvenUnits", run("break-even-calculator", { variableCostPerUnit: 600 }).outputs.breakEvenUnits, "units"), "Never");
});

test("Charts never get a negative slice, and every calculator has one", async () => {
  const { chartsFor } = await vite.ssrLoadModule("/src/utils/charts.ts");
  for (const config of Object.values(configs)) {
    const result = run(config.slug);
    const charts = chartsFor(config, getFormula(config.formulaKey)(readInputs(config.inputs, "", "")));
    assert.ok(result.pieData.every(part => part.value >= 0), config.slug);
    assert.ok(charts.line.length + charts.bar.length + charts.pie.length > 0, config.slug);
  }
  assert.deepEqual(run("roi-calculator", { finalValue: 400000 }).pieData, [{ name: "Final Value", value: 400000 }, { name: "Loss", value: 100000 }]);
});

test("Rent vs Buy names whichever side is ahead", () => {
  const def = configs["rent-vs-buy-calculator"].outputs[0];
  assert.deepEqual(readOutput(def, -500), { label: "Renting is ahead by", value: 500 });
  assert.deepEqual(readOutput(def, 500), { label: "Buying is ahead by", value: 500 });
});
