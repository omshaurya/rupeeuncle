import type { Note } from "../../../types/blog";

export default {
  title: "What are EPF, PPF and NPS?",
  definition: "These are three long-term savings schemes for retirement. EPF is for employees, PPF is open to any resident individual, and NPS invests in the markets for a pension.",
  analogy: "They are three clay piggy banks for your older self. You can add coins easily, but breaking one open early is hard by design.",
  how: "With EPF, you and your employer both pay in each month. With PPF, you deposit up to ₹1.5 lakh a year for 15 years. With NPS, you choose a mix of shares and bonds, and part of the money must buy a pension when you leave.",
  types: [
    { name: "EPF", text: "Taken from salary. The interest rate is declared each year." },
    { name: "VPF", text: "Extra money you choose to add to your EPF." },
    { name: "PPF", text: "A government-backed rate, 7.1% for October to December 2026." },
    { name: "NPS", text: "Market-linked, so returns are not fixed. Costs are low." },
  ],
  example: "Putting ₹1,50,000 into PPF at the start of each year for 15 years, at a steady 7.1%, builds up to ₹40,68,209. You put in ₹22,50,000, so the interest is ₹18,18,209.",
  sections: [
    {
      title: "Side by side",
      body: [
        {
          table: [
            ["", "EPF", "PPF", "NPS"],
            ["Who can join", "Salaried employees", "Any resident individual", "Citizens aged 18 and over"],
            ["Return", "8.25% for 2025–26, set yearly", "7.1% now, reviewed quarterly", "Depends on the market"],
            [
              "Locked until",
              "Retirement or a job break, with exceptions",
              "15 years, part withdrawal from year 7",
              "Usually 60, with some earlier options",
            ],
            ["Risk", "Very low", "Government-backed", "Low to high, by your choice"],
            ["At the end", "All yours", "All yours", "Part must buy a pension"],
          ],
        },
      ],
    },
    {
      title: "EPF: what leaves your salary",
      body: [
        "You pay 12% of your basic pay and dearness allowance, and your employer pays the same. But a part of the employer’s money, up to ₹2,083 a month on the ₹25,000 wage limit that began in September 2026, goes to a pension scheme called EPS. So your EPF grows by a bit less than 24%.",
        "On a basic pay of ₹40,000 you put in ₹4,800. Your employer puts ₹2,717 into EPF and ₹2,083 into EPS.",
      ],
    },
    {
      title: "PPF: small habits that add up",
      body: [
        {
          list: [
            "Deposit before the 5th of April to earn interest for the whole year.",
            "The most you can add in a year is ₹1.5 lakh, across your own and a minor child’s account together.",
            "After 15 years you can close it, or extend it in blocks of five years.",
            "Interest is free of tax.",
          ],
        },
      ],
    },
    {
      title: "NPS: low cost, long lock",
      body: [
        "You choose how much goes into shares, company bonds and government bonds, or let an automatic plan reduce shares as you age. The fees are among the lowest of any investment product in India.",
        "Rules were eased in December 2025. A private-sector member who leaves at 60 or later can now take up to 80% as a lump sum and must use at least 20% to buy a pension. Earlier it was 60% and 40%. An employer’s contribution of up to 14% of basic pay can be deducted even in the new tax regime.",
      ],
    },
  ],
  story: {
    title: "The pension rule that changed",
    body: [
      "Suppose Farida, a private-sector employee, retires with ₹1 crore in NPS. Under the old rule at least ₹40 lakh had to buy an annuity. At a rate of 6.5% that is ₹2.6 lakh a year for life. Under the new rule only ₹20 lakh must, which pays ₹1.3 lakh a year, and Farida controls the other ₹80 lakh.",
      "More freedom is not always better. A lump sum can be spent, lent to relatives or lost to a fraud. An annuity pays little but cannot run out. Farida could still choose a bigger annuity to cover basic bills and invest only the rest.",
    ],
    source: { name: "Business Today", url: "https://www.businesstoday.in/personal-finance/retirement-planning/story/pfrda-eases-nps-exit-rules-for-non-government-subscribers-lowers-mandatory-annuity-to-20-507010-2025-12-17" },
  },
  watch: [
    "Move your EPF when you change jobs instead of withdrawing it.",
    "PPF money is mostly locked, so build an emergency fund first.",
    "Deductions for these mostly apply in the old tax regime.",
  ],
  faqs: [
    { question: "Which one should I choose?", answer: "If you are salaried, EPF comes first by itself. PPF suits safe long-term money and people without EPF. NPS suits those who want shares in their retirement money and need a lock to keep them from touching it." },
    { question: "Can I have all three?", answer: "Yes. Many people do." },
    { question: "What happens to EPF when I change jobs?", answer: "Your account number, the UAN, stays with you. Transfer the old balance to the new employer’s account online. Withdrawing it loses years of compounding, and may be taxed if you have worked for less than five years." },
  ],
  calculators: ["epf-calculator", "ppf-calculator", "nps-calculator", "retirement-calculator"],
} satisfies Note;
