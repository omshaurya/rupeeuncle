import type { Note } from "../../../types/blog";

export default {
  title: "How do you get out of debt?",
  definition: "Getting out of debt means stopping new borrowing, listing what you owe, and paying one loan down fast while keeping up the minimum on the others. With a plan it takes months or a few years, and not a lifetime.",
  analogy: "Debt is like a boat with several leaks. Scooping out water helps, but first you must stop making holes. Then you plug one leak at a time, and each plug leaves you a free hand for the next.",
  how: "List every debt with its balance, rate and minimum payment. Find extra money in your budget. Put all the extra on one debt until it is gone, then move that whole payment to the next. The payments grow like a snowball.",
  types: [
    { name: "Avalanche", text: "Highest interest rate first. It costs the least." },
    { name: "Snowball", text: "Smallest balance first. Quick wins keep you going." },
    { name: "Consolidation", text: "One cheaper loan replaces several costly ones." },
    { name: "Settlement", text: "Paying less than you owe. A last step that harms your record." },
  ],
  example: "You owe ₹40,000 on a card at 42% and ₹1,20,000 on a loan at 14%, and can pay ₹15,000 a month. The card costs ₹1,400 a month in interest, and the loan also ₹1,400, although it is three times as large. Each ₹1,000 paid on the card saves three times as much as on the loan.",
  sections: [
    {
      title: "Step one: see all of it",
      body: [
        {
          table: [
            ["Debt", "Balance", "Rate", "Minimum", "Order"],
            ["Credit card", "₹80,000", "42%", "₹4,000", "1"],
            ["Personal loan", "₹1,50,000", "15%", "₹5,200", "2"],
            ["Two-wheeler", "₹40,000", "11%", "₹2,000", "3"],
            ["Home loan", "₹25,00,000", "8.5%", "₹21,700", "Last"],
          ],
        },
        "Include money owed to family and shops. Most people find that the total is different from what they feared, and a number on paper is easier to fight than a feeling.",
      ],
    },
    {
      title: "Step two: find the extra",
      body: [
        {
          list: [
            "Pause new investments except EPF, because no fund reliably earns 42%.",
            "Use a bonus, a tax refund or unused gold.",
            "Sell what you do not use.",
            "Cut the two or three largest costs for a year, such as moving to a cheaper home or giving up a second car.",
            "Take on extra work for a fixed time, with an end date.",
          ],
        },
        "Keep a small emergency fund of ₹20,000 to ₹50,000 even while you repay. Without it, the next repair goes straight back on the card.",
      ],
    },
    {
      title: "Step three: attack in order",
      body: [
        "In the table above the minimums on the first three debts are ₹11,200. Suppose you can pay ₹20,000 in all. The extra ₹8,800 goes to the card, which makes ₹12,800 a month, and it is gone in about eight months. Then the full ₹12,800 joins the ₹5,200 on the personal loan, and so on.",
        "The avalanche saves the most money. If you have given up before, use the snowball and clear the two-wheeler first. The best method is the one you finish.",
      ],
    },
    {
      title: "Step four: talk to lenders",
      body: [
        "If you really cannot pay, write before you miss an EMI. Ask for a longer term, a pause or a lower rate, and get the answer in writing. Banks would rather change a loan than chase it.",
        "Recovery agents may call only between 8 am and 7 pm. They may not threaten you, shame you or talk to your neighbours about it. Record what happens and complain.",
      ],
    },
    {
      title: "Step five: stay out",
      body: [
        {
          steps: [
            "Keep one card, on automatic full payment.",
            "Send the old EMI amount to savings from the month the debt ends. You are already used to living without it.",
            "Wait 48 hours before any purchase above ₹5,000.",
          ],
        },
      ],
    },
  ],
  story: {
    title: "From five loans to none in 26 months (an illustration)",
    body: [
      "Kavita earned ₹55,000 a month and owed ₹3.6 lakh on two cards, two app loans and a personal loan. EMIs took ₹24,000 and the balances hardly moved.",
      "She told her family, which she says was harder than the money. She took one loan of ₹3.6 lakh from her bank at 14.5% to clear the rest, with an EMI of about ₹12,400 for three years. She went on paying more than the EMI whenever she could, put in two bonuses, and finished in 26 months.",
      "Two things made it work. The rate fell from about 38% to 14.5%, and the cards were cut up on the day the new loan arrived. People who consolidate and keep the cards often end up with both debts.",
    ],
  },
  watch: [
    "Never take a new loan to pay the EMI of an old one, unless it replaces the old one at a lower rate.",
    "Be careful with companies that promise to “settle” your debt for an upfront fee.",
    "Do not empty your PF or sell the home before you have spoken to the lenders.",
  ],
  faqs: [
    { question: "Should I use my savings to clear debt?", answer: "Mostly yes, if the debt costs more than the savings earn. Keep a small emergency fund." },
    { question: "Can I go to jail for not paying a loan?", answer: "Not for being unable to pay. It is a civil matter. A bounced cheque or fraud is different and can lead to a criminal case." },
    { question: "Is it worth taking a gold loan to pay a credit card?", answer: "It can be. The rate may be 10% to 15% instead of 42%. But then you must repay on time, or you lose the gold." },
  ],
  calculators: ["debt-payoff-calculator", "credit-card-payoff-calculator", "budget-calculator"],
} satisfies Note;
