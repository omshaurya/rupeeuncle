/**
 * Plain-language formula explanations and worked examples for every calculator, keyed by
 * slug. This is the single source these are pulled from for both the calculator detail
 * page's "Formula Explanation" / "Example Calculation" sections AND the PDF report —
 * so the two surfaces never say different things about the same formula.
 *
 * Text here is drawn directly from each formula file's own verified doc comment
 * (engine/formulas/*.ts) rather than rewritten from memory, to stay consistent with the
 * math that's actually implemented and already checked against published references.
 */
export interface FormulaText {
  explanation: string;
  example: string;
}

export const FORMULA_TEXT: Record<string, FormulaText> = {
  "sip-calculator": {
    explanation:
      "Future Value = P × [((1 + i)^n − 1) / i] × (1 + i), where P is your monthly investment, i is the monthly rate of return (annual rate ÷ 12), and n is the total number of months. This is the standard SIP annuity-due formula — each month's contribution starts compounding immediately.",
    example:
      "Investing ₹10,000/month at an assumed 12% annual return for 10 years (120 months) grows to approximately ₹23,23,391 — of which ₹12,00,000 is your own contribution and ₹11,23,391 is investment growth.",
  },
  "emi-calculator": {
    explanation:
      "EMI = P × r × (1 + r)^n / [(1 + r)^n − 1], where P is the loan principal, r is the monthly interest rate (annual rate ÷ 12 ÷ 100), and n is the tenure in months. This standard amortization formula keeps your EMI constant while the interest/principal split shifts over time.",
    example:
      "A ₹10,00,000 loan at 8.5% annual interest over 20 years (240 months) gives an EMI of approximately ₹8,678/month, with total interest of about ₹10,82,776 over the loan's life.",
  },
  "fd-calculator": {
    explanation:
      "Maturity Amount = P × (1 + r/n)^(n×t), where P is the principal, r is the annual interest rate, n is the compounding frequency per year (4 for the standard quarterly compounding most Indian banks use), and t is the tenure in years.",
    example:
      "₹1,00,000 deposited at 7% annual interest, compounded quarterly, for 5 years grows to approximately ₹1,41,478 at maturity.",
  },
  "income-tax-calculator-new-regime": {
    explanation:
      "Tax is computed using FY 2026-27 New Regime slab rates (0% up to ₹4L, then 5/10/15/20/25% across intermediate bands, rising to 30% above ₹24L) applied to income after the ₹75,000 standard deduction. A full rebate under Section 87A brings tax to zero for taxable income up to ₹12L. A surcharge of 10%, 15% or 25% applies above ₹50L, ₹1Cr and ₹2Cr. A 4% health & education cess is added at the end.",
    example:
      "A gross salary of ₹15,00,000 results in taxable income of ₹14,25,000 after the standard deduction, giving a total tax liability (including cess) of approximately ₹97,500.",
  },
  "ppf-calculator": {
    explanation:
      "PPF compounds annually at the government-notified rate (7.1% in this example), with deposits made at the start of each year per the annuity-due convention. This is an approximation of real PPF, where interest actually accrues monthly on the lowest balance between the 5th and end of each month — disclosed directly since exact month-by-month tracking would require knowing your specific deposit dates.",
    example:
      "Depositing ₹1,50,000 at the start of each year for 15 years at 7.1% grows to approximately ₹40,68,209 at maturity, of which ₹22,50,000 is your own contribution.",
  },
  "rd-calculator": {
    explanation:
      "Each month's deposit compounds at the bank's quarterly-compounded rate for the remaining time until maturity — RD interest is calculated as if every monthly installment were its own mini fixed deposit, summed together. Matched against three independent published reference calculations.",
    example:
      "Depositing ₹5,000/month for 12 months at 7% annual interest (compounded quarterly) matures to approximately ₹62,311, of which ₹60,000 is your own contribution.",
  },
  "hra-exemption-calculator": {
    explanation:
      "The exempt HRA is the lowest of three limits. Limit 1: the HRA you received. Limit 2: 50% of salary in Delhi, Mumbai, Kolkata and Chennai, and from FY 2026-27 also in Bengaluru, Hyderabad, Pune and Ahmedabad; 40% of salary anywhere else. Limit 3: rent paid minus 10% of salary. Salary here means basic pay plus dearness allowance that counts towards retirement benefits. The rest of your HRA is taxable.",
    example:
      "Basic salary ₹6,00,000, HRA ₹3,00,000 and rent ₹2,40,000 a year, living in Delhi. Limit 1 is ₹3,00,000. Limit 2 is 50% of ₹6,00,000, or ₹3,00,000. Limit 3 is ₹2,40,000 − ₹60,000, or ₹1,80,000. The lowest is ₹1,80,000, so that much is exempt and ₹1,20,000 is taxable.",
  },
  "lumpsum-calculator": {
    explanation:
      "Future Value = P × (1 + r)^t, where P is your one-time investment, r is the annual rate of return, and t is the number of years. This is the simplest compound-growth formula — your entire amount starts compounding from day one with no further contributions.",
    example:
      "₹1,00,000 invested as a lumpsum at 12% annual return for 10 years grows to approximately ₹3,10,585 — roughly 3.1 times your original investment.",
  },
  "cagr-calculator": {
    explanation:
      "CAGR = (Final Value / Initial Value)^(1/years) − 1. Unlike most calculators on this site, this solves for the RATE given a known start and end value, rather than solving for a future value given an assumed rate — it's the reverse direction.",
    example:
      "An investment that grew from ₹10,000 to ₹15,000 over 3 years has a CAGR of approximately 14.47% — verified to match exactly across four independent reference sources.",
  },
  "step-up-sip-calculator": {
    explanation:
      "A SIP where the monthly contribution increases periodically — either by a percentage (e.g. 10% more every year) or a fixed rupee amount (e.g. ₹1,000 more every year). There's no closed-form formula for this, so it's simulated month-by-month: each month compounds the existing balance plus that month's contribution, with the contribution itself stepping up every 12 months.",
    example:
      "Starting at ₹10,000/month, increasing by 10% every year, at 12% annual return for 15 years grows to approximately ₹86,83,849 — matched exactly against an independently published worked example.",
  },
  "xirr-calculator": {
    explanation:
      "XIRR solves for the annualized rate r such that the sum of all cash flows, each discounted by (1+r) raised to the power of (days since the first cash flow ÷ 365), equals zero. There is no direct formula, so the calculator searches for the rate that brings the sum to zero.",
    example:
      "An investment of ₹1,00,000 today that grows to ₹1,10,000 after exactly 1 year has an XIRR of exactly 10% — confirmed by checking that this rate drives the underlying equation to zero.",
  },
  "home-loan-calculator": {
    explanation:
      "Uses the same EMI formula as every loan calculator on this site: EMI = P × r × (1 + r)^n / [(1 + r)^n − 1]. Home loans typically offer the lowest rates among unsecured/secured retail loans since the property itself serves as collateral.",
    example:
      "A ₹50,00,000 home loan at 8.5% annual interest over 20 years gives an EMI of approximately ₹43,391/month, with total interest of about ₹54,13,879 over the full tenure.",
  },
  "car-loan-calculator": {
    explanation:
      "Uses the standard EMI formula: EMI = P × r × (1 + r)^n / [(1 + r)^n − 1]. Car loans typically carry shorter maximum tenures (5-8 years) and slightly higher rates than home loans, since vehicles depreciate faster than property.",
    example:
      "A ₹7,00,000 car loan at 9% annual interest over 5 years gives an EMI of approximately ₹14,531/month, with total interest of about ₹1,71,851 over the loan term.",
  },
  "personal-loan-calculator": {
    explanation:
      "Uses the standard EMI formula: EMI = P × r × (1 + r)^n / [(1 + r)^n − 1]. Personal loans are unsecured, so rates run higher than home or car loans to compensate the lender for the added risk of no collateral.",
    example:
      "A ₹3,00,000 personal loan at 12% annual interest over 3 years gives an EMI of approximately ₹9,964/month, with total interest of about ₹58,715 over the loan term.",
  },
  "education-loan-calculator": {
    explanation:
      "Uses the standard EMI formula, applied to the repayment period after your moratorium (study period plus grace period) ends. Most education loans don't require payments while you're studying, though interest typically still accrues during that time.",
    example:
      "A ₹10,00,000 education loan at 10.5% annual interest over a 10-year repayment period gives an EMI of approximately ₹13,493/month once repayment begins.",
  },
  "loan-eligibility-calculator": {
    explanation:
      "Step 1: Max Eligible EMI = (Net Monthly Income × FOIR%) − Existing EMIs, where FOIR (Fixed Obligation to Income Ratio) is the share of income banks allow toward all loan payments combined (typically 40-60%). Step 2: that eligible EMI is converted to a maximum loan amount using the inverse of the standard EMI formula.",
    example:
      "On a net monthly income of ₹75,000, existing EMIs of ₹10,000, and a 50% FOIR, your eligible EMI is ₹27,500/month — which translates to a maximum loan amount depending on the interest rate and tenure you select.",
  },
  "epf-calculator": {
    explanation:
      "You contribute 12% of basic salary + DA every month and your employer contributes the same. From the employer's 12%, 8.33% of pay up to ₹25,000 a month goes to the EPS pension scheme and the rest goes to your EPF. Interest is worked out every month on the opening balance and added to the account once a year.",
    example:
      "On ₹30,000 a month, you pay ₹3,600. Your employer also pays ₹3,600, of which ₹2,082.50 goes to EPS and ₹1,517.50 to EPF. So ₹5,117.50 is added to your EPF every month. With 5% yearly increments and 8.25% interest, that grows to about ₹1.81 crore from age 28 to 60.",
  },
  "nps-calculator": {
    explanation:
      "Uses the same SIP annuity-due formula for the accumulation phase. At retirement, private-sector members can take up to 80% of the corpus as a lump sum and government employees up to 60%. The rest buys an annuity, which pays a taxable monthly pension. A lump sum above 60% of the corpus is taxed at your slab rate.",
    example:
      "₹5,000/month invested from age 30 to 60 at an assumed 10% return builds a corpus of about ₹1,13,96,627. Taking 60% gives a tax-free lump sum of ₹68,37,976. The other 40% at a 6% annuity rate pays about ₹22,793 a month.",
  },
  "sukanya-samriddhi-yojana-calculator": {
    explanation:
      "Deposits compound annually (currently at 8.2%) for the first 15 years; after that, no further deposits are allowed but the balance continues compounding until the account matures 21 years after opening.",
    example:
      "Depositing ₹1,00,000/year for 15 years at 8.2% interest, then letting the balance grow untouched for 6 more years, matures to approximately ₹47,88,079 — matched exactly against a published worked example.",
  },
  "savings-interest-calculator": {
    explanation:
      "Uses quarterly compounding on a constant average balance — a simplification of how banks actually calculate interest daily on your real closing balance each day. In the old tax regime, the first ₹10,000 of interest each year (₹50,000 for senior citizens) is tax-exempt under Section 80TTA/80TTB. The new regime has no such exemption.",
    example:
      "An average balance of ₹1,00,000 at 3.5% annual interest for 1 year earns approximately ₹3,546 in interest. In the old tax regime all of it falls within the ₹10,000 80TTA exemption.",
  },
  "gratuity-calculator": {
    explanation:
      "Gratuity = (Last Drawn Basic + DA) × 15 × Years of Service / 26 for employers covered under the Payment of Gratuity Act (divisor is 30 for uncovered employers). Under the Act, 6 or more extra months count as a full year; outside it, only completed years count. Up to ₹20 lakh of gratuity is tax-exempt under Section 10(10); government employees receive their full gratuity tax-free.",
    example:
      "A last drawn salary of ₹50,000/month after 10 years of service gives a gratuity of approximately ₹2,88,462 — fully tax-exempt since it falls well under the ₹20 lakh limit.",
  },
  "tds-calculator": {
    explanation:
      "TDS on salary isn't a separate tax — it's your estimated annual income tax (using the same New Regime slab logic as the Income Tax Calculator) divided across the remaining months of the financial year and deducted monthly by your employer under Section 192.",
    example:
      "An estimated annual gross salary of ₹15,00,000 gives an annual tax liability of approximately ₹97,500, which works out to roughly ₹8,125/month in TDS if deducted evenly across all 12 months.",
  },
  "gst-calculator": {
    explanation:
      "Add GST: GST Amount = Taxable Value × GST Rate. Remove GST (reverse calculation): Taxable Value = Gross Amount ÷ (1 + Rate). Reflects the GST 2.0 rate structure effective 22 September 2025 — primarily 0%, 5%, and 18%, with a 40% slab for luxury/sin goods.",
    example:
      "A taxable value of ₹10,000 at 18% GST gives a total payable amount of ₹11,800 — split as CGST ₹900 + SGST ₹900 for an intra-state sale.",
  },
  "capital-gains-calculator": {
    explanation:
      "For listed equity shares and equity mutual funds: gains from holdings over 12 months (LTCG) are taxed at 12.5% on amounts exceeding ₹1.25 lakh per financial year. Gains from holdings of 12 months or less (STCG) are taxed at a flat 20% with no exemption.",
    example:
      "Buying for ₹1,00,000 and selling for ₹3,00,000 after 18 months gives a gain of ₹2,00,000, of which ₹1,25,000 is tax-exempt and ₹75,000 is taxed at 12.5%, giving a tax of ₹9,375.",
  },
  "fire-calculator": {
    explanation:
      "FIRE Number = (Current Annual Expenses inflated to your target year) × Multiplier (25x is standard, based on a 4% safe withdrawal rate). The required monthly SIP is then solved using the inverse of the standard SIP future-value formula.",
    example:
      "Monthly expenses of ₹50,000 today, inflated at 6% for 15 years, become about ₹14.38 lakh a year. At 25x, the FIRE number is about ₹3.59 crore. Reaching it in 15 years at a 12% return takes about ₹71,245 a month.",
  },
  "emergency-fund-calculator": {
    explanation:
      "Target Amount = Monthly Essential Expenses × Coverage Months, where coverage months follows standard guidance (6 months for salaried employees, 9 for self-employed, 12 for freelancers). Months-to-build is then simulated using the same compounding logic already verified in the FD/RD calculators.",
    example:
      "Monthly essential expenses of ₹40,000 with a 6-month coverage target gives an emergency fund goal of ₹2,40,000.",
  },
  "net-worth-calculator": {
    explanation:
      "Net Worth = Total Assets − Total Liabilities. This is pure arithmetic — a snapshot of your overall financial position at a single point in time, with no compounding or projection involved.",
    example:
      "₹8,00,000 in total assets (cash, investments, real estate, other) minus ₹2,00,000 in total liabilities (loans, credit card dues) gives a net worth of ₹6,00,000.",
  },
  "budget-calculator": {
    explanation:
      "Based on the 50/30/20 rule: 50% of take-home income for needs, 30% for wants, 20% for savings and debt repayment. This calculator compares your actual spending across these three categories against the recommended split.",
    example:
      "On a monthly income of ₹80,000, the recommended split is ₹40,000 for needs, ₹24,000 for wants, and ₹16,000 for savings — compared directly against what you actually spend in each category.",
  },
  "debt-payoff-calculator": {
    explanation:
      "Snowball method targets the smallest balance first; Avalanche method targets the highest interest rate first. Both make minimum payments on every debt and direct all extra payment budget toward one target debt at a time, simulated month-by-month with standard interest accrual.",
    example:
      "Across multiple debts with an extra ₹5,000/month payment budget, the Avalanche method (highest rate first) will always produce equal or lower total interest than Snowball (smallest balance first) for the same extra payment — verified as a mathematical property that must hold.",
  },
  "future-value-calculator": {
    explanation:
      "Future Value = PV × (1 + r/n)^(n×t), with an optional periodic contribution added as an annuity. This is the foundational time-value-of-money calculation behind most other investment calculators on this site.",
    example:
      "₹5,000 invested today at 7% annual interest, compounded annually, grows to approximately ₹6,553.98 after 4 years — matched exactly against a published textbook example.",
  },
  "present-value-calculator": {
    explanation:
      "Present Value = Future Value ÷ (1 + r/n)^(n×t). This answers the reverse question from Future Value: how much do you need to invest today, at a given rate, to reach a specific future amount?",
    example:
      "To have ₹10,00,000 in 1 year at an 8% discount rate, you would need to invest approximately ₹9,25,926 today — matched exactly against a published textbook example.",
  },
  "goal-planning-calculator": {
    explanation:
      "Works backward from a target amount using the inverse of the standard SIP future-value formula, accounting for any existing savings already earmarked for the goal and an optional inflation adjustment on the goal itself.",
    example:
      "A goal of ₹20,00,000 in 5 years at an assumed 12% return, with ₹2,00,000 already saved: the savings grow to about ₹3,52,468, so a monthly SIP of approximately ₹19,973 covers the rest.",
  },
  "child-education-calculator": {
    explanation:
      "Uses the same goal-planning formula as the general Goal Planning Calculator, with a higher default inflation assumption (8%) to reflect education costs in India historically rising faster than general inflation.",
    example:
      "An estimated education cost of ₹25,00,000 today, 15 years away, inflated at 8% education inflation, gives a much larger inflation-adjusted target — with the required monthly SIP calculated against that inflated figure.",
  },
  "wealth-calculator": {
    explanation:
      "Combines a one-time lumpsum investment (compounding via P × (1+r)^t) with an ongoing monthly SIP (via the standard annuity-due SIP formula), added together — for investors who do both simultaneously.",
    example:
      "A ₹2,00,000 lumpsum plus a ₹10,000/month SIP at 12% annual return for 15 years builds combined total wealth — verified by confirming the combined result exactly equals the sum of each component calculated independently.",
  },
  "human-life-value-calculator": {
    explanation:
      "Simple method: HLV = (Annual Income − Personal Expenses) × Remaining Working Years. Present-value method (more accurate): the same net income is discounted as an annuity over your remaining working years, accounting for the time value of money.",
    example:
      "At age 35 with ₹10,00,000 annual income, ₹2,00,000 personal expenses and retirement at 60, the simple method gives ₹8,00,000 × 25 = ₹2 crore. Discounted at 6%, it is about ₹1.02 crore.",
  },
  "break-even-calculator": {
    explanation:
      "Break-Even Units = Fixed Costs ÷ (Selling Price per Unit − Variable Cost per Unit). The denominator is your contribution margin — how much each unit sold contributes toward covering fixed costs before you start making a profit.",
    example:
      "With ₹50,000 in monthly fixed costs, a ₹500 selling price, and ₹200 variable cost per unit, you need to sell 167 units per month to break even — matched against multiple independent worked examples.",
  },
  "roi-calculator": {
    explanation:
      "ROI (%) = (Net Profit ÷ Investment Cost) × 100. Annualized ROI = (Final Value ÷ Cost)^(1/years) − 1, using the same annualization formula already verified in the CAGR calculator, to make returns over different time periods comparable.",
    example:
      "A ₹5,00,000 investment that grows to ₹7,50,000 over 3 years gives a total ROI of 50%, or an annualized ROI of approximately 14.47% per year.",
  },
  "profit-margin-calculator": {
    explanation:
      "Gross Margin = (Revenue − COGS) ÷ Revenue. Operating Margin = (Revenue − COGS − Operating Expenses) ÷ Revenue. Net Margin = Net Profit ÷ Revenue. Standard accounting ratios, pure arithmetic with no compounding involved.",
    example:
      "On revenue of ₹10,00,000 with ₹4,00,000 COGS, ₹2,50,000 operating expenses, and ₹50,000 in taxes/interest, gross margin is 60%, operating margin is 35%, and net margin is 30%.",
  },
  "term-insurance-calculator": {
    explanation:
      "Recommended Cover = (Annual Income × Income Multiplier) + Outstanding Liabilities − Existing Cover. This estimates how much COVERAGE to buy using the industry-standard 10-20x income multiplier rule of thumb — it does NOT estimate your premium, since no public formula for that exists; premiums are set by each insurer's own actuarial models.",
    example:
      "On an annual income of ₹10,00,000 with a 15x multiplier and no outstanding liabilities, the recommended sum assured is ₹1,50,00,000.",
  },
  "health-insurance-calculator": {
    explanation:
      "Recommended cover is based on city-tier benchmarks (metro/tier-2/tier-3), scaled for family size, with an income-based minimum check (3x annual income) and a 50% uplift for chronic conditions. This estimates coverage NEED — it does not estimate premiums, since those vary 20-40% between insurers for identical coverage with no universal public formula.",
    example:
      "A metro-city family of 4 with ₹12,00,000 annual income and no chronic conditions gets a recommended base sum insured reflecting both the city-tier benchmark and the income-based minimum, whichever is higher.",
  },
  "swp-calculator": {
    explanation:
      "Each month: interest accrues on the opening balance, then your fixed withdrawal is deducted — the reverse of SIP's deposit-then-grow convention, matching how mutual fund SWPs actually work.",
    example:
      "₹10,00,000 invested at 8% annual return with a ₹10,000/month withdrawal: Month 1 earns ₹6,667 in interest before the withdrawal, leaving a closing balance of ₹9,96,667 — matched exactly against a published month-by-month trace.",
  },
  "gold-loan-calculator": {
    explanation:
      "Loan Amount = Gold Value × LTV%, where LTV follows RBI's tiered structure effective April 2026 (85% for loans up to ₹2.5L, 80% for ₹2.5-5L, 75% above ₹5L). You get the largest loan that any of the three tiers allows. The EMI uses the same standard EMI formula as every other loan calculator.",
    example:
      "50 grams of 22-karat gold at ₹13,000/gram (24K reference rate) is worth about ₹5,95,833. The 80% tier allows ₹4,76,667, which is within its ₹5 lakh limit, so that is the eligible loan.",
  },
  "business-loan-calculator": {
    explanation:
      "Uses the standard EMI formula: EMI = P × r × (1 + r)^n / [(1 + r)^n − 1], with rate ranges and tenure caps appropriate for business financing.",
    example:
      "A ₹10,00,000 business loan at 14% annual interest over 5 years gives an EMI of approximately ₹23,268/month.",
  },
  "loan-prepayment-calculator": {
    explanation:
      "Simulates standard EMI amortization with an additional one-time or recurring prepayment applied directly to principal, then compares total interest and tenure against the no-prepayment baseline — your EMI stays the same, but the loan finishes earlier.",
    example:
      "On a ₹30,00,000 loan at 8.5% over 20 years, a ₹5,00,000 one-time prepayment in month 24 saves about ₹12,90,458 in interest and ends the loan 68 months early.",
  },
  "advance-tax-calculator": {
    explanation:
      "For net tax liability after TDS of at least ₹10,000, this calculator uses four cumulative instalments of 15% by 15 June, 45% cumulative by 15 September, 75% cumulative by 15 December, and 100% by 15 March.",
    example:
      "A net tax liability of ₹20,000 splits into installments of ₹3,000 (June), ₹6,000 (September), ₹6,000 (December), and ₹5,000 (March) — matched exactly against a published worked example.",
  },
  "mutual-fund-comparison-calculator": {
    explanation:
      "Runs the standard SIP annuity-due formula twice — once per fund — using each fund's net return (gross return minus expense ratio), to show how two funds' projected outcomes diverge over time.",
    example:
      "A ₹10,000/month SIP compared between a fund returning 12% with a 1% expense ratio (11% net) versus one returning 10% with a 0.5% expense ratio (9.5% net) over 10 years shows the real-world impact of both return and cost assumptions.",
  },
  "savings-goal-calculator": {
    explanation:
      "Uses the same goal-planning formula as the general Goal Planning Calculator, with lower default return-rate assumptions appropriate for short-term goals where capital safety matters more than growth.",
    example:
      "A ₹2,00,000 goal in 2 years at a conservative 6% return requires a monthly savings amount calculated by working backward from the target using the verified inverse-SIP solver.",
  },
  "real-estate-capital-gains-calculator": {
    explanation:
      "For property held over 24 months, purchased before 23 July 2024: choose between 12.5% tax with no indexation, or 20% tax with indexation (Indexed Cost = Purchase Price × CII at sale ÷ CII at purchase) — whichever gives lower tax. Properties purchased after that date only get the 12.5% flat rate.",
    example:
      "A property bought for ₹40,00,000 (CII 167) and sold for ₹1,20,00,000 in FY 2026-27 (CII 384): the 12.5% flat method gives ₹10,00,000 tax, while 20% with indexation gives about ₹5,60,479. The calculator uses the lower one.",
  },
  "debt-fund-capital-gains-calculator": {
    explanation:
      "Units purchased on or after 1 April 2023 are ALWAYS taxed at your income slab rate, regardless of holding period. Units purchased before that date and sold on or after 23 July 2024 are taxed at 12.5% without indexation if held over 24 months, and at your slab rate otherwise.",
    example:
      "A gain of ₹4,00,000 on units bought in March 2023 and held for 48 months is taxed at 12.5%, or ₹50,000. The same gain on units bought in April 2023 is taxed at your slab rate, or ₹1,20,000 at 30%.",
  },
  "gold-capital-gains-calculator": {
    explanation:
      "Gold held for more than 24 months: 12.5% of the gain, without indexation, whenever you bought it. Held for 24 months or less: the gain is taxed at your slab rate. This applies to physical gold, coins, and jewelry, not Sovereign Gold Bonds or Gold ETFs/Mutual Funds.",
    example:
      "Gold bought for ₹5,00,000 and sold for ₹12,00,000 after 5 years gives a gain of ₹7,00,000. At 12.5% the tax is ₹87,500, before cess.",
  },
  "business-valuation-calculator": {
    explanation:
      "There is no single universal formula for business valuation. This calculator shows a RANGE using three common rule-of-thumb methods — Revenue × Multiple, EBITDA × Multiple, and Net Profit × Multiple — rather than presenting one number as a precise, defensible valuation.",
    example:
      "A business with ₹1,00,00,000 revenue, ₹20,00,000 EBITDA, and ₹15,00,000 net profit, using typical small-business multiples, gives a valuation range spanning the low, mid, and high estimates from all three methods.",
  },
  "brokerage-calculator": {
    explanation:
      "Computes every component of an equity trade's cost: brokerage, STT, NSE transaction charges (0.00307%), SEBI charges, stamp duty, 18% GST on brokerage, transaction and SEBI charges, and DP charges — with different STT and stamp duty rates for delivery versus intraday trades. The breakeven price is the sell price at which the profit after all charges is zero.",
    example:
      "Buying 100 shares at ₹500 and selling at ₹520 (delivery, discount broker) costs ₹128.66 in charges: ₹102 STT, ₹7.50 stamp duty, ₹15.34 DP charge, and about ₹3.82 in exchange, SEBI and GST charges. The profit is ₹1,871.34.",
  },
  "dividend-yield-calculator": {
    explanation:
      "Dividend Yield (%) = (Annual Dividend per Share ÷ Current Share Price) × 100. Dividends are fully taxable at your income slab rate with no exemption threshold, since Dividend Distribution Tax was abolished in 2020.",
    example:
      "A stock priced at ₹500 paying an annual dividend of ₹10 per share has a dividend yield of 2% — on a holding of 100 shares, that's ₹1,000 in annual dividend income before tax.",
  },
  "fno-margin-estimator": {
    explanation:
      "Estimates only the EXPOSURE MARGIN component (2% of contract value for index derivatives, 3.5% for stock derivatives) — real SPAN margin requires NSE's live, proprietary risk-scenario engine and cannot be reproduced with a simple formula, so this tool deliberately doesn't claim to compute it.",
    example:
      "One lot of a Nifty future at a spot price of ₹22,000 with a lot size of 65 has a contract value of ₹14,30,000, giving an estimated exposure margin of approximately ₹28,600 (2%) — your broker's live margin calculator will show the actual total margin including SPAN.",
  },
  "expense-ratio-impact-calculator": {
    explanation:
      "Runs the standard SIP formula twice — once at the gross return, once at the net return (gross minus expense ratio) — and shows the difference as the rupee cost of the expense ratio, compounding the same way investment returns do.",
    example:
      "A ₹10,000/month SIP for 20 years at a 12% gross return costs approximately the difference between the 12% and 11% (after a 1% expense ratio) outcomes — often several lakhs of rupees over a long horizon.",
  },
  "premium-payment-comparison-calculator": {
    explanation:
      "Takes premium quotes you already have (single-pay vs. regular-pay, for the same coverage) and compares their true cost using present-value discounting — the same time-value-of-money math verified in the Present Value calculator, applied to a stream of payments instead of one future sum. This does NOT estimate what your premium should be.",
    example:
      "A single premium of ₹2,50,000 compared against ₹20,000/year for 20 years: in nominal terms regular-pay totals ₹4,00,000, but discounted at 7% its present value is significantly lower, which can change which option is actually cheaper once time value of money is accounted for.",
  },
  "inflation-calculator": {
    explanation:
      "Future cost = cost today × (1 + inflation rate)^years. Buying power of cash = amount ÷ (1 + inflation rate)^years.",
    example:
      "At 6% inflation, monthly expenses of ₹50,000 become ₹1,19,828 in 15 years. ₹50,000 kept as cash would then buy what ₹20,863 buys today.",
  },
  "retirement-calculator": {
    explanation:
      "Expenses at retirement = expenses today × (1 + inflation)^years to go. The savings needed are the sum of each retired year’s expenses, discounted at the return after retirement. The monthly investment fills the gap that today’s savings will not cover, using the same start-of-month method as the SIP calculator.",
    example:
      "Someone aged 30 who spends ₹50,000 a month and plans for retirement from 60 to 85 with 6% inflation will need ₹2,87,175 a month at 60.",
  },
  "rent-vs-buy-calculator": {
    explanation:
      "Buyer’s wealth = home value − loan balance + any monthly savings invested. Renter’s wealth = down payment and purchase costs, plus monthly savings, invested at the chosen return. Whoever pays less in a month invests the difference.",
    example:
      "A ₹75 lakh home with 20% down and 7% in costs needs ₹20.25 lakh in cash. The EMI on the ₹60 lakh loan at 8.5% for 20 years is ₹52,069.",
  },
  "compound-interest-calculator": {
    explanation:
      "Final amount = P × (1 + r ÷ n)^(n × t), where P is the amount, r the yearly rate, n the number of times interest is added a year and t the years. Effective yearly rate = (1 + r ÷ n)^n − 1.",
    example:
      "₹1,00,000 at 8% for 10 years, with interest added every quarter, grows to ₹2,20,804. Simple interest would give ₹1,80,000.",
  },
  "stock-average-calculator": {
    explanation:
      "Average price = total amount paid ÷ total number of shares. Profit or loss = shares × current price − total amount paid.",
    example:
      "100 shares at ₹500 and 100 more at ₹400 cost ₹90,000 in total, so the average is ₹450. At a price of ₹460 the profit is ₹2,000, or 2.22%.",
  },
  "simple-interest-calculator": {
    explanation:
      "Interest = amount × yearly rate × years ÷ 100. Total = amount + interest.",
    example:
      "₹1,00,000 at 10% simple interest for 3 years costs ₹30,000 in interest, which is ₹833 a month.",
  },
  "nsc-calculator": {
    explanation:
      "Maturity value = deposit × (1 + rate)^5, with interest added once a year.",
    example:
      "₹1,00,000 at 7.7% becomes ₹1,44,903 after five years.",
  },
  "kvp-calculator": {
    explanation:
      "Maturity value = deposit × 2. The yearly rate is the one that doubles money in that time: 2^(12 ÷ months) − 1.",
    example:
      "₹1,00,000 becomes ₹2,00,000 in 115 months, which is 9 years and 7 months. That equals 7.5% a year.",
  },
  "scss-calculator": {
    explanation:
      "Quarterly income = deposit × yearly rate ÷ 4. The interest is paid out, so it does not compound.",
    example:
      "₹15,00,000 at 8.2% pays ₹30,750 every quarter. Over five years that is ₹6,15,000 in interest.",
  },
  "post-office-mis-calculator": {
    explanation:
      "Monthly income = deposit × yearly rate ÷ 12. The interest is paid out, so it does not compound.",
    example:
      "₹9,00,000 at 7.4% pays ₹5,550 a month for five years, and then the ₹9,00,000 is returned.",
  },
  "flat-vs-reducing-rate-calculator": {
    explanation:
      "Flat-rate EMI = (loan + loan × flat rate × years) ÷ months. The real rate is found by testing reducing-balance rates until the EMI matches.",
    example:
      "₹5,00,000 at a flat 8% for 4 years costs ₹1,60,000 in interest, with an EMI of ₹13,750. That is the same as a reducing rate of about 14.35%.",
  },
  "credit-card-payoff-calculator": {
    explanation:
      "Each month: balance = balance + interest + GST on the interest − payment. This repeats until the balance is zero.",
    example:
      "₹50,000 at 3.5% a month with 18% GST adds ₹2,065 in the first month. Paying ₹5,000 a month clears it in 14 months.",
  },
  "home-loan-balance-transfer-calculator": {
    explanation:
      "Saving after costs = (current EMI − new EMI) × months left − cost of moving. Months to recover = cost ÷ monthly saving, rounded up.",
    example:
      "Moving a ₹40 lakh balance with 15 years left from 9.2% to 8.4% lowers the EMI from ₹41,048 to ₹39,155.",
  },
  "old-vs-new-tax-regime-calculator": {
    explanation:
      "Taxable income = salary − standard deduction (₹75,000 new, ₹50,000 old) − deductions (old regime only). Each regime’s slab rates then apply, with the Section 87A rebate, marginal relief in the new regime, and 4% cess.",
    example:
      "On a salary of ₹18 lakh with ₹1.75 lakh of deductions, tax is ₹1,50,800 in the new regime and ₹2,96,400 in the old one.",
  },
};
