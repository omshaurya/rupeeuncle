import type { Note } from "../../../types/blog";

export default {
  title: "What are fundamental and technical analysis?",
  definition: "Fundamental analysis studies a business to judge what its shares are worth. Technical analysis studies price and volume charts to judge where the price may go next.",
  analogy: "Before buying a used car, one person opens the bonnet and checks the engine. The other watches how quickly similar cars are selling and at what price.",
  how: "Fundamental analysts read financial statements and compare profit, debt and growth with the share price. Technical analysts look for trends and for levels where buyers or sellers have stepped in before. Many people use the first to choose what to buy and the second to choose when.",
  types: [
    { name: "P/E ratio", text: "Share price divided by yearly profit per share." },
    { name: "Return on equity", text: "Profit as a share of the owners’ money." },
    { name: "Moving average", text: "The average price over recent days, which smooths the chart." },
    { name: "Support and resistance", text: "Price levels where falls or rises have often stopped." },
  ],
  example: "A share costs ₹600 and the company earned ₹30 a share last year, so its P/E is 20. You are paying ₹20 for each ₹1 of yearly profit. A similar company at a P/E of 12 looks cheaper, and the next step is to ask why.",
  sections: [
    {
      title: "Two questions, two toolboxes",
      body: [
        {
          table: [
            ["", "Fundamental", "Technical"],
            ["Question", "What is it worth?", "What are others doing?"],
            ["Looks at", "Accounts, industry, management", "Price, volume, patterns"],
            ["Time", "Years", "Days to months"],
            ["You are wrong if", "The business gets worse", "The price breaks a level"],
            ["Weak point", "The price can stay “wrong” for years", "Many false signals"],
          ],
        },
      ],
    },
    {
      title: "A fundamental check in five steps",
      body: [
        {
          steps: [
            "Understand the business: who pays, for what and why not elsewhere?",
            "Look at five to ten years of sales, profit, cash flow and debt.",
            "Judge the people: what did they promise earlier, and what happened?",
            "Look for a moat: a brand, a low cost or a network that keeps rivals away.",
            "Compare the price with the value, and demand a margin of safety.",
          ],
        },
      ],
    },
    {
      title: "A technical check in five steps",
      body: [
        {
          steps: [
            "Look at the weekly chart first. Is the trend up, down or flat?",
            "Mark where the price has turned before.",
            "Compare the price with its 50-day and 200-day averages.",
            "See if volume rises when the price moves in the direction of the trend.",
            "Decide where the idea is proved wrong, and place your exit there.",
          ],
        },
      ],
    },
    {
      title: "Does technical analysis work?",
      body: [
        "Studies give a mixed answer. Trends have tended to continue for some months in many markets, and this effect is called momentum. Most named patterns, however, do little better than chance once costs are taken off. Charts are at their most useful for discipline: they give you a clear point to get out.",
      ],
    },
  ],
  story: {
    title: "Hindustan Unilever: a fine business and ten flat years",
    body: [
      "In 2000 Hindustan Lever, as it was then called, was one of the most admired companies in India. Its soaps and tea were in almost every home. Investors paid more than 40 times its profit for the share.",
      "The company stayed profitable. But growth slowed, and ten years later the share stood at roughly the same price. In the same time the Sensex had more than tripled. Those who bought around 2010, when the share was reasonably priced, did very well in the following decade.",
      "The fundamental analyst learns that a great company can be too expensive. The technical analyst would say that the chart had been flat for years, and that there were better places for the money. Both are right.",
    ],
  },
  watch: [
    "A low P/E can mean trouble ahead, not a bargain.",
    "Chart patterns fail often. Nothing on a chart is certain.",
    "Compare a company only with others in the same business.",
  ],
  faqs: [
    { question: "Which one should a beginner learn first?", answer: "Fundamentals. They teach you how business works, which helps you even if you never buy a share." },
    { question: "What is quantitative analysis?", answer: "A third way: a computer tests rules on years of data and trades on them. Many large funds work like this." },
    { question: "Can I combine both?", answer: "Many do. They choose sound companies with fundamentals, and use the trend to avoid buying during a steep fall." },
  ],
  calculators: ["cagr-calculator", "business-valuation-calculator"],
} satisfies Note;
