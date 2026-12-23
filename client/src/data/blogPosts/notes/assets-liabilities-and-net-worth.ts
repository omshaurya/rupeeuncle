import type { Note } from "../../../types/blog";

export default {
  title: "What are assets, liabilities and net worth?",
  definition: "Assets are things you own that have value. Liabilities are what you owe. Net worth is the first minus the second.",
  analogy: "Your finances are a bathtub. Income is the tap, spending is the drain, and net worth is how much water is in the tub right now.",
  how: "List what you own at today’s selling price, then subtract every loan and card balance. Do it once a year. The direction matters more than the number.",
  types: [
    { name: "Liquid assets", text: "Cash and savings you can use today." },
    { name: "Long-term assets", text: "A home, shares, EPF or PPF." },
    { name: "Short-term liabilities", text: "Card bills and small loans." },
    { name: "Long-term liabilities", text: "A home or education loan." },
  ],
  example: "You own a home worth ₹60 lakh, investments of ₹8 lakh and ₹2 lakh in the bank. You owe ₹35 lakh on the home and ₹1 lakh on a card. Your net worth is ₹70 lakh − ₹36 lakh, or ₹34 lakh.",
  sections: [
    {
      title: "Work out yours in 15 minutes",
      body: [
        {
          steps: [
            "List everything you own at the price it would fetch today: bank balance, deposits, EPF, funds, shares, gold, property, vehicle.",
            "List everything you owe: home, car, personal and education loans, card balances, money borrowed from family.",
            "Subtract the second from the first.",
            "Save the sheet with the date, and repeat it on the same day each year.",
          ],
        },
        "Leave out furniture, clothes and gadgets. Count jewellery at its gold value, without making charges.",
      ],
    },
    {
      title: "Things that pay you, and things you pay for",
      body: [
        "A second way to look at your list is to ask which items bring money in and which take money out. A rented flat, a deposit or a share pays you. A car, a boat and an empty second home cost you every month, even though accountants call them assets.",
        "You need some of the second kind to live. The trouble begins when raises all go into bigger cars and homes, and none into things that pay.",
      ],
    },
    {
      title: "How are you doing for your age?",
      body: [
        "There is no official target, but a rough guide helps. Some planners suggest savings equal to one year’s income by 30, three years’ income by 40, six by 50 and about ten by 60. If you are behind, you are in large company. The useful number is how much it grew since last year.",
      ],
    },
    {
      title: "Three ratios to watch",
      body: [
        {
          list: [
            "Debt to assets: what you owe divided by what you own. Aim to bring it below 50%, and to zero by retirement.",
            "EMIs to income: keep all EMIs together below about 40% of take-home pay.",
            "Liquid assets to monthly expenses: three to six months is a good cushion.",
          ],
        },
      ],
    },
  ],
  story: {
    title: "Mike Tyson: rich income, no net worth",
    body: [
      "The boxer Mike Tyson is reported to have earned more than $300 million during his career. In 2003 he filed for bankruptcy with debts of about $23 million. The money had gone on houses, cars, jewellery, tigers, advisers and legal costs.",
      "Compare a school teacher who saves ₹10,000 a month for 30 years at 8% and retires with around ₹1.5 crore and no loans. The boxer had the income. The teacher has the wealth. Income is how fast water flows into the tub, and net worth is what stays there.",
    ],
  },
  watch: [
    "A high salary is not the same as a high net worth.",
    "Cars and phones lose value quickly, so count what they would sell for today.",
    "Someone starting work with an education loan may be below zero. That is common.",
  ],
  faqs: [
    { question: "Should I include my home?", answer: "Yes, with its loan on the other side. But since you must live somewhere, also work out your net worth without it. That second number tells you what could pay for retirement." },
    { question: "Is a car an asset or a liability?", answer: "It is an asset that loses value. Count it at its resale price, which may fall by half in about four or five years." },
    { question: "Is it bad to have a negative net worth?", answer: "Not if the debt is for education that raises your income. It is a warning sign if the debt came from spending." },
  ],
  calculators: ["net-worth-calculator", "budget-calculator"],
} satisfies Note;
