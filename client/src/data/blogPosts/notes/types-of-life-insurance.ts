import type { Note } from "../../../types/blog";

export default {
  title: "What is life insurance?",
  definition: "Life insurance pays money to the people you name if you die while the policy is active. It replaces the income they relied on.",
  analogy: "It is a spare tyre for your family’s finances. You hope never to use it, but the journey can go on if you must.",
  how: "You choose the cover, the number of years and a nominee. The premium depends on your age, health and habits. The younger you start, the less you pay for the whole term.",
  types: [
    { name: "Term insurance", text: "Pure protection. Large cover for a low premium, and nothing back if you outlive it." },
    { name: "Endowment and money-back", text: "Mix savings with a small cover. Returns are usually modest." },
    { name: "ULIP", text: "Part insurance, part market-linked fund, with a five-year lock-in." },
    { name: "Whole life", text: "Covers you to a very old age." },
  ],
  example: "You earn ₹10 lakh a year and support a family. A common starting point is 10 to 15 times your income, so ₹1 crore to ₹1.5 crore. Add any loans, and subtract what you have saved.",
  sections: [
    {
      title: "Term plan against endowment plan",
      body: [
        {
          table: [
            ["Age 30, illustration", "Term plan", "Endowment plan"],
            ["Yearly premium", "₹12,000", "₹1,00,000"],
            ["Cover", "₹1 crore", "₹20 lakh"],
            ["If you die in year 5", "Family gets ₹1 crore", "Family gets ₹20 lakh and some bonus"],
            ["If you live 20 years", "Nothing", "About ₹32 lakh"],
          ],
        },
        "₹1 lakh a year for 20 years that becomes ₹32 lakh is a return of about 4.3% a year. If you buy the term plan and put the other ₹88,000 a year into PPF at 7.1%, you have about ₹39 lakh, and five times as much cover along the way.",
      ],
    },
    {
      title: "How much cover?",
      body: [
        "Add what your family would need and subtract what they already have.",
        {
          steps: [
            "Yearly family expenses without you: ₹6 lakh × 15 years = ₹90 lakh.",
            "Home loan: ₹30 lakh.",
            "Children’s education in today’s money: ₹30 lakh.",
            "Total: ₹1.5 crore.",
            "Minus savings and existing cover: ₹25 lakh.",
            "Buy: ₹1.25 crore.",
          ],
        },
        "Repeat it after a marriage, a child or a new loan.",
      ],
    },
    {
      title: "Riders worth a look",
      body: [
        {
          list: [
            "Accidental disability: pays if you can no longer work. Often the most useful.",
            "Critical illness: a lump sum for diseases such as cancer.",
            "Waiver of premium: the policy continues without payment if you are disabled.",
            "Accidental death: extra money for one kind of death. Your family’s needs are the same whatever the cause, so more basic cover is usually better.",
          ],
        },
      ],
    },
    {
      title: "Protecting the payout",
      body: [
        "Name a nominee and keep the name up to date after marriage. If you have business debts, a married person can buy the policy under the Married Women’s Property Act. The money then belongs to the spouse and children, and creditors cannot touch it. This must be chosen when you buy.",
      ],
    },
  ],
  story: {
    title: "Two colleagues, one bad year (an illustration)",
    body: [
      "Imran and Joseph earned the same salary. Both paid about ₹60,000 a year for “insurance”. Joseph had bought two money-back policies from a relative, with total cover of ₹9 lakh. Imran had a term plan for ₹1.5 crore at ₹16,000, and put the rest into a fund.",
      "Both died in the same year at 41. Imran’s family cleared the home loan, and still had enough for more than ten years of expenses. Joseph’s family received ₹9 lakh and the bonus. It lasted 14 months, and then the flat was sold.",
      "Joseph had not been careless. He paid on time for eleven years. The question nobody had asked him was: “If you die tomorrow, how long will this money last?”",
    ],
  },
  watch: [
    "If nobody depends on your income, you may not need it.",
    "Keep insurance and investing apart, so that you can judge each one.",
    "You can cancel a new policy within the 30-day free-look period.",
  ],
  faqs: [
    { question: "Does a homemaker need life insurance?", answer: "If the family would have to pay for child care, cooking and other work, yes. Some insurers offer term cover to homemakers, usually based on the family’s income." },
    { question: "Can a claim be refused?", answer: "Within three years of buying, an insurer can refuse if important facts were hidden. After three years a life policy cannot be challenged on that ground." },
    { question: "Is suicide covered?", answer: "Usually not in the first 12 months, when most of the premium is returned instead. After that it is generally covered. If you or someone near you is struggling, help is available free, day and night, from Tele-MANAS at 14416." },
  ],
  calculators: ["term-insurance-calculator", "human-life-value-calculator", "premium-payment-comparison-calculator"],
} satisfies Note;
