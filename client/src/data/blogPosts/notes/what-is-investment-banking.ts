import type { Note } from "../../../types/blog";

export default {
  title: "What is investment banking?",
  definition: "Investment banks help companies and governments raise large sums of money and buy, sell or merge businesses. They do not take deposits from the public for this work.",
  analogy: "An ordinary bank is a shop where you keep and borrow money. An investment bank is more like a wedding planner for companies. It finds the match, agrees the terms and brings the guests.",
  how: "The bank studies the company, suggests a price, prepares the documents and finds investors or a buyer. It earns a fee, often a percentage of the deal. In India, firms that manage public issues must register with SEBI as merchant bankers.",
  types: [
    { name: "Capital raising", text: "Selling new shares or bonds for a company, as in an IPO." },
    { name: "Mergers and acquisitions", text: "Advice on buying, selling or joining companies." },
    { name: "Sales, trading and research", text: "Dealing in securities for large investors and studying companies." },
    { name: "Restructuring", text: "Helping a company that cannot pay its debts." },
  ],
  example: "A company raises ₹500 crore through an IPO and pays its bankers 2%. The fee is ₹10 crore, shared among the banks that ran the sale.",
  sections: [
    {
      title: "The parts of an investment bank",
      body: [
        {
          list: [
            "Corporate finance: advises companies on raising money and on buying or selling businesses.",
            "Capital markets: prices and sells new shares and bonds.",
            "Sales and trading: deals with funds and insurers.",
            "Research: writes reports on companies.",
            "Risk and compliance: makes sure that the bank survives and follows the law.",
          ],
        },
        "The first two know secrets that could move prices. The others must not hear them. The barrier between them is called a Chinese wall, and breaking it is a crime.",
      ],
    },
    {
      title: "How a deal is made",
      body: [
        {
          steps: [
            "Pitch: several banks present their ideas and compete for the job.",
            "Mandate: the company chooses one or more and signs a contract.",
            "Due diligence: lawyers, accountants and bankers check every claim.",
            "Valuation: they work out a range of prices.",
            "Marketing: they present the company to large investors. This is the roadshow.",
            "Pricing and closing: the price is fixed and the money moves.",
          ],
        },
        "An IPO takes six months to a year. A sale of a company can take as long.",
      ],
    },
    {
      title: "Underwriting, or who takes the risk",
      body: [
        "In a “firm” deal the bank promises to buy whatever shares are left unsold. If nobody wants them, it loses money, so its fee is higher. In a “best efforts” deal it only promises to try. In Indian IPOs a large part of the shares is offered to big institutions first, and that lowers the risk.",
      ],
    },
    {
      title: "Commercial and investment banks",
      body: [
        {
          table: [
            ["", "Commercial bank", "Investment bank"],
            ["Customers", "Everyone", "Companies, governments, funds"],
            ["Money from", "Deposits", "Its own capital and investors"],
            ["Earns", "Interest margin", "Fees and trading profit"],
            ["Main risk", "Loans that go bad", "Deals that fail, markets that turn"],
            ["Regulator in India", "RBI", "SEBI"],
          ],
        },
        "Large groups such as Kotak, ICICI and JPMorgan do both, in separate companies.",
      ],
    },
  ],
  story: {
    title: "LIC: selling a part of India’s largest insurer",
    body: [
      "In May 2022 the government sold 3.5% of LIC to the public for about ₹20,500 crore. It needed ten investment banks. First, experts had to work out what the company was worth, which for an insurer means estimating profits on policies that run for decades.",
      "The plan had been to sell more and at a higher price. Then the war in Ukraine began and markets fell. The bankers advised a smaller sale at ₹949 a share. Millions of small investors and policyholders applied.",
      "On the first day the share closed about 8% lower, and it took more than a year and a half to return to the issue price. The bankers had judged correctly how much could be sold. For the buyers it was a reminder that a bank in an IPO works for the seller.",
    ],
  },
  watch: [
    "Research from a bank that is selling the same shares may not be neutral.",
    "Do not confuse it with retail banking or with a personal investment adviser.",
    "Entry-level jobs are known for long hours. Typical routes are a CA, an MBA or the CFA programme.",
  ],
  faqs: [
    { question: "How much do investment bankers earn?", answer: "In India, first-year analysts at large firms often earn ₹12 lakh to ₹30 lakh, with bonuses that vary widely. Weeks of 70 to 90 hours are common." },
    { question: "What should I study to become one?", answer: "Commerce, economics or engineering, followed by a CA, an MBA from a leading school or the CFA charter. Strong Excel, accounting and writing matter as much as the degree." },
    { question: "What is a boutique investment bank?", answer: "A small firm that gives advice on deals, usually in one industry, and does not trade or lend." },
  ],
  calculators: ["business-valuation-calculator", "present-value-calculator"],
} satisfies Note;
