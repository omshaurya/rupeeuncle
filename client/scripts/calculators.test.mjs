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

test("HRA uses 50% in the eight cities and 40% elsewhere", () => {
  // Salary 6,00,000. Rent is high enough for the city limit to decide.
  const high = { hraReceivedAnnual: 400000, rentPaidAnnual: 600000 };
  expectOutputs("hra-exemption-calculator", { ...high, isMetroCity: 1 }, { exemptHra: 300000 });
  expectOutputs("hra-exemption-calculator", { ...high, isMetroCity: 0 }, { exemptHra: 240000 });
  const text = JSON.stringify(configs["hra-exemption-calculator"].inputs.find(input => input.key === "isMetroCity"));
  for (const city of ["Delhi", "Mumbai", "Kolkata", "Chennai", "Bengaluru", "Hyderabad", "Pune", "Ahmedabad"]) assert.ok(text.includes(city), city);
});

test("Rent vs Buy names whichever side is ahead", () => {
  const def = configs["rent-vs-buy-calculator"].outputs[0];
  assert.deepEqual(readOutput(def, -500), { label: "Renting is ahead by", value: 500 });
  assert.deepEqual(readOutput(def, 500), { label: "Buying is ahead by", value: 500 });
});
