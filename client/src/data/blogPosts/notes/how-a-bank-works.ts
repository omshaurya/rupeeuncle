import type { Note } from "../../../types/blog";

export default {
  title: "How does a bank work?",
  definition: "A bank takes deposits from people who have spare money, lends most of it to people who need money, and earns the difference between the two interest rates.",
  analogy: "A bank is like a shop for money. It buys money from savers at one price and sells it to borrowers at a higher price. The gap pays for the staff, the building, the loans that go bad and the profit.",
  how: "Your deposit is a loan you give to the bank. The bank keeps a part of it as cash and safe bonds, as the RBI requires, and lends the rest. It relies on the fact that not everyone wants their money back on the same day.",
  types: [
    { name: "Public sector bank", text: "Owned mostly by the government, such as SBI." },
    { name: "Private bank", text: "Owned by private shareholders, such as HDFC Bank or ICICI Bank." },
    { name: "Small finance and payments banks", text: "The first lends mainly to small borrowers. The second takes small deposits and cannot lend." },
    { name: "Co-operative and regional rural banks", text: "Serve local members, farmers and small towns." },
  ],
  example: "A bank holds ₹100 crore of deposits and pays 5% on them, or ₹5 crore. It lends ₹75 crore at 10% and puts ₹25 crore in cash and bonds that earn 5% on average. It receives ₹7.5 crore + ₹1.25 crore = ₹8.75 crore. The gap is ₹3.75 crore. Running costs of ₹2 crore and bad loans of ₹0.75 crore leave ₹1 crore of profit.",
  sections: [
    {
      title: "Follow ₹100 through the bank",
      body: [
        {
          steps: [
            "You deposit ₹100. The bank now owes you ₹100.",
            "It puts about ₹3 with the RBI as the cash reserve ratio. This earns nothing.",
            "It puts at least ₹18 into government bonds and other safe assets, as the statutory liquidity ratio.",
            "It can lend the remaining ₹79 or so, and keeps a part of that ready for daily withdrawals.",
            "Borrowers pay interest, the bank pays you, and what is left covers costs and profit.",
          ],
        },
        "The two ratios are set by the RBI and change from time to time. They protect depositors, and they also help the RBI to control how much money is in the economy.",
      ],
    },
    {
      title: "How a bank decides whether to lend to you",
      body: [
        "It asks two questions. Can you repay, and will you? The first depends on your income, your job and the EMIs you already have. The second is judged from your credit score and past record.",
        "Security, such as a house, comes third. It limits the bank’s loss but does not make a bad borrower good. This is also why the rate differs so much: about 8% to 9% for a home loan, 11% to 18% for a personal loan and around 40% on a card.",
      ],
    },
    {
      title: "What else a bank earns from",
      body: [
        {
          list: [
            "Fees on cards, lockers, transfers and accounts that fall below a minimum balance.",
            "Commission for selling insurance and mutual funds.",
            "The margin on foreign currency.",
            "Gains or losses on the bonds it holds.",
          ],
        },
      ],
    },
    {
      title: "When loans go bad",
      body: [
        "If a borrower misses payments for more than 90 days, the loan is called a non-performing asset, or NPA. The bank must set money aside for the likely loss, and that reduces its profit.",
        "To check a bank’s health, look at three numbers in its results: gross NPA as a share of loans (lower is better), the capital adequacy ratio (the owners’ own cushion, which should be comfortably above the required minimum) and CASA, the share of deposits in current and savings accounts, which are the cheapest money a bank can have.",
      ],
    },
  ],
  story: {
    title: "Silicon Valley Bank: gone in two days",
    body: [
      "Silicon Valley Bank in California had grown quickly on deposits from technology companies. It put much of the money into long-term bonds when rates were very low. When rates rose in 2022, those bonds lost value.",
      "In March 2023 it sold some at a loss and tried to raise money. Customers panicked. On 9 March they asked for $42 billion in one day, mostly from their phones. The next day regulators closed the bank. It was the 16th largest in the United States.",
      "The bank had not been robbed, and most of its bonds would have been repaid in full, years later. It failed because it had promised people their money at once while holding assets that needed time. Every bank carries this risk. That is why deposit insurance, reserves and central banks exist.",
    ],
  },
  watch: [
    "Bank staff have sales targets. A “special deposit” may turn out to be an insurance policy, so read what you sign.",
    "A higher deposit rate can be a sign that a bank finds it hard to attract money.",
    "Deposit insurance covers ₹5 lakh per person in each bank, including interest.",
  ],
  faqs: [
    { question: "Is my money really in the bank?", answer: "A small part is there as cash. The rest is in loans and bonds. Your account is the bank’s promise to pay you whenever you ask." },
    { question: "Why does a bank pay me 3% and charge others 9%?", answer: "A part of deposits earns little or nothing, some loans are never repaid, and branches cost money. What finally remains as profit is often about 1% of the bank’s total assets." },
    { question: "What is the difference between a bank and an NBFC?", answer: "An NBFC lends money too, but it cannot offer savings accounts or cheques, and its deposits, if it takes any, are not covered by deposit insurance." },
  ],
  calculators: ["savings-interest-calculator", "fd-calculator", "emi-calculator"],
} satisfies Note;
