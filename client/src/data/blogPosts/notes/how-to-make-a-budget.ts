import type { Note } from "../../../types/blog";

export default {
  title: "How do you make a budget that works?",
  definition: "A budget is a plan for your money, made before you spend it. It tells you how much can go to needs, wants and savings each month.",
  analogy: "A budget is a map for a road trip. It does not stop you from driving. It stops you from running out of petrol halfway.",
  how: "Write down your take-home income and every expense for a month. Sort them into needs, wants and savings. Move the savings out on the day you are paid, so that you live on the rest, and adjust the plan each month.",
  types: [
    { name: "50/30/20 rule", text: "Half for needs, 30% for wants and 20% for savings." },
    { name: "Zero-based budget", text: "Every rupee gets a job until nothing is left over." },
    { name: "Envelope method", text: "A fixed amount for each type of spending. When it is gone, you stop." },
    { name: "Pay yourself first", text: "Savings leave on payday. Spend the rest without counting." },
  ],
  example: "Take-home pay is ₹60,000. Under the 50/30/20 rule, ₹30,000 is for rent, food, bills and EMIs, ₹18,000 is for eating out, shopping and travel, and ₹12,000 is saved. In a year that is ₹1,44,000 saved before any return.",
  sections: [
    {
      title: "Build one in an evening",
      body: [
        {
          steps: [
            "Download three months of bank and card statements.",
            "Mark every line as a need, a want or a saving. A need is something you would still pay for if you lost your job.",
            "Add up each group and divide by your take-home pay.",
            "Choose one or two costs to cut. Large ones such as rent, car and loans matter more than tea.",
            "Set up automatic transfers for the day after payday.",
            "Check it for ten minutes on the same day every month.",
          ],
        },
      ],
    },
    {
      title: "When 50/30/20 does not fit",
      body: [
        "In a big city, rent alone can take 40% of a starting salary. Then use 65/20/15 for now, and give half of every raise to savings until you reach 20% or more. If you earn a lot, 50% for needs is far too generous.",
        {
          table: [
            ["Take-home", "Needs", "Wants", "Savings"],
            ["₹30,000", "₹19,500 (65%)", "₹6,000 (20%)", "₹4,500 (15%)"],
            ["₹60,000", "₹30,000 (50%)", "₹18,000 (30%)", "₹12,000 (20%)"],
            ["₹1,50,000", "₹60,000 (40%)", "₹37,500 (25%)", "₹52,500 (35%)"],
          ],
        },
      ],
    },
    {
      title: "Where savings should go, in order",
      body: [
        {
          steps: [
            "One month of expenses in the bank.",
            "Health insurance, and term insurance if someone depends on you.",
            "Costly debt, starting with credit cards.",
            "Three to six months of expenses as an emergency fund.",
            "Long-term goals such as retirement and a home.",
          ],
        },
      ],
    },
    {
      title: "If your income is irregular",
      body: [
        "Freelancers and shop owners can use their lowest month of the past year as the budget. In better months, move the extra to a separate account and pay yourself the same “salary” each month from it. Keep a separate account for tax, because nobody deducts it for you.",
      ],
    },
  ],
  story: {
    title: "A family finds ₹9,000 a month (an illustration)",
    body: [
      "Take a couple in Pune who bring home ₹85,000 and save almost nothing. Three months of statements show seven streaming and app subscriptions for ₹2,300, food delivery of ₹8,500, and interest of ₹2,200 on a card that is never cleared.",
      "They keep three subscriptions, order food once a week, and pay off the card with a bonus. That frees ₹9,000 a month without moving house or giving up holidays. At a return of 10% a year, ₹9,000 a month becomes about ₹18.6 lakh in ten years. Nobody in the house had felt that they were spending it.",
    ],
  },
  watch: [
    "A budget that allows no fun lasts about two weeks.",
    "Yearly costs such as insurance, school fees and festivals break most budgets. Divide them by 12 and set that much aside.",
    "Buy-now-pay-later is spending, even though it does not feel like it.",
  ],
  faqs: [
    { question: "Should I count EPF as savings?", answer: "Yes. It is your money for retirement. But you cannot easily use it in an emergency, so keep cash savings as well." },
    { question: "Which app should I use?", answer: "A notebook or a spreadsheet is enough. Be careful with apps that ask to read all your messages." },
    { question: "How do couples budget?", answer: "Many keep a joint account for shared costs, pay into it in proportion to income, and keep the rest separately. What matters is that both see the full picture." },
  ],
  calculators: ["budget-calculator", "savings-goal-calculator", "emergency-fund-calculator"],
} satisfies Note;
