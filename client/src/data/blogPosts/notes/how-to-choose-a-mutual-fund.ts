import type { Note } from "../../../types/blog";

export default {
  title: "How do you choose a mutual fund?",
  definition: "Choosing a fund means first deciding what the money is for, then the type of fund, and only then the name. The type decides most of your result. The name decides much less.",
  analogy: "When you travel, you first decide where to go, then whether to take a train or a plane, and last which company. Most people choose funds the other way round, starting with the company in the advertisement.",
  how: "Match the fund type to the date you need the money. Then compare funds of that type on cost, consistency against the index, and size. Read the riskometer and the list of holdings. Buy the direct plan, and hold on.",
  types: [
    { name: "Liquid and overnight funds", text: "For money needed within months." },
    { name: "Short-term debt funds", text: "For one to three years." },
    { name: "Hybrid funds", text: "For three to five years or more, with a mix inside." },
    { name: "Equity funds", text: "For seven years or longer." },
  ],
  example: "Fund A returned 18% last year and costs 1.6%. Fund B returned 14%, costs 0.5%, and beat its index in 7 of the past 10 three-year periods, against 3 of 10 for A. The first number is what advertisements show. The last one tells you more.",
  sections: [
    {
      title: "Five checks, in order",
      body: [
        {
          steps: [
            "Goal: does the type of fund fit the date?",
            "Cost: is the total expense ratio lower than that of similar funds?",
            "Consistency: compare rolling returns with the index over five to ten years, and not one start date chosen to look good.",
            "Risk: how much did it fall in 2020, and how long did it take to recover?",
            "People: has the same manager been there for the years you are looking at?",
          ],
        },
      ],
    },
    {
      title: "The types in one table",
      body: [
        {
          table: [
            ["Type", "Mostly holds", "Bad year", "Hold for"],
            ["Liquid", "Loans of up to 91 days", "Rarely below zero", "Days to months"],
            ["Short duration", "Bonds of 1 to 3 years", "Small loss possible", "1 to 3 years"],
            ["Aggressive hybrid", "65% to 80% shares", "−20% or worse", "5 years or more"],
            ["Large-cap or index", "The biggest 100 companies", "−35% or worse", "7 years or more"],
            ["Flexi-cap", "Any size, manager’s choice", "−35% or worse", "7 years or more"],
            ["Small-cap", "Small companies", "−50% or worse", "10 years or more"],
          ],
        },
      ],
    },
    {
      title: "Read the monthly factsheet",
      body: [
        "Two minutes are enough. Look at the ten largest holdings: do you already own them through another fund? Look at the split across industries. For a debt fund, look at the credit ratings and the average maturity. A debt fund with a much higher yield than its rivals is taking more risk, whatever its name says.",
      ],
    },
    {
      title: "Building the whole",
      body: [
        "A full set can be as small as this: one broad equity index fund, one short-term debt fund or PPF, and a liquid fund for emergencies. If you want to add an active fund, give it a small part and compare it with the index every year.",
        "New “life cycle funds”, allowed from 2026, move from shares to debt by themselves as a target year comes closer. They may suit people who do not want to rebalance. Compare the cost, and note the exit charges in the first three years.",
      ],
    },
  ],
  story: {
    title: "The hot fund problem (an illustration)",
    body: [
      "Picture a sector fund that gains 70% in a year. It appears at the top of every list, and money pours in. The next two years bring −25% and −10%. A fund that rises 70%, then falls 25% and 10%, is up about 14.8% in all over three years, or about 4.7% a year.",
      "That is the return of the fund. Most of its investors arrived after the 70%, so they have lost about a third of their money. This gap between what a fund earns and what its investors earn exists in almost every market that has been studied. It comes from choosing by last year’s list.",
    ],
  },
  watch: [
    "Star ratings mostly look back, and they change often.",
    "A new fund at a NAV of ₹10 is not cheap. It has no record.",
    "Funds built around one theme are usually launched after the theme has already done well.",
  ],
  faqs: [
    { question: "How many funds should I own?", answer: "Two to four are enough for nearly everyone." },
    { question: "Is a bigger fund better?", answer: "Not always. Size is fine in large companies. A very large small-cap fund may struggle to buy and sell without moving prices." },
    { question: "When should I leave a fund?", answer: "When your goal is near, when the fund has trailed its index for three years or more without a clear reason, or when it no longer does what you chose it for." },
  ],
  calculators: ["mutual-fund-comparison-calculator", "expense-ratio-impact-calculator", "sip-calculator"],
} satisfies Note;
