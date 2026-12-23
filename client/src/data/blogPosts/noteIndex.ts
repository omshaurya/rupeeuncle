// Written by scripts/index-notes.mjs. Change the files in notes/ instead.
export interface NoteSummary {
  title: string;
  definition: string;
  keywords: string[];
  calculators: string[];
  minutes: number;
}

export const noteIndex: Record<string, NoteSummary> = {
  "what-is-money": {
    "title": "What is money, and where does it come from?",
    "definition": "Money is anything people accept as payment, use to compare prices and can save for later. Most money today is not notes and coins. It is numbers in bank accounts.",
    "keywords": [
      "Commodity money",
      "Fiat money",
      "Bank money",
      "Digital rupee"
    ],
    "calculators": [
      "inflation-calculator",
      "savings-interest-calculator"
    ],
    "minutes": 3
  },
  "how-to-make-a-budget": {
    "title": "How do you make a budget that works?",
    "definition": "A budget is a plan for your money, made before you spend it. It tells you how much can go to needs, wants and savings each month.",
    "keywords": [
      "50/30/20 rule",
      "Zero-based budget",
      "Envelope method",
      "Pay yourself first"
    ],
    "calculators": [
      "budget-calculator",
      "savings-goal-calculator",
      "emergency-fund-calculator"
    ],
    "minutes": 3
  },
  "what-is-inflation": {
    "title": "What is inflation?",
    "definition": "Inflation is a general rise in prices over time. The same money buys a little less each year.",
    "keywords": [
      "Demand-pull",
      "Cost-push",
      "Deflation",
      "Hyperinflation"
    ],
    "calculators": [
      "inflation-calculator",
      "future-value-calculator"
    ],
    "minutes": 3
  },
  "what-is-compound-interest": {
    "title": "What is compound interest?",
    "definition": "Compound interest is interest on your money and on the interest it has already earned.",
    "keywords": [
      "Simple interest",
      "Compound interest",
      "Compounding frequency",
      "Compounding against you"
    ],
    "calculators": [
      "compound-interest-calculator",
      "sip-calculator",
      "simple-interest-calculator"
    ],
    "minutes": 3
  },
  "time-value-of-money": {
    "title": "What is the time value of money?",
    "definition": "Money today is worth more than the same amount later, because you can put it to work in between, and because prices rise. This idea is behind every loan, bond and investment.",
    "keywords": [
      "Future value",
      "Present value",
      "Discount rate",
      "Annuity"
    ],
    "calculators": [
      "present-value-calculator",
      "future-value-calculator",
      "inflation-calculator"
    ],
    "minutes": 3
  },
  "assets-liabilities-and-net-worth": {
    "title": "What are assets, liabilities and net worth?",
    "definition": "Assets are things you own that have value. Liabilities are what you owe. Net worth is the first minus the second.",
    "keywords": [
      "Liquid assets",
      "Long-term assets",
      "Short-term liabilities",
      "Long-term liabilities"
    ],
    "calculators": [
      "net-worth-calculator",
      "budget-calculator"
    ],
    "minutes": 3
  },
  "risk-and-diversification": {
    "title": "What are risk and diversification?",
    "definition": "Risk is the chance that you get less than you expected. Diversification means spreading your money so that one bad result cannot do too much harm.",
    "keywords": [
      "Market risk",
      "Company risk",
      "Inflation risk",
      "Liquidity risk"
    ],
    "calculators": [
      "wealth-calculator",
      "goal-planning-calculator"
    ],
    "minutes": 3
  },
  "how-to-start-investing": {
    "title": "How do you start investing?",
    "definition": "Investing means putting money into something that you expect to grow or pay you over years. Saving keeps money safe. Investing accepts some risk in return for a better chance of beating inflation.",
    "keywords": [
      "Equity",
      "Debt",
      "Gold",
      "Real estate"
    ],
    "calculators": [
      "goal-planning-calculator",
      "sip-calculator",
      "wealth-calculator"
    ],
    "minutes": 4
  },
  "epf-ppf-and-nps": {
    "title": "What are EPF, PPF and NPS?",
    "definition": "These are three long-term savings schemes for retirement. EPF is for employees, PPF is open to any resident individual, and NPS invests in the markets for a pension.",
    "keywords": [
      "EPF",
      "VPF",
      "PPF",
      "NPS"
    ],
    "calculators": [
      "epf-calculator",
      "ppf-calculator",
      "nps-calculator",
      "retirement-calculator"
    ],
    "minutes": 4
  },
  "how-to-spot-financial-fraud": {
    "title": "How do you spot a financial fraud?",
    "definition": "A financial fraud is a trick to make you hand over money or information. Most of them use the same three tools: greed, fear and hurry.",
    "keywords": [
      "Investment fraud",
      "Digital arrest",
      "Phishing",
      "Loan app fraud"
    ],
    "calculators": [
      "compound-interest-calculator",
      "cagr-calculator"
    ],
    "minutes": 4
  },
  "how-a-bank-works": {
    "title": "How does a bank work?",
    "definition": "A bank takes deposits from people who have spare money, lends most of it to people who need money, and earns the difference between the two interest rates.",
    "keywords": [
      "Public sector bank",
      "Private bank",
      "Small finance and payments banks",
      "Co-operative and regional rural banks"
    ],
    "calculators": [
      "savings-interest-calculator",
      "fd-calculator",
      "emi-calculator"
    ],
    "minutes": 4
  },
  "types-of-bank-accounts": {
    "title": "What are the types of bank accounts?",
    "definition": "A bank account is a safe place for money with a record of everything that goes in and out. Different accounts suit daily spending, business payments and long-term saving.",
    "keywords": [
      "Savings account",
      "Current account",
      "Fixed and recurring deposits",
      "Salary account"
    ],
    "calculators": [
      "savings-interest-calculator",
      "fd-calculator",
      "rd-calculator"
    ],
    "minutes": 3
  },
  "how-upi-and-bank-transfers-work": {
    "title": "How do UPI, IMPS, NEFT and RTGS work?",
    "definition": "These are the systems that move money from one bank account to another in India. UPI and IMPS are instant, NEFT works in half-hourly batches, and RTGS is for large sums.",
    "keywords": [
      "UPI",
      "IMPS",
      "NEFT",
      "RTGS"
    ],
    "calculators": [
      "budget-calculator",
      "gst-calculator"
    ],
    "minutes": 4
  },
  "what-the-rbi-and-repo-rate-do": {
    "title": "What do the RBI and the repo rate do?",
    "definition": "The Reserve Bank of India, or RBI, is the country’s central bank. The repo rate is what it charges banks for short loans, and it influences every other interest rate.",
    "keywords": [
      "Repo rate",
      "Cash reserve ratio",
      "Statutory liquidity ratio",
      "Open market operations"
    ],
    "calculators": [
      "home-loan-calculator",
      "home-loan-balance-transfer-calculator"
    ],
    "minutes": 3
  },
  "what-happens-when-a-bank-fails": {
    "title": "What happens if a bank fails?",
    "definition": "When a bank cannot meet its promises, the RBI steps in. It may limit withdrawals, replace the management, or merge the bank with a stronger one. Deposit insurance pays you up to ₹5 lakh.",
    "keywords": [
      "Prompt corrective action",
      "Moratorium",
      "Merger",
      "Liquidation"
    ],
    "calculators": [
      "fd-calculator",
      "emergency-fund-calculator"
    ],
    "minutes": 4
  },
  "what-is-an-nbfc": {
    "title": "What is an NBFC?",
    "definition": "A non-banking financial company, or NBFC, lends money or finances purchases but is not a bank. It cannot offer savings accounts, and most NBFCs cannot take deposits from the public.",
    "keywords": [
      "Vehicle and equipment finance",
      "Gold loan company",
      "Housing finance company",
      "Microfinance and digital lenders"
    ],
    "calculators": [
      "gold-loan-calculator",
      "personal-loan-calculator",
      "flat-vs-reducing-rate-calculator"
    ],
    "minutes": 3
  },
  "what-is-gdp": {
    "title": "What is GDP?",
    "definition": "Gross domestic product, or GDP, is the value of all the finished goods and services a country produces in a year. It is the usual measure of the size of an economy.",
    "keywords": [
      "Nominal GDP",
      "Real GDP",
      "GDP per person",
      "GDP at purchasing power parity"
    ],
    "calculators": [
      "cagr-calculator",
      "inflation-calculator"
    ],
    "minutes": 4
  },
  "what-is-the-union-budget": {
    "title": "What is the Union Budget?",
    "definition": "The Union Budget is the central government’s yearly plan for what it will collect and spend. It also contains most changes to taxes, and is presented to Parliament on 1 February.",
    "keywords": [
      "Revenue receipts",
      "Capital receipts",
      "Revenue expenditure",
      "Capital expenditure"
    ],
    "calculators": [
      "income-tax-calculator-new-regime",
      "old-vs-new-tax-regime-calculator"
    ],
    "minutes": 3
  },
  "what-is-a-recession": {
    "title": "What is a recession?",
    "definition": "A recession is a period when an economy shrinks instead of growing. Many people use a simple rule: real GDP falls for two quarters in a row.",
    "keywords": [
      "Slowdown",
      "Recession",
      "Depression",
      "Stagflation"
    ],
    "calculators": [
      "emergency-fund-calculator",
      "debt-payoff-calculator"
    ],
    "minutes": 3
  },
  "what-is-equity": {
    "title": "What is equity?",
    "definition": "Equity is the part of something you own after taking away what is owed on it. In a company, it is the owners’ share.",
    "keywords": [
      "Shareholders’ equity",
      "Home equity",
      "Private equity",
      "Sweat equity"
    ],
    "calculators": [
      "net-worth-calculator",
      "roi-calculator"
    ],
    "minutes": 4
  },
  "what-are-stocks": {
    "title": "What are stocks and shares?",
    "definition": "A share is one small unit of ownership in a company. “Stocks” is the everyday word for shares in general.",
    "keywords": [
      "Common shares",
      "Preference shares",
      "Large, mid and small cap",
      "Growth and value"
    ],
    "calculators": [
      "stock-average-calculator",
      "brokerage-calculator",
      "cagr-calculator"
    ],
    "minutes": 4
  },
  "how-the-stock-market-works": {
    "title": "How does the stock market work?",
    "definition": "The stock market is where investors buy and sell shares of listed companies. An index, such as the Nifty 50, tracks a group of them in one number.",
    "keywords": [
      "Primary market",
      "Secondary market",
      "Sensex",
      "Nifty 50"
    ],
    "calculators": [
      "lumpsum-calculator",
      "sip-calculator"
    ],
    "minutes": 4
  },
  "how-to-buy-your-first-share": {
    "title": "How do you buy your first share?",
    "definition": "To buy a share in India you need a bank account, a demat account that holds your shares, and a trading account with a broker. After that, an order takes seconds. Choosing what to buy takes longer.",
    "keywords": [
      "Full-service broker",
      "Discount broker",
      "Market order",
      "Limit order"
    ],
    "calculators": [
      "brokerage-calculator",
      "stock-average-calculator"
    ],
    "minutes": 4
  },
  "what-is-market-capitalisation": {
    "title": "What is market capitalisation?",
    "definition": "Market capitalisation, or market cap, is what the stock market says a whole company is worth. It is the share price multiplied by the number of shares.",
    "keywords": [
      "Large-cap",
      "Mid-cap",
      "Small-cap",
      "Free-float market cap"
    ],
    "calculators": [
      "cagr-calculator",
      "business-valuation-calculator"
    ],
    "minutes": 3
  },
  "how-to-read-financial-statements": {
    "title": "How do you read a company’s financial statements?",
    "definition": "Every company publishes three main statements. The profit and loss account shows what it earned, the balance sheet shows what it owns and owes, and the cash flow statement shows where the money really went.",
    "keywords": [
      "Profit and loss account",
      "Balance sheet",
      "Cash flow statement",
      "Notes to the accounts"
    ],
    "calculators": [
      "profit-margin-calculator",
      "roi-calculator",
      "business-valuation-calculator"
    ],
    "minutes": 4
  },
  "how-to-value-a-share": {
    "title": "How do you know if a share is cheap or expensive?",
    "definition": "Valuation means comparing a share’s price with what the business earns, owns and may earn in future. A share is cheap only if you get more value than you pay for.",
    "keywords": [
      "P/E ratio",
      "P/B ratio",
      "EV/EBITDA",
      "PEG ratio"
    ],
    "calculators": [
      "business-valuation-calculator",
      "cagr-calculator",
      "present-value-calculator"
    ],
    "minutes": 4
  },
  "what-is-an-ipo": {
    "title": "What is an IPO?",
    "definition": "An initial public offering, or IPO, is the first time a company sells its shares to the public and lists them on a stock exchange.",
    "keywords": [
      "Fresh issue",
      "Offer for sale",
      "Book-built issue",
      "Fixed-price issue"
    ],
    "calculators": [
      "cagr-calculator",
      "stock-average-calculator"
    ],
    "minutes": 4
  },
  "what-is-a-dividend": {
    "title": "What is a dividend?",
    "definition": "A dividend is a part of a company’s profit that it pays out to its shareholders.",
    "keywords": [
      "Interim dividend",
      "Final dividend",
      "Special dividend",
      "Bonus shares"
    ],
    "calculators": [
      "dividend-yield-calculator"
    ],
    "minutes": 3
  },
  "bonus-splits-rights-and-buybacks": {
    "title": "What are bonus issues, splits, rights and buybacks?",
    "definition": "These are corporate actions: steps a company takes that change the number of its shares. Some change nothing about your wealth, and some ask you to make a decision.",
    "keywords": [
      "Bonus issue",
      "Stock split",
      "Rights issue",
      "Buyback"
    ],
    "calculators": [
      "stock-average-calculator",
      "dividend-yield-calculator"
    ],
    "minutes": 4
  },
  "bull-and-bear-markets": {
    "title": "What are bull and bear markets?",
    "definition": "A bull market is a long period of rising prices and confidence. A bear market is a long period of falling prices and fear, usually counted as a drop of 20% or more from the peak.",
    "keywords": [
      "Correction",
      "Bear market",
      "Crash",
      "Sideways market"
    ],
    "calculators": [
      "sip-calculator",
      "lumpsum-calculator",
      "swp-calculator"
    ],
    "minutes": 3
  },
  "what-is-a-mutual-fund": {
    "title": "What is a mutual fund?",
    "definition": "A mutual fund collects money from many people and invests it in shares, bonds or both. Each investor owns units of the whole basket.",
    "keywords": [
      "Equity funds",
      "Debt funds",
      "Hybrid funds",
      "ELSS"
    ],
    "calculators": [
      "sip-calculator",
      "mutual-fund-comparison-calculator",
      "expense-ratio-impact-calculator"
    ],
    "minutes": 4
  },
  "index-funds-and-etfs": {
    "title": "What are index funds and ETFs?",
    "definition": "An index fund copies a market index, such as the Nifty 50, instead of trying to beat it. An exchange-traded fund, or ETF, does much the same but trades like a share.",
    "keywords": [
      "Index mutual fund",
      "Equity ETF",
      "Gold ETF",
      "Bond ETF"
    ],
    "calculators": [
      "expense-ratio-impact-calculator",
      "lumpsum-calculator"
    ],
    "minutes": 3
  },
  "how-a-sip-works": {
    "title": "How does a SIP work?",
    "definition": "A systematic investment plan, or SIP, puts a fixed amount into a mutual fund on a fixed day, usually every month. It is a way of investing, and not a product or a guarantee.",
    "keywords": [
      "Regular SIP",
      "Step-up SIP",
      "Flexible SIP",
      "SWP"
    ],
    "calculators": [
      "sip-calculator",
      "step-up-sip-calculator",
      "swp-calculator"
    ],
    "minutes": 3
  },
  "how-to-choose-a-mutual-fund": {
    "title": "How do you choose a mutual fund?",
    "definition": "Choosing a fund means first deciding what the money is for, then the type of fund, and only then the name. The type decides most of your result. The name decides much less.",
    "keywords": [
      "Liquid and overnight funds",
      "Short-term debt funds",
      "Hybrid funds",
      "Equity funds"
    ],
    "calculators": [
      "mutual-fund-comparison-calculator",
      "expense-ratio-impact-calculator",
      "sip-calculator"
    ],
    "minutes": 4
  },
  "pms-aif-and-hedge-funds": {
    "title": "What are PMS, AIFs and hedge funds?",
    "definition": "These are investment services for wealthy people and institutions. They have high minimum amounts, fewer rules than mutual funds, higher fees and more room for the manager to take risks.",
    "keywords": [
      "PMS",
      "AIF Category I and II",
      "AIF Category III",
      "SIF"
    ],
    "calculators": [
      "roi-calculator",
      "cagr-calculator",
      "xirr-calculator"
    ],
    "minutes": 4
  },
  "what-is-a-bond": {
    "title": "What is a bond?",
    "definition": "A bond is a loan you give to a government or a company. It pays you interest and returns your money on a fixed date.",
    "keywords": [
      "Government securities",
      "Treasury bills",
      "Corporate bonds",
      "Zero-coupon bonds"
    ],
    "calculators": [
      "present-value-calculator",
      "fd-calculator"
    ],
    "minutes": 4
  },
  "bond-yields-and-interest-rates": {
    "title": "Why do bond prices fall when interest rates rise?",
    "definition": "A bond’s yield is the return you earn at the price you pay for it. When rates in the market rise, older bonds with lower interest must become cheaper, so that a buyer earns the new rate.",
    "keywords": [
      "Coupon rate",
      "Current yield",
      "Yield to maturity",
      "Duration"
    ],
    "calculators": [
      "present-value-calculator",
      "fd-calculator"
    ],
    "minutes": 4
  },
  "what-is-a-fixed-deposit": {
    "title": "What is a fixed deposit?",
    "definition": "A fixed deposit, or FD, is money you leave with a bank for a set time at an interest rate that does not change.",
    "keywords": [
      "Cumulative FD",
      "Non-cumulative FD",
      "Tax-saver FD",
      "Recurring deposit"
    ],
    "calculators": [
      "fd-calculator",
      "rd-calculator",
      "nsc-calculator"
    ],
    "minutes": 4
  },
  "post-office-savings-schemes": {
    "title": "Which post office savings scheme suits you?",
    "definition": "Post office schemes, also called small savings schemes, are run by the government of India. They pay fixed rates that are usually a little above bank deposits, and the government itself stands behind them.",
    "keywords": [
      "NSC and KVP",
      "SCSS",
      "Monthly Income Scheme",
      "PPF and Sukanya Samriddhi"
    ],
    "calculators": [
      "scss-calculator",
      "post-office-mis-calculator",
      "nsc-calculator",
      "kvp-calculator",
      "ppf-calculator",
      "sukanya-samriddhi-yojana-calculator"
    ],
    "minutes": 3
  },
  "what-is-a-loan": {
    "title": "What is a loan?",
    "definition": "A loan is money you borrow now and pay back later with interest, usually in equal monthly instalments called EMIs.",
    "keywords": [
      "Secured loan",
      "Unsecured loan",
      "Fixed rate",
      "Floating rate"
    ],
    "calculators": [
      "emi-calculator",
      "loan-eligibility-calculator",
      "flat-vs-reducing-rate-calculator"
    ],
    "minutes": 4
  },
  "how-home-loans-work": {
    "title": "How do home loans work?",
    "definition": "A home loan is a long, secured loan for buying or building a home. The home itself is the security, so the rate is low, but the lender can sell it if you stop paying.",
    "keywords": [
      "Purchase loan",
      "Construction loan",
      "Balance transfer",
      "Overdraft-linked loan"
    ],
    "calculators": [
      "home-loan-calculator",
      "loan-prepayment-calculator",
      "home-loan-balance-transfer-calculator",
      "loan-eligibility-calculator"
    ],
    "minutes": 4
  },
  "what-is-a-credit-score": {
    "title": "What is a credit score?",
    "definition": "A credit score is a number, usually from 300 to 900, that shows how reliably you have repaid loans and cards. Higher is better.",
    "keywords": [
      "Payment history",
      "Credit use",
      "Credit age",
      "New applications"
    ],
    "calculators": [
      "loan-eligibility-calculator",
      "debt-payoff-calculator"
    ],
    "minutes": 3
  },
  "how-credit-cards-work": {
    "title": "How does a credit card work?",
    "definition": "A credit card lets you spend the bank’s money and pay it back by a due date. Pay in full and it costs no interest. Pay less and it is one of the most expensive loans there is.",
    "keywords": [
      "Rewards and cashback cards",
      "Travel cards",
      "Fuel and store cards",
      "Secured cards"
    ],
    "calculators": [
      "credit-card-payoff-calculator",
      "debt-payoff-calculator"
    ],
    "minutes": 3
  },
  "how-to-get-out-of-debt": {
    "title": "How do you get out of debt?",
    "definition": "Getting out of debt means stopping new borrowing, listing what you owe, and paying one loan down fast while keeping up the minimum on the others. With a plan it takes months or a few years, and not a lifetime.",
    "keywords": [
      "Avalanche",
      "Snowball",
      "Consolidation",
      "Settlement"
    ],
    "calculators": [
      "debt-payoff-calculator",
      "credit-card-payoff-calculator",
      "budget-calculator"
    ],
    "minutes": 4
  },
  "what-is-insurance": {
    "title": "What is insurance?",
    "definition": "Insurance is a contract. You pay a small, certain amount called the premium, and the insurer pays for a large loss if it happens.",
    "keywords": [
      "Life insurance",
      "Health insurance",
      "Motor insurance",
      "Home and travel insurance"
    ],
    "calculators": [
      "term-insurance-calculator",
      "health-insurance-calculator"
    ],
    "minutes": 4
  },
  "types-of-life-insurance": {
    "title": "What is life insurance?",
    "definition": "Life insurance pays money to the people you name if you die while the policy is active. It replaces the income they relied on.",
    "keywords": [
      "Term insurance",
      "Endowment and money-back",
      "ULIP",
      "Whole life"
    ],
    "calculators": [
      "term-insurance-calculator",
      "human-life-value-calculator",
      "premium-payment-comparison-calculator"
    ],
    "minutes": 4
  },
  "how-health-insurance-works": {
    "title": "How does health insurance work?",
    "definition": "Health insurance pays hospital costs up to a yearly limit, so an illness does not empty your savings.",
    "keywords": [
      "Individual plan",
      "Family floater",
      "Top-up plan",
      "Critical illness plan"
    ],
    "calculators": [
      "health-insurance-calculator",
      "emergency-fund-calculator"
    ],
    "minutes": 3
  },
  "how-motor-insurance-works": {
    "title": "How does motor insurance work?",
    "definition": "Motor insurance pays for harm that your vehicle causes to other people, and, if you choose, for damage to your own vehicle. The first part is required by law in India.",
    "keywords": [
      "Third-party liability",
      "Liability to passengers",
      "Personal accident cover",
      "Own-damage cover"
    ],
    "calculators": [
      "car-loan-calculator",
      "budget-calculator"
    ],
    "minutes": 4
  },
  "what-is-real-estate": {
    "title": "What is real estate?",
    "definition": "Real estate is land and anything fixed to it, such as homes, shops and warehouses. It can give you a place to live, rent, or a gain when you sell.",
    "keywords": [
      "Residential",
      "Commercial",
      "Industrial",
      "Land"
    ],
    "calculators": [
      "rent-vs-buy-calculator",
      "home-loan-calculator",
      "real-estate-capital-gains-calculator"
    ],
    "minutes": 4
  },
  "how-to-buy-property-safely": {
    "title": "How do you buy a property safely in India?",
    "definition": "Buying safely means proving three things before you pay: the seller really owns the property, nobody else has a claim on it, and the building is legal.",
    "keywords": [
      "Ready to move in",
      "Under construction",
      "Resale",
      "Plot"
    ],
    "calculators": [
      "home-loan-calculator",
      "rent-vs-buy-calculator",
      "real-estate-capital-gains-calculator"
    ],
    "minutes": 4
  },
  "what-is-a-reit": {
    "title": "What is a REIT?",
    "definition": "A real estate investment trust, or REIT, owns buildings that earn rent. You buy its units on the stock exchange and receive part of that rent.",
    "keywords": [
      "Office REIT",
      "Retail REIT",
      "SM REIT",
      "InvIT"
    ],
    "calculators": [
      "dividend-yield-calculator",
      "cagr-calculator"
    ],
    "minutes": 3
  },
  "what-are-commodities": {
    "title": "What are commodities?",
    "definition": "Commodities are basic goods that are much the same whoever produces them, such as gold, crude oil, wheat and copper.",
    "keywords": [
      "Precious metals",
      "Energy",
      "Base metals",
      "Farm goods"
    ],
    "calculators": [
      "cagr-calculator",
      "gold-capital-gains-calculator"
    ],
    "minutes": 3
  },
  "ways-to-invest-in-gold": {
    "title": "What are the ways to invest in gold?",
    "definition": "Gold is a metal people use to store value. You can hold it as jewellery and coins, or on paper through funds that track its price.",
    "keywords": [
      "Jewellery",
      "Coins and bars",
      "Gold ETFs and funds",
      "Sovereign Gold Bonds"
    ],
    "calculators": [
      "gold-loan-calculator",
      "gold-capital-gains-calculator"
    ],
    "minutes": 4
  },
  "how-crude-oil-prices-work": {
    "title": "How do crude oil prices work?",
    "definition": "Crude oil is unrefined petroleum. Its price is set in world markets by supply and demand, and it reaches you through petrol, transport, plastics, food and the value of the rupee.",
    "keywords": [
      "Brent",
      "WTI",
      "Indian basket",
      "OPEC+"
    ],
    "calculators": [
      "inflation-calculator",
      "fno-margin-estimator"
    ],
    "minutes": 4
  },
  "what-is-forex": {
    "title": "What is forex?",
    "definition": "Forex, or foreign exchange, is the swapping of one currency for another. The exchange rate is the price of one currency in terms of the other.",
    "keywords": [
      "Spot",
      "Forward",
      "Futures and options",
      "Travel forex"
    ],
    "calculators": [
      "future-value-calculator",
      "child-education-calculator"
    ],
    "minutes": 4
  },
  "why-the-rupee-rises-and-falls": {
    "title": "Why does the rupee rise and fall?",
    "definition": "The rupee’s value changes with how much people want rupees compared with other currencies. More demand makes it stronger, and less makes it weaker.",
    "keywords": [
      "Depreciation",
      "Appreciation",
      "Floating rate",
      "Pegged rate"
    ],
    "calculators": [
      "inflation-calculator",
      "future-value-calculator"
    ],
    "minutes": 4
  },
  "sending-money-abroad": {
    "title": "How do you send money abroad from India?",
    "definition": "Residents of India can send up to $2,50,000 a year abroad under the RBI’s Liberalised Remittance Scheme, or LRS. It covers studies, travel, treatment, gifts and investments.",
    "keywords": [
      "Education and medical",
      "Education paid with a loan",
      "Investments, gifts and others",
      "Overseas tour packages"
    ],
    "calculators": [
      "education-loan-calculator",
      "child-education-calculator",
      "future-value-calculator"
    ],
    "minutes": 4
  },
  "what-is-trading": {
    "title": "What is trading?",
    "definition": "Trading is buying and selling shares, currencies or commodities over short periods to profit from price changes. Investing means holding for years.",
    "keywords": [
      "Intraday",
      "Swing trading",
      "Positional trading",
      "Algorithmic trading"
    ],
    "calculators": [
      "brokerage-calculator",
      "stock-average-calculator"
    ],
    "minutes": 4
  },
  "types-of-orders": {
    "title": "What are the types of orders in trading?",
    "definition": "An order tells your broker what to buy or sell, how much, at what price and for how long. Choosing the right type protects you from bad prices and big losses.",
    "keywords": [
      "Market order",
      "Limit order",
      "Stop-loss order",
      "GTT order"
    ],
    "calculators": [
      "brokerage-calculator",
      "stock-average-calculator"
    ],
    "minutes": 4
  },
  "fundamental-vs-technical-analysis": {
    "title": "What are fundamental and technical analysis?",
    "definition": "Fundamental analysis studies a business to judge what its shares are worth. Technical analysis studies price and volume charts to judge where the price may go next.",
    "keywords": [
      "P/E ratio",
      "Return on equity",
      "Moving average",
      "Support and resistance"
    ],
    "calculators": [
      "cagr-calculator",
      "business-valuation-calculator"
    ],
    "minutes": 3
  },
  "how-to-read-candlestick-charts": {
    "title": "How do you read a candlestick chart?",
    "definition": "A candlestick shows four prices for one period: where trading opened and closed, and the highest and lowest points in between. A row of candles shows how the mood of buyers and sellers changed.",
    "keywords": [
      "Long body",
      "Doji",
      "Hammer",
      "Engulfing pattern"
    ],
    "calculators": [
      "stock-average-calculator",
      "brokerage-calculator"
    ],
    "minutes": 4
  },
  "margin-leverage-and-short-selling": {
    "title": "What are margin, leverage and short selling?",
    "definition": "Leverage means trading with more money than you have. Margin is the deposit you put down for it. Short selling means selling something you do not own first, in the hope of buying it back cheaper.",
    "keywords": [
      "Intraday margin",
      "Margin trading facility (MTF)",
      "Futures margin",
      "Short selling"
    ],
    "calculators": [
      "fno-margin-estimator",
      "brokerage-calculator"
    ],
    "minutes": 4
  },
  "risk-management-in-trading": {
    "title": "How do traders manage risk?",
    "definition": "Risk management means deciding how much you can lose before thinking about how much you can win. It keeps a run of bad luck from ending your trading for good.",
    "keywords": [
      "Position sizing",
      "Stop-loss",
      "Risk-reward ratio",
      "Drawdown limit"
    ],
    "calculators": [
      "brokerage-calculator",
      "stock-average-calculator",
      "fno-margin-estimator"
    ],
    "minutes": 4
  },
  "futures-and-options": {
    "title": "What are futures and options?",
    "definition": "Futures and options, or F&O, are contracts whose value depends on something else, such as a share or an index. They are also called derivatives.",
    "keywords": [
      "Futures",
      "Call option",
      "Put option",
      "Hedging"
    ],
    "calculators": [
      "fno-margin-estimator",
      "brokerage-calculator"
    ],
    "minutes": 4
  },
  "options-explained": {
    "title": "What are the Greeks and basic option strategies?",
    "definition": "The Greeks are numbers that show how an option’s price reacts to changes in the share price, time and nervousness in the market. Strategies combine options to limit cost or risk.",
    "keywords": [
      "Delta",
      "Theta",
      "Vega",
      "Gamma"
    ],
    "calculators": [
      "fno-margin-estimator",
      "brokerage-calculator"
    ],
    "minutes": 4
  },
  "what-is-cryptocurrency": {
    "title": "What is cryptocurrency?",
    "definition": "A cryptocurrency is digital money recorded on a shared computer network instead of by a bank. Bitcoin was the first.",
    "keywords": [
      "Coins",
      "Tokens",
      "Stablecoins",
      "e-Rupee"
    ],
    "calculators": [
      "roi-calculator",
      "capital-gains-calculator"
    ],
    "minutes": 4
  },
  "what-is-investment-banking": {
    "title": "What is investment banking?",
    "definition": "Investment banks help companies and governments raise large sums of money and buy, sell or merge businesses. They do not take deposits from the public for this work.",
    "keywords": [
      "Capital raising",
      "Mergers and acquisitions",
      "Sales, trading and research",
      "Restructuring"
    ],
    "calculators": [
      "business-valuation-calculator",
      "present-value-calculator"
    ],
    "minutes": 4
  },
  "how-companies-are-valued": {
    "title": "How is a company valued?",
    "definition": "Valuing a company means estimating what its future cash is worth today. Bankers use several methods, get several answers, and settle on a range instead of one number.",
    "keywords": [
      "Discounted cash flow",
      "Comparable companies",
      "Past deals",
      "Asset value"
    ],
    "calculators": [
      "business-valuation-calculator",
      "present-value-calculator",
      "break-even-calculator"
    ],
    "minutes": 4
  },
  "debt-vs-equity-funding": {
    "title": "Should a company raise debt or equity?",
    "definition": "A company that needs money can borrow it, which is debt, or sell a part of itself, which is equity. Debt must be repaid with interest. Equity never has to be repaid, but the new owners share in everything for good.",
    "keywords": [
      "Bank loan",
      "Bonds and debentures",
      "Equity",
      "Convertible notes"
    ],
    "calculators": [
      "business-loan-calculator",
      "break-even-calculator",
      "business-valuation-calculator"
    ],
    "minutes": 4
  },
  "mergers-and-acquisitions": {
    "title": "What are mergers and acquisitions?",
    "definition": "In a merger, two companies join to become one. In an acquisition, one company buys another. Together they are called M&A.",
    "keywords": [
      "Horizontal",
      "Vertical",
      "Conglomerate",
      "Hostile takeover"
    ],
    "calculators": [
      "business-valuation-calculator",
      "roi-calculator"
    ],
    "minutes": 4
  },
  "venture-capital-and-private-equity": {
    "title": "What are venture capital and private equity?",
    "definition": "Both buy stakes in companies that are not listed. Venture capital backs young companies that may grow fast. Private equity usually buys larger, established ones.",
    "keywords": [
      "Angel and seed",
      "Series A, B and later",
      "Growth equity",
      "Buyout"
    ],
    "calculators": [
      "business-valuation-calculator",
      "break-even-calculator"
    ],
    "minutes": 4
  },
  "how-income-tax-works": {
    "title": "How does income tax work in India?",
    "definition": "Income tax is a yearly tax on what you earn. It rises in steps called slabs, so only the money inside each step is taxed at that step’s rate.",
    "keywords": [
      "New regime",
      "Old regime",
      "Direct tax",
      "Indirect tax"
    ],
    "calculators": [
      "income-tax-calculator-new-regime",
      "old-vs-new-tax-regime-calculator",
      "tds-calculator"
    ],
    "minutes": 4
  },
  "how-tds-works": {
    "title": "What is TDS and how do you get it back?",
    "definition": "Tax deducted at source, or TDS, is tax that someone takes off before paying you and sends to the government in your name. It is an advance on your yearly tax, and not an extra tax.",
    "keywords": [
      "On salary",
      "On interest",
      "On rent and property",
      "On professional fees"
    ],
    "calculators": [
      "tds-calculator",
      "income-tax-calculator-new-regime",
      "advance-tax-calculator"
    ],
    "minutes": 4
  },
  "how-to-file-your-income-tax-return": {
    "title": "How do you file an income tax return?",
    "definition": "An income tax return, or ITR, is a yearly form in which you tell the tax department what you earned, what tax was already paid, and whether you owe more or should get a refund.",
    "keywords": [
      "ITR-1 (Sahaj)",
      "ITR-2",
      "ITR-3",
      "ITR-4 (Sugam)"
    ],
    "calculators": [
      "income-tax-calculator-new-regime",
      "old-vs-new-tax-regime-calculator",
      "capital-gains-calculator"
    ],
    "minutes": 4
  },
  "what-is-capital-gains-tax": {
    "title": "What is capital gains tax?",
    "definition": "Capital gains tax is charged on the profit you make when you sell an asset such as shares, property or gold.",
    "keywords": [
      "Short-term, listed shares",
      "Long-term, listed shares",
      "Property and physical gold",
      "Debt funds"
    ],
    "calculators": [
      "capital-gains-calculator",
      "real-estate-capital-gains-calculator",
      "debt-fund-capital-gains-calculator"
    ],
    "minutes": 4
  },
  "what-is-gst": {
    "title": "What is GST?",
    "definition": "The goods and services tax, or GST, is a tax included in the price of most things you buy. Shops collect it and pass it to the government.",
    "keywords": [
      "Nil",
      "5%",
      "18%",
      "40%"
    ],
    "calculators": [
      "gst-calculator",
      "profit-margin-calculator"
    ],
    "minutes": 4
  },
  "investment-tips": {
    "title": "25 investment tips that hold up over time",
    "definition": "Good investing is mostly a short list of habits: spend less than you earn, own a broad mix, keep costs low, and leave it alone for a long time. These 25 tips turn that into steps you can take.",
    "keywords": [
      "Protect first",
      "Plan",
      "Choose",
      "Behave"
    ],
    "calculators": [
      "goal-planning-calculator",
      "sip-calculator",
      "expense-ratio-impact-calculator"
    ],
    "minutes": 5
  },
  "insurance-tips": {
    "title": "20 insurance tips before you buy or renew",
    "definition": "Buy insurance for losses you could not survive financially, buy enough of it, tell the truth on the form, and keep it separate from investing. These 20 tips cover life, health, motor and home.",
    "keywords": [
      "Life",
      "Health",
      "Motor",
      "Home and accident"
    ],
    "calculators": [
      "term-insurance-calculator",
      "health-insurance-calculator",
      "premium-payment-comparison-calculator"
    ],
    "minutes": 5
  },
  "how-to-make-an-insurance-claim": {
    "title": "How do you make an insurance claim without trouble?",
    "definition": "A claim is your request to the insurer to pay what the policy promised. It goes smoothly when you inform them early, keep every paper and never guess on a form.",
    "keywords": [
      "Cashless claim",
      "Reimbursement claim",
      "Death claim",
      "Motor claim"
    ],
    "calculators": [
      "health-insurance-calculator",
      "term-insurance-calculator"
    ],
    "minutes": 4
  },
  "tax-saving-tips": {
    "title": "15 tax-saving tips for 2026–27",
    "definition": "Saving tax legally means choosing the right regime, using the deductions you really qualify for, and timing sales with care. These tips are for the tax year 2026–27.",
    "keywords": [
      "Regime choice",
      "Salary structure",
      "Investments",
      "Family and paperwork"
    ],
    "calculators": [
      "old-vs-new-tax-regime-calculator",
      "income-tax-calculator-new-regime",
      "hra-exemption-calculator"
    ],
    "minutes": 4
  },
  "lets-talk-money-summary": {
    "title": "Let’s Talk Money: summary and lessons",
    "definition": "Let’s Talk Money is a practical guide for Indian families. It builds a complete system: how to handle cash, emergencies, insurance and investments, and how to avoid products that serve the seller.",
    "keywords": [
      "Monika Halan, 2018",
      "Three bank accounts",
      "Safety first",
      "Never mix",
      "Beware of incentives"
    ],
    "calculators": [
      "budget-calculator",
      "emergency-fund-calculator",
      "retirement-calculator"
    ],
    "minutes": 4
  },
  "the-psychology-of-money-summary": {
    "title": "The Psychology of Money: summary and lessons",
    "definition": "The Psychology of Money says that doing well with money has less to do with intelligence than with behaviour. In about twenty short chapters, Housel shows how fear, envy, luck and patience shape results.",
    "keywords": [
      "Morgan Housel, 2020",
      "Tails drive everything",
      "Room for error",
      "Wealth is what you do not see",
      "Enough"
    ],
    "calculators": [
      "compound-interest-calculator",
      "sip-calculator",
      "emergency-fund-calculator"
    ],
    "minutes": 4
  },
  "rich-dad-poor-dad-summary": {
    "title": "Rich Dad Poor Dad: summary and lessons",
    "definition": "Rich Dad Poor Dad argues that wealth comes from owning things that pay you, and not from a high salary. Kiyosaki tells it through two father figures who gave him opposite advice about money.",
    "keywords": [
      "Robert T. Kiyosaki, 1997",
      "Assets and liabilities",
      "The rat race",
      "Mind your own business",
      "Work to learn"
    ],
    "calculators": [
      "sip-calculator",
      "net-worth-calculator",
      "rent-vs-buy-calculator"
    ],
    "minutes": 4
  },
  "the-richest-man-in-babylon-summary": {
    "title": "The Richest Man in Babylon: summary and lessons",
    "definition": "The Richest Man in Babylon teaches the basics of money through stories set in an ancient city. Its core rule is to keep at least a tenth of all you earn, and put it to work.",
    "keywords": [
      "George S. Clason, 1926",
      "Pay yourself first",
      "Control your spending",
      "Make gold multiply",
      "Guard against loss"
    ],
    "calculators": [
      "sip-calculator",
      "savings-goal-calculator",
      "debt-payoff-calculator"
    ],
    "minutes": 4
  },
  "your-money-or-your-life-summary": {
    "title": "Your Money or Your Life: summary and lessons",
    "definition": "Your Money or Your Life treats money as something you trade your life energy for. Its nine steps help you to see where the hours go, spend in line with your values, and reach a point where work is a choice.",
    "keywords": [
      "Vicki Robin and Joe Dominguez, 1992",
      "Life energy",
      "Real hourly wage",
      "The fulfilment curve",
      "Crossover point"
    ],
    "calculators": [
      "budget-calculator",
      "fire-calculator",
      "savings-goal-calculator"
    ],
    "minutes": 4
  },
  "the-little-book-of-common-sense-investing-summary": {
    "title": "The Little Book of Common Sense Investing: summary",
    "definition": "This book makes one argument: buy the whole share market through a low-cost index fund, and keep it for ever. Bogle, who founded Vanguard and opened the first index fund for ordinary people, shows with arithmetic why most people cannot do better.",
    "keywords": [
      "John C. Bogle, 2007",
      "Costs compound too",
      "Before costs, a zero-sum game",
      "Performance comes and goes",
      "Stay the course"
    ],
    "calculators": [
      "lumpsum-calculator",
      "sip-calculator",
      "expense-ratio-impact-calculator"
    ],
    "minutes": 4
  },
  "coffee-can-investing-summary": {
    "title": "Coffee Can Investing: summary and lessons",
    "definition": "Coffee Can Investing applies an old American idea to India: buy a small number of consistently good companies, put them away for ten years, and do not touch them.",
    "keywords": [
      "Saurabh Mukherjea, Rakshit Ranjan and Pranab Uniyal, 2018",
      "Consistency",
      "Two filters",
      "Patience",
      "Low cost"
    ],
    "calculators": [
      "cagr-calculator",
      "lumpsum-calculator",
      "inflation-calculator"
    ],
    "minutes": 4
  },
  "one-up-on-wall-street-summary": {
    "title": "One Up on Wall Street: summary and lessons",
    "definition": "One Up on Wall Street says that ordinary people can find great companies before the professionals do, because they see them at work and in shops. But Lynch insists that noticing a product is only the start. The homework comes next.",
    "keywords": [
      "Peter Lynch with John Rothchild, 1989",
      "Invest in what you know",
      "Six types of company",
      "Tenbagger",
      "The two-minute story"
    ],
    "calculators": [
      "cagr-calculator",
      "brokerage-calculator",
      "capital-gains-calculator"
    ],
    "minutes": 4
  },
  "the-intelligent-investor-summary": {
    "title": "The Intelligent Investor: summary and lessons",
    "definition": "The Intelligent Investor teaches value investing: work out what a business is worth, and buy only when the price is well below that. Warren Buffett, who studied under Graham, has called it by far the best book on investing.",
    "keywords": [
      "Benjamin Graham, 1949",
      "Mr Market",
      "Margin of safety",
      "Investor or speculator",
      "Know yourself"
    ],
    "calculators": [
      "cagr-calculator",
      "stock-average-calculator",
      "dividend-yield-calculator"
    ],
    "minutes": 4
  },
  "common-stocks-and-uncommon-profits-summary": {
    "title": "Common Stocks and Uncommon Profits: summary",
    "definition": "Fisher shows how to find companies that can grow for decades, by looking at their people, research and customers and not only at their accounts. If you choose well, he says, the time to sell is almost never.",
    "keywords": [
      "Philip A. Fisher, 1958",
      "Scuttlebutt",
      "Fifteen points",
      "Hold for the long term",
      "Few but well known"
    ],
    "calculators": [
      "cagr-calculator",
      "lumpsum-calculator",
      "capital-gains-calculator"
    ],
    "minutes": 4
  },
  "a-random-walk-down-wall-street-summary": {
    "title": "A Random Walk Down Wall Street: summary and lessons",
    "definition": "Malkiel, an economist at Princeton, argues that share prices move so unpredictably that very few people can beat the market for long. His advice is a mix of low-cost index funds that suits your age.",
    "keywords": [
      "Burton G. Malkiel, 1973",
      "Efficient markets",
      "Castles in the air",
      "Firm foundation",
      "Life-cycle investing"
    ],
    "calculators": [
      "sip-calculator",
      "lumpsum-calculator",
      "mutual-fund-comparison-calculator"
    ],
    "minutes": 4
  },
  "thinking-fast-and-slow-summary": {
    "title": "Thinking, Fast and Slow: summary for investors",
    "definition": "Thinking, Fast and Slow explains how we decide, and why we make the same mistakes again and again. Kahneman, a psychologist, received the Nobel Prize in economics in 2002 for the research behind it, much of it done with Amos Tversky.",
    "keywords": [
      "Daniel Kahneman, 2011",
      "Loss aversion",
      "Anchoring",
      "Availability",
      "Outside view"
    ],
    "calculators": [
      "emergency-fund-calculator",
      "lumpsum-calculator",
      "sip-calculator"
    ],
    "minutes": 4
  }
};
