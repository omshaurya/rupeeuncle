import type { Note } from "../../../types/blog";

export default {
  title: "Should a company raise debt or equity?",
  definition: "A company that needs money can borrow it, which is debt, or sell a part of itself, which is equity. Debt must be repaid with interest. Equity never has to be repaid, but the new owners share in everything for good.",
  analogy: "You need ₹10 lakh for a restaurant. A loan is like hiring a cook: you pay every month, and the kitchen stays yours. Taking a partner is like a marriage: no monthly bill, and half of every good year.",
  how: "Lenders want safety, so they look at steady cash and assets. Investors want growth, so they look at how big it could become. Interest reduces taxable profit, and dividends do not. Most companies use both and look for a balance.",
  types: [
    { name: "Bank loan", text: "Regular repayment, often with security." },
    { name: "Bonds and debentures", text: "Borrowing from many investors." },
    { name: "Equity", text: "Selling shares to investors or the public." },
    { name: "Convertible notes", text: "A loan that can turn into shares later." },
  ],
  example: "A firm needs ₹1 crore and expects a yearly profit of ₹40 lakh before interest. With a loan at 12% it pays ₹12 lakh, and the owner keeps ₹28 lakh before tax. If it sells 40% instead, the owner keeps 60% of ₹40 lakh, or ₹24 lakh. In a bad year with ₹10 lakh of profit, the loan leaves −₹2 lakh and the sale leaves ₹6 lakh.",
  sections: [
    {
      title: "Side by side",
      body: [
        {
          table: [
            ["", "Debt", "Equity"],
            ["Must be repaid?", "Yes, on fixed dates", "No"],
            ["Cost", "Interest, 9% to 18%", "A share of all future profit"],
            ["Control", "Stays with you, with some conditions", "Shared"],
            ["In a bad year", "Can bring you down", "Bends with you"],
            ["Tax", "Interest lowers taxable profit", "Dividends do not"],
            ["Suits", "Steady business with assets", "Fast growth and high risk"],
          ],
        },
      ],
    },
    {
      title: "How much debt is healthy?",
      body: [
        {
          list: [
            "Interest cover: profit before interest divided by interest. Above 3 is comfortable, and below 1.5 is dangerous.",
            "Debt to EBITDA: how many years of operating profit it takes to repay. Above 4 is heavy for most.",
            "Debt to equity: compare it only within an industry. A power plant can carry far more than a software firm.",
          ],
        },
        "Match the length of the loan to what it pays for. Buying a machine that lasts ten years with a loan that is due in one year is one of the most common reasons why sound small firms fail.",
      ],
    },
    {
      title: "Why debt seems cheaper",
      body: [
        "If a company earns 18% on its money and borrows at 11%, the extra 7% goes to the owners. With ₹50 lakh of its own it earns ₹9 lakh. If it borrows another ₹50 lakh, it earns ₹18 lakh, pays ₹5.5 lakh in interest and keeps ₹12.5 lakh: a return of 25%.",
        "If the return drops to 8%, the same firm earns ₹8 lakh, pays ₹5.5 lakh and keeps ₹2.5 lakh: 5%. Without debt it would have been 8%.",
      ],
    },
    {
      title: "Choices for a small business in India",
      body: [
        {
          list: [
            "Mudra loans, now up to ₹20 lakh for those who repaid earlier ones.",
            "CGTMSE: a government guarantee, so that the bank asks for no security.",
            "Invoice discounting on TReDS, to be paid early on bills to large companies.",
            "An overdraft or cash credit for stock.",
            "Friends and family, with a written agreement.",
          ],
        },
      ],
    },
  ],
  story: {
    title: "Kingfisher Airlines: flying on borrowed money",
    body: [
      "Vijay Mallya started Kingfisher Airlines in 2005, with good food and a screen at every seat. It never made a yearly profit. In 2007 it bought the low-cost airline Air Deccan and with it more losses. Then oil passed $140 a barrel, and the crisis of 2008 emptied the planes.",
      "Instead of finding owners willing to share the risk, the airline borrowed from 17 banks. It gave its brand name as security, valued at thousands of crores. In October 2012 it stopped flying, with staff unpaid for months. Banks were owed more than ₹9,000 crore with interest. When they tried to sell the brand, nobody bid.",
      "An airline has high fixed costs and an income that goes up and down with the economy. That is a business for equity. Debt turned a bad year into the end.",
    ],
  },
  watch: [
    "Interest is due even in a month without sales.",
    "A personal guarantee puts your home at risk along with the business.",
    "Selling shares too early is the most expensive money there is, if the company does well.",
  ],
  faqs: [
    { question: "What do lenders look at first?", answer: "Whether your cash flow covers the EMI at least 1.25 to 1.5 times, then your credit record, and then security." },
    { question: "How much of my company should I sell?", answer: "In a first round, founders often sell 10% to 20%. If you sell more than a third early on, there is little left for later rounds." },
    { question: "What is mezzanine finance?", answer: "A mix between the two: a loan that ranks behind the banks, with high interest and often the right to buy shares." },
  ],
  calculators: ["business-loan-calculator", "break-even-calculator", "business-valuation-calculator"],
} satisfies Note;
