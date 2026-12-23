import type { Note } from "../../../types/blog";

export default {
  title: "What is a credit score?",
  definition: "A credit score is a number, usually from 300 to 900, that shows how reliably you have repaid loans and cards. Higher is better.",
  analogy: "It is your school report card for borrowing. Lenders who have never met you read it before they decide.",
  how: "Banks report your repayments to credit bureaus. The bureaus turn that record into a score. Many lenders look for about 750 or more for their best rates, though each sets its own bar.",
  types: [
    { name: "Payment history", text: "Whether you pay on time. This matters most." },
    { name: "Credit use", text: "How much of your card limit you use." },
    { name: "Credit age", text: "How long you have had loans or cards." },
    { name: "New applications", text: "Many requests in a short time can lower the score." },
  ],
  example: "Your card limit is ₹1,00,000 and your bill is ₹80,000, so you use 80%. Paying part of it before the bill is made, so that it shows ₹25,000, brings that down to 25%.",
  sections: [
    {
      title: "How lenders read the number",
      body: [
        {
          table: [
            ["Score", "What it usually means"],
            ["800 to 900", "Excellent. You can bargain on the rate"],
            ["750 to 799", "Good. Most lenders say yes"],
            ["700 to 749", "Fair. Approved, perhaps at a higher rate"],
            ["600 to 699", "Weak. Fewer offers and more questions"],
            ["Below 600", "Usually refused"],
            ["NA or NH", "No history yet"],
          ],
        },
        "Four bureaus work in India: TransUnion CIBIL, Experian, Equifax and CRIF High Mark. Each has its own formula, so your scores will differ a little.",
      ],
    },
    {
      title: "What a better score is worth",
      body: [
        "On ₹50 lakh for 20 years, 8.5% costs ₹43,391 a month and 9.25% costs ₹45,793. The difference is ₹2,402 a month, or about ₹5.8 lakh over the loan. Few things you do for free pay as well as keeping a clean record.",
      ],
    },
    {
      title: "Building one from nothing",
      body: [
        {
          steps: [
            "Get one basic credit card. If banks refuse, take one against a fixed deposit of ₹10,000 to ₹25,000.",
            "Use it for a small regular bill, such as your phone.",
            "Set up automatic payment of the full amount.",
            "Wait. After about six months you will have a score.",
            "Do not close this card later. Its age helps you.",
          ],
        },
      ],
    },
    {
      title: "Repairing a damaged one",
      body: [
        {
          steps: [
            "Download your report from each bureau and dispute mistakes. The bureau and lender normally have 30 days to correct them, and must pay you ₹100 for each day after that.",
            "Pay all overdue amounts, the newest first.",
            "Bring card use below 30% of the limit.",
            "Stop applying for new credit for six months.",
            "Ask for a “no dues” letter for every closed loan, and check that the report says “closed” and not “settled”.",
          ],
        },
        "Late payments stay visible for years, but matter less as they age. Expect a clear improvement after 6 to 12 months of clean payments.",
      ],
    },
  ],
  story: {
    title: "The forgotten ₹590 (an illustration)",
    body: [
      "Sunil stopped using a credit card and thought that it was closed. The bank charged a yearly fee of ₹500 plus GST, or ₹590. The letters went to an old address. A year later, with late fees, the bank reported the account as more than 90 days overdue.",
      "When Sunil applied for a home loan, the score was 640 and the application was refused. Paying the bill took five minutes. Rebuilding the score took ten months, and the flat was sold to someone else.",
      "Reports now move faster. Since January 2025 lenders must update the bureaus at least twice a month. A mistake shows up sooner, and so does a repair. Always ask for a written closure letter for any card.",
    ],
  },
  watch: [
    "Checking your own score does not lower it.",
    "You can get one free full report a year from each bureau. Read it for mistakes.",
    "“Settling” a loan for less than you owe stays on your record and hurts.",
  ],
  faqs: [
    { question: "Does my salary affect my score?", answer: "No. The score looks only at credit. Lenders look at your salary separately." },
    { question: "Does being a guarantor matter?", answer: "Yes. If the borrower does not pay, it appears on your record and you must pay. Agree only if you could repay the loan yourself." },
    { question: "Will closing a card help?", answer: "Often it hurts, because your total limit falls and your average account age drops. Close it only if it has a yearly fee you do not want to pay." },
  ],
  calculators: ["loan-eligibility-calculator", "debt-payoff-calculator"],
} satisfies Note;
