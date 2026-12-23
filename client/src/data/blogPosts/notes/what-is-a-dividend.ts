import type { Note } from "../../../types/blog";

export default {
  title: "What is a dividend?",
  definition: "A dividend is a part of a company’s profit that it pays out to its shareholders.",
  analogy: "A share is like a cow. You can sell it one day for more than you paid, and until then the dividend is the milk.",
  how: "The board declares an amount per share and a record date. If you hold the share by that date, the money goes to your bank account. The share price usually drops by about the same amount when the right to the dividend ends.",
  types: [
    { name: "Interim dividend", text: "Paid during the financial year." },
    { name: "Final dividend", text: "Paid after the year ends, once shareholders approve it." },
    { name: "Special dividend", text: "A one-time payment, often after selling a business." },
    { name: "Bonus shares", text: "Extra shares instead of cash. Your share of the company stays the same." },
  ],
  example: "You hold 200 shares bought at ₹400. The company pays ₹12 a share, so you receive ₹2,400. The dividend yield on your cost is 12 ÷ 400, or 3%.",
  sections: [
    {
      title: "Four dates to know",
      body: [
        {
          list: [
            "Declaration date: the board announces the amount.",
            "Record date: you must be on the list of shareholders on this day.",
            "Ex-dividend date: from this day a buyer does not get the dividend. In India it is usually the same as the record date, so you must buy at least one working day earlier.",
            "Payment date: the money reaches your bank, within 30 days of being declared.",
          ],
        },
        "Buying just before the ex-date to collect the dividend rarely works. A share at ₹400 that pays ₹12 tends to open near ₹388, and you owe tax on the ₹12.",
      ],
    },
    {
      title: "Yield and payout ratio",
      body: [
        "Dividend yield is the yearly dividend divided by the share price. A share at ₹300 that pays ₹9 yields 3%. If the price drops to ₹150 and the dividend has not been cut yet, the yield shows 6%. The share did not become more generous. The market is expecting trouble.",
        "The payout ratio is the share of profit paid out. A company that earns ₹20 a share and pays ₹8 has a ratio of 40%. Above 100% it is paying more than it earns, which cannot go on for long.",
      ],
    },
    {
      title: "Dividend or growth?",
      body: [
        "A company has five things it can do with profit: invest in the business, buy another company, repay debt, pay a dividend or buy back its shares. If it can earn 20% on new projects, you are better off when it keeps the money. If it can earn only 5%, it should hand the cash to you.",
        "This is why young companies often pay nothing and older ones in power, tobacco or oil pay a lot. Neither is better by itself.",
      ],
    },
  ],
  story: {
    title: "Vedanta: the year of the giant dividend",
    body: [
      "In the financial year 2022–23 the mining company Vedanta declared dividends of ₹101.50 a share. On a price of around ₹400 at the start of that year, the yield was about 25%, far above any deposit.",
      "Yet the share price ended the year roughly a third lower. Part of the fall simply reflected the cash that had left the company. Investors were also worried about the debt of its parent, which received most of the dividends. Add the price change and the tax to the dividend before you call it a good return.",
    ],
  },
  watch: [
    "Dividends are not guaranteed and can stop at any time.",
    "They are added to your income and taxed at your slab rate.",
    "A very high yield can mean the price has fallen because of trouble.",
  ],
  faqs: [
    { question: "How are dividends taxed?", answer: "They are added to your income and taxed at your slab rate. The company deducts 10% as TDS if it pays you more than ₹10,000 in the year. You can claim that back or set it off when you file." },
    { question: "Are bonus shares free money?", answer: "No. In a 1:1 bonus you have twice as many shares, each worth about half as much. Your part of the company does not change." },
    { question: "Can I live on dividends?", answer: "Some people do, but it takes a large sum. At a 2% yield, ₹1 crore pays about ₹2 lakh a year before tax. Many retirees use a mix of deposits and planned withdrawals instead." },
  ],
  calculators: ["dividend-yield-calculator"],
} satisfies Note;
