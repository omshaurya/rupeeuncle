import type { Note } from "../../../types/blog";

export default {
  title: "How do you read a company’s financial statements?",
  definition: "Every company publishes three main statements. The profit and loss account shows what it earned, the balance sheet shows what it owns and owes, and the cash flow statement shows where the money really went.",
  analogy: "Think of a doctor’s visit. The profit and loss account is your performance in a race, the balance sheet is your body on the scale today, and the cash flow is your pulse. A runner can post a good time and still have a dangerous pulse.",
  how: "Companies release results every quarter and an audited annual report once a year. Start with the cash flow statement, compare it with the profit, then look at the debt. Always read at least five years side by side, because one year can mislead.",
  types: [
    { name: "Profit and loss account", text: "Sales, costs and profit over a period." },
    { name: "Balance sheet", text: "Assets, debts and equity on one day." },
    { name: "Cash flow statement", text: "Cash from operations, investing and financing." },
    { name: "Notes to the accounts", text: "The small print: how numbers were worked out, legal cases and dealings with related companies." },
  ],
  example: "A company reports sales of ₹500 crore and net profit of ₹50 crore, a margin of 10%. Its equity is ₹250 crore, so its return on equity is 20%. But cash from operations is only ₹5 crore, because customers have not paid. The profit is real only if they do.",
  sections: [
    {
      title: "The profit and loss account, line by line",
      body: [
        {
          table: [
            ["Line", "Amount", "What it tells you"],
            ["Revenue", "₹500 crore", "What customers were billed"],
            ["Raw materials and wages", "₹400 crore", "The cost of making it"],
            ["EBITDA", "₹100 crore", "Profit from running the business"],
            ["Depreciation", "₹20 crore", "The yearly wear on machines"],
            ["Interest", "₹13 crore", "The cost of debt"],
            ["Tax", "₹17 crore", "The government’s share"],
            ["Net profit", "₹50 crore", "What is left for owners"],
          ],
        },
        "Check whether sales and profit grow together. If sales double and profit stands still, the company is buying growth with discounts. If profit jumps because of “other income”, it may have sold land once.",
      ],
    },
    {
      title: "The balance sheet: can it survive a bad year?",
      body: [
        {
          list: [
            "Debt to equity: total debt divided by equity. Below 1 is comfortable for most businesses. Banks are different.",
            "Current ratio: what it will collect within a year divided by what it must pay within a year. Below 1 needs an explanation.",
            "Receivables: money owed by customers. If this grows faster than sales, customers are paying late, or the sales are doubtful.",
            "Inventory: unsold goods. A pile that keeps growing may have to be sold at a loss.",
          ],
        },
      ],
    },
    {
      title: "The cash flow statement: is the profit real?",
      body: [
        "Add up five years of net profit and five years of cash from operations. In a healthy business the two totals are close. If cash is far below profit year after year, find out why before you buy.",
        "Then subtract what it spends on buildings and machines. What remains is free cash flow. This is the money that can pay dividends, clear debt or buy other businesses.",
      ],
    },
    {
      title: "Five ratios worth remembering",
      body: [
        {
          list: [
            "Net margin: net profit divided by sales.",
            "Return on equity: net profit divided by equity. Above 15% for many years is good, if debt is low.",
            "Return on capital employed: operating profit divided by equity plus debt. It is harder to flatter with borrowing.",
            "Interest cover: operating profit divided by interest. Below 2 is thin.",
            "Earnings per share: net profit divided by the number of shares.",
          ],
        },
      ],
    },
  ],
  story: {
    title: "Satyam: the cash that did not exist",
    body: [
      "Satyam Computer Services was one of India’s largest software exporters and had won awards for good governance. On 7 January 2009 its chairman, Ramalinga Raju, admitted that the accounts had been falsified for years, by a figure of about ₹7,000 crore. The shares had traded as high as ₹544 in 2008. Two days after the letter they touched ₹6.30.",
      "There were signs. The company said it held thousands of crores in the bank, yet it earned oddly little interest on it and still borrowed. It also tried to buy two companies owned by the chairman’s family. A few minutes with the balance sheet and the notes raised questions that the profit figure hid.",
    ],
    source: { name: "Wikipedia: Satyam scandal", url: "https://en.wikipedia.org/wiki/Satyam_scandal" },
  },
  watch: [
    "Profit that never turns into cash is the clearest warning sign.",
    "Read the auditor’s report. Words such as “qualified opinion” mean the auditor disagrees with something.",
    "Watch dealings with companies owned by the promoters.",
  ],
  faqs: [
    { question: "Where do I find these statements for free?", answer: "On the company’s website under “Investors”, and on the NSE and BSE websites. The annual report has everything, including the notes." },
    { question: "What is the difference between standalone and consolidated?", answer: "Standalone covers only the parent company. Consolidated adds its subsidiaries. Use consolidated figures for most decisions." },
    { question: "Do I need to be an accountant?", answer: "No. School arithmetic and patience are enough for a first check. Its purpose is to find reasons not to buy." },
  ],
  calculators: ["profit-margin-calculator", "roi-calculator", "business-valuation-calculator"],
} satisfies Note;
