import type { Note } from "../../../types/blog";

export default {
  title: "What is a fixed deposit?",
  definition: "A fixed deposit, or FD, is money you leave with a bank for a set time at an interest rate that does not change.",
  analogy: "It is like planting a tree that you promise not to touch for five years. You know in advance how tall it will be, but you lose some fruit if you dig it up early.",
  how: "You pick an amount and a period. Most banks add interest every quarter. You can take it at the end, or have it paid out monthly or quarterly.",
  types: [
    { name: "Cumulative FD", text: "Interest is added to the deposit and paid at the end." },
    { name: "Non-cumulative FD", text: "Interest is paid out regularly. Good for income." },
    { name: "Tax-saver FD", text: "Locked for five years. Counts towards Section 80C in the old regime." },
    { name: "Recurring deposit", text: "The same idea with a fixed amount every month." },
  ],
  example: "₹1,00,000 at 7% for five years, with interest added quarterly, becomes ₹1,41,478. In the 30% tax slab, you would pay tax on the ₹41,478 of interest.",
  sections: [
    {
      title: "Cumulative or paid out?",
      body: [
        "₹10 lakh at 7% for five years grows to ₹14,14,778 if the interest stays in. If you take it every quarter, you get ₹17,500 each time, and ₹10 lakh back at the end. The first suits someone who is still working. The second suits someone who lives on it.",
        "If the interest is paid monthly, the bank gives slightly less than one-twelfth, because you receive it earlier.",
      ],
    },
    {
      title: "After tax and inflation",
      body: [
        {
          table: [
            ["Your slab", "Rate after tax on 7%", "Real return at 5% inflation"],
            ["Nil", "7.0%", "1.9%"],
            ["5%", "6.6%", "1.6%"],
            ["20%", "5.5%", "0.5%"],
            ["30%", "4.8%", "−0.2%"],
          ],
        },
        "So an FD protects your money, and does not make you richer if you pay high tax. It is still the right place for an emergency fund and for money you need in one to three years.",
      ],
    },
    {
      title: "The ladder: safety with access",
      body: [
        "Do not put ₹5 lakh into a single five-year FD. Make five FDs of ₹1 lakh each for one, two, three, four and five years. Each year one matures. If you need cash, take that one. If you do not, renew it for five years.",
        "After four years all your money earns the five-year rate, and yet a fifth is free every year. If rates change, you are never fully right and never fully wrong.",
      ],
    },
    {
      title: "TDS and Form 121",
      body: [
        "If your interest from one bank passes ₹50,000 in a tax year, or ₹1 lakh for people of 60 and above, the bank deducts 10%. This is only an advance on your tax. If your total tax is zero, give the bank Form 121 in April, which has replaced Forms 15G and 15H, and nothing is deducted.",
        "If you break an FD early, banks usually pay the rate for the time you actually stayed, minus about 0.5% to 1%.",
      ],
    },
  ],
  story: {
    title: "2020–21: earning less than prices rose",
    body: [
      "In 2020 the RBI cut rates sharply to help the economy. SBI’s rate for deposits of five years and more fell to 5.4%. In that financial year consumer prices rose by about 6.2% on average.",
      "A retired person with ₹20 lakh who renewed a deposit at 5.4% earned ₹1,08,000 a year, against ₹1,60,000 at the 8% common some years before. Income dropped by a third while bills went up. This is called reinvestment risk, and it is the hidden risk of “safe” deposits. A ladder softens it, because only a part renews in a bad year.",
    ],
  },
  watch: [
    "Deposit insurance covers up to ₹5 lakh per person in each bank, including interest.",
    "Interest is taxed at your slab rate even if you have not received it yet.",
    "Company deposits are not covered by deposit insurance.",
  ],
  faqs: [
    { question: "Is an FD in a small bank safe?", answer: "Up to ₹5 lakh, including interest, it is insured. Above that you depend on the bank’s health." },
    { question: "Can I take a loan against my FD?", answer: "Yes. Banks lend up to about 90% of it at one or two points above the FD rate. For a short need this is often cheaper than breaking it." },
    { question: "Is a debt fund better than an FD?", answer: "It can be more flexible, since you pay tax only when you sell. But returns are not fixed and a loss is possible. Units bought since April 2023 have lost their old tax advantage." },
  ],
  calculators: ["fd-calculator", "rd-calculator", "nsc-calculator"],
} satisfies Note;
