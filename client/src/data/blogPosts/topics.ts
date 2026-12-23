export interface Topic {
  slug: string;
  name: string;
  blurb: string;
  /** Which banknote colour the topic uses. See [data-cat] in globals.css. */
  colour: string;
  /** Files in ./notes, in reading order. */
  notes: string[];
}

/** Blog topics in reading order. */
export const TOPICS: Topic[] = [
  {
    slug: "money-basics", name: "Money basics", blurb: "Inflation, compounding, risk and saving.", colour: "banking",
    notes: [
      "what-is-money",
      "how-to-make-a-budget",
      "what-is-inflation",
      "what-is-compound-interest",
      "time-value-of-money",
      "assets-liabilities-and-net-worth",
      "risk-and-diversification",
      "how-to-start-investing",
      "epf-ppf-and-nps",
      "how-to-spot-financial-fraud",
    ],
  },
  {
    slug: "banking", name: "Banking and payments", blurb: "How banks, the RBI and UPI work.", colour: "loans",
    notes: [
      "how-a-bank-works",
      "types-of-bank-accounts",
      "how-upi-and-bank-transfers-work",
      "what-the-rbi-and-repo-rate-do",
      "what-happens-when-a-bank-fails",
      "what-is-an-nbfc",
    ],
  },
  {
    slug: "economy", name: "The economy", blurb: "GDP, the Budget and recessions.", colour: "business",
    notes: [
      "what-is-gdp",
      "what-is-the-union-budget",
      "what-is-a-recession",
    ],
  },
  {
    slug: "stocks", name: "Equity and stocks", blurb: "Owning part of a company.", colour: "investment",
    notes: [
      "what-is-equity",
      "what-are-stocks",
      "how-the-stock-market-works",
      "how-to-buy-your-first-share",
      "what-is-market-capitalisation",
      "how-to-read-financial-statements",
      "how-to-value-a-share",
      "what-is-an-ipo",
      "what-is-a-dividend",
      "bonus-splits-rights-and-buybacks",
      "bull-and-bear-markets",
    ],
  },
  {
    slug: "funds", name: "Mutual funds and ETFs", blurb: "Many investors, one basket.", colour: "personal-finance",
    notes: [
      "what-is-a-mutual-fund",
      "index-funds-and-etfs",
      "how-a-sip-works",
      "how-to-choose-a-mutual-fund",
      "pms-aif-and-hedge-funds",
    ],
  },
  {
    slug: "bonds", name: "Bonds and deposits", blurb: "Lending your money for interest.", colour: "insurance",
    notes: [
      "what-is-a-bond",
      "bond-yields-and-interest-rates",
      "what-is-a-fixed-deposit",
      "post-office-savings-schemes",
    ],
  },
  {
    slug: "loans", name: "Loans and credit", blurb: "Borrowing, and what it costs.", colour: "loans",
    notes: [
      "what-is-a-loan",
      "how-home-loans-work",
      "what-is-a-credit-score",
      "how-credit-cards-work",
      "how-to-get-out-of-debt",
    ],
  },
  {
    slug: "insurance", name: "Insurance", blurb: "Sharing the cost of bad luck.", colour: "tax",
    notes: [
      "what-is-insurance",
      "types-of-life-insurance",
      "how-health-insurance-works",
      "how-motor-insurance-works",
    ],
  },
  {
    slug: "real-estate", name: "Real estate", blurb: "Homes, offices and land.", colour: "business",
    notes: [
      "what-is-real-estate",
      "how-to-buy-property-safely",
      "what-is-a-reit",
    ],
  },
  {
    slug: "commodities", name: "Commodities", blurb: "Gold, oil, grain and metals.", colour: "investment",
    notes: [
      "what-are-commodities",
      "ways-to-invest-in-gold",
      "how-crude-oil-prices-work",
    ],
  },
  {
    slug: "forex", name: "Forex", blurb: "Swapping one currency for another.", colour: "banking",
    notes: [
      "what-is-forex",
      "why-the-rupee-rises-and-falls",
      "sending-money-abroad",
    ],
  },
  {
    slug: "trading", name: "Trading", blurb: "Buying and selling on price moves.", colour: "personal-finance",
    notes: [
      "what-is-trading",
      "types-of-orders",
      "fundamental-vs-technical-analysis",
      "how-to-read-candlestick-charts",
      "margin-leverage-and-short-selling",
      "risk-management-in-trading",
      "futures-and-options",
      "options-explained",
      "what-is-cryptocurrency",
    ],
  },
  {
    slug: "investment-banking", name: "Investment banking", blurb: "How companies raise money and merge.", colour: "tax",
    notes: [
      "what-is-investment-banking",
      "how-companies-are-valued",
      "debt-vs-equity-funding",
      "mergers-and-acquisitions",
      "venture-capital-and-private-equity",
    ],
  },
  {
    slug: "tax", name: "Tax", blurb: "What you owe, and on what.", colour: "loans",
    notes: [
      "how-income-tax-works",
      "how-tds-works",
      "how-to-file-your-income-tax-return",
      "what-is-capital-gains-tax",
      "what-is-gst",
    ],
  },
  {
    slug: "tips", name: "Tips and checklists", blurb: "Investing, insurance, claims and tax.", colour: "insurance",
    notes: [
      "investment-tips",
      "insurance-tips",
      "how-to-make-an-insurance-claim",
      "tax-saving-tips",
    ],
  },
  {
    slug: "books", name: "Finance books", blurb: "The main ideas of 12 well-known books.", colour: "business",
    notes: [
      "lets-talk-money-summary",
      "the-psychology-of-money-summary",
      "rich-dad-poor-dad-summary",
      "the-richest-man-in-babylon-summary",
      "your-money-or-your-life-summary",
      "the-little-book-of-common-sense-investing-summary",
      "coffee-can-investing-summary",
      "one-up-on-wall-street-summary",
      "the-intelligent-investor-summary",
      "common-stocks-and-uncommon-profits-summary",
      "a-random-walk-down-wall-street-summary",
      "thinking-fast-and-slow-summary",
    ],
  },
];

export const topicOf = (slug: string) => TOPICS.find(topic => topic.slug === slug);
