import type { Note } from "../../../types/blog";

export default {
  title: "What is the time value of money?",
  definition: "Money today is worth more than the same amount later, because you can put it to work in between, and because prices rise. This idea is behind every loan, bond and investment.",
  analogy: "A mango in your hand can be eaten or planted. A promise of a mango in ten years can be neither. To make you wait, someone must promise you more than one.",
  how: "To move money forward in time, multiply by (1 + rate) once for each year. That gives its future value. To bring future money back to today, divide instead. That gives its present value, and the rate you use is called the discount rate.",
  types: [
    { name: "Future value", text: "What today’s money will become." },
    { name: "Present value", text: "What future money is worth today." },
    { name: "Discount rate", text: "The return you could earn elsewhere at similar risk." },
    { name: "Annuity", text: "A series of equal payments, such as an EMI or a pension." },
  ],
  example: "At 8% a year, ₹1,00,000 today becomes ₹1,46,933 in five years. Turned around, ₹1,00,000 promised five years from now is worth only ₹68,058 today.",
  sections: [
    {
      title: "Why a rupee today beats a rupee tomorrow",
      body: [
        {
          list: [
            "Opportunity: you could earn interest on it from now.",
            "Inflation: it will buy less later.",
            "Risk: the person who promised it may not pay.",
          ],
        },
        "The discount rate puts all three into one number. For a promise from the government, use a low rate. For a promise from a new business, use a much higher one.",
      ],
    },
    {
      title: "Comparing two offers",
      body: [
        "You sell a plot. Buyer A offers ₹20 lakh today. Buyer B offers ₹25 lakh in three years. If you could earn 8% a year, the present value of B’s offer is ₹25 lakh ÷ 1.08³, or about ₹19.85 lakh. A is slightly better, and carries no risk of B changing their mind.",
        "If you could earn only 6%, B’s offer is worth about ₹20.99 lakh, and B wins. The answer depends on the rate, so be honest about what you can really earn.",
      ],
    },
    {
      title: "Where you meet it every day",
      body: [
        {
          list: [
            "EMIs: the bank sets them so that their present value equals the loan.",
            "“No-cost EMI”: usually you give up a discount for paying now. That lost discount is the interest.",
            "Insurance plans: “Pay ₹1 lakh for 10 years, get ₹20 lakh in year 20” sounds like double. In fact it is a return of about 4.5% a year.",
            "Salary: a bonus paid two years from now is worth less than the same bonus now.",
          ],
        },
      ],
    },
  ],
  story: {
    title: "The “₹1 crore” retirement plan",
    body: [
      "Many advertisements promise ₹1 crore at retirement. For a person of 30 who will retire at 60, that is 30 years away. With inflation of 6%, ₹1 crore will then buy what about ₹17.4 lakh buys today.",
      "That is a few years of expenses for most city families, not a retirement. The number in the advertisement is true, and the picture it creates is not. Whenever you see a large sum with a date attached, bring it back to today first.",
    ],
  },
  watch: [
    "Do not add up rupees from different years as if they were the same.",
    "A small change in the rate makes a huge difference over long periods.",
    "Sellers love to quote large sums far in the future. Ask what they are worth today.",
  ],
  faqs: [
    { question: "What discount rate should I use?", answer: "For safe money, use the rate on a government bond or bank deposit. For long-term goals funded by shares, people often use 9% to 11%. Try a higher and a lower one and see if your answer changes." },
    { question: "What is net present value?", answer: "It is the present value of everything a project will bring in, minus what it costs today. If it is above zero, the project earns more than your discount rate." },
    { question: "How is this different from compound interest?", answer: "It is the same arithmetic. Compounding moves money forward, and discounting moves it back." },
  ],
  calculators: ["present-value-calculator", "future-value-calculator", "inflation-calculator"],
} satisfies Note;
