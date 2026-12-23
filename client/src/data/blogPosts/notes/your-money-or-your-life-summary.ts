import type { Note } from "../../../types/blog";

export default {
  title: "Your Money or Your Life: summary and lessons",
  author: "Vicki Robin and Joe Dominguez, 1992",
  definition: "Your Money or Your Life treats money as something you trade your life energy for. Its nine steps help you to see where the hours go, spend in line with your values, and reach a point where work is a choice.",
  analogy: "Each price tag has a second price in hours. A phone does not cost ₹60,000. It costs six weeks of your mornings, commutes and meetings.",
  how: "You work out your real hourly wage, record every rupee, and judge each kind of expense by whether it was worth the hours. Spending falls without force. The savings are invested until the income from them covers your expenses. This is the crossover point.",
  typesTitle: "Key ideas",
  types: [
    { name: "Life energy", text: "The hours of your life that you exchange for money." },
    { name: "Real hourly wage", text: "Pay after all costs of working, divided by all hours it takes." },
    { name: "The fulfilment curve", text: "More spending makes us happier up to “enough”, and not beyond." },
    { name: "Crossover point", text: "Income from investments equals expenses." },
  ],
  example: "You take home ₹60,000 for 176 hours a month, or ₹341 an hour. But you spend ₹9,000 on travel, lunches and clothes for work, and another 64 hours commuting and recovering. The real figure is ₹51,000 ÷ 240, or ₹212.50. A ₹4,250 dinner costs 20 hours.",
  sections: [
    {
      title: "The nine steps",
      body: [
        {
          steps: [
            "Make peace with the past: add up everything you ever earned, and what is left of it.",
            "Work out your real hourly wage and record every rupee.",
            "Group the expenses by month and turn them into hours.",
            "Ask three questions about each group.",
            "Draw a chart of income and expenses, and hang it on the wall.",
            "Value your life energy: spend less on what brings little.",
            "Value your work: raise your income without harming your health or values.",
            "Draw a third line for income from investments, and watch it move towards expenses.",
            "Manage the capital so that it lasts.",
          ],
        },
      ],
    },
    {
      title: "The three questions",
      body: [
        {
          steps: [
            "Did I get satisfaction and value in proportion to the hours I spent?",
            "Does this expense fit my values and what I want from life?",
            "How would it change if I did not have to work for money?",
          ],
        },
        "Mark each group with +, − or 0. There is no blame. Most people find two or three groups that bring them very little and cost a lot, and these shrink almost by themselves.",
      ],
    },
    {
      title: "The crossover point in rupees",
      body: [
        "Your family spends ₹50,000 a month, or ₹6 lakh a year. If you can safely take 3.5% of your investments a year, you need about ₹1.71 crore. If you find ₹10,000 a month that brings no joy, the target falls to about ₹1.37 crore and you save ₹10,000 more each month. Cutting helps twice.",
        "In India use a lower rate than the 4% often quoted in America, since inflation here is higher, and add health insurance to the expenses.",
      ],
    },
    {
      title: "Is it about being stingy?",
      body: [
        "No. The authors separate being frugal from being cheap. Frugal means getting full enjoyment from what you have. If a yearly trip with your parents gets a large plus, spend more on it, and less on the third streaming service.",
      ],
    },
  ],
  story: {
    title: "The analyst who retired at 31",
    body: [
      "Joe Dominguez grew up poor in New York and worked as an analyst on Wall Street. He saved strictly and in 1969, at 31, left with about $70,000 in bonds. He lived on some $6,000 a year from the interest and never worked for pay again.",
      "He spent the rest of his life teaching the method without a fee, first in courses on cassettes and then with Vicki Robin in this book. The two gave the income from it to charity. He died of cancer in 1997, aged 58.",
      "The movement that is now called FIRE, for financial independence and early retirement, grew largely from these ideas. Those who meet it only as a race to a number miss the point: he did not want to stop working. He wanted to choose his work.",
    ],
  },
  watch: [
    "The original put everything in US government bonds, which paid far more in those days. The new edition from 2018 also covers index funds.",
    "Recording each rupee is too much for some people. Three months already teach you most of it.",
    "If your income hardly covers food and rent, the answer is more income and not better tracking.",
  ],
  faqs: [
    { question: "What is FIRE?", answer: "Financial independence, retire early: saving 40% or more of your income so that your investments can support you decades before 60." },
    { question: "Do I have to retire early?", answer: "No. Many readers use it to change to work they like, or to work four days." },
    { question: "How is it different from a budget?", answer: "A budget sets limits in advance. This method looks back and asks whether it was worth it. For many people that works better." },
  ],
  calculators: ["budget-calculator", "fire-calculator", "savings-goal-calculator"],
} satisfies Note;
