import type { Note } from "../../../types/blog";

export default {
  title: "25 investment tips that hold up over time",
  definition: "Good investing is mostly a short list of habits: spend less than you earn, own a broad mix, keep costs low, and leave it alone for a long time. These 25 tips turn that into steps you can take.",
  analogy: "Investing is like fitness. Everybody knows the rules, and they are boring: eat well, move daily, sleep. The people who succeed are not the ones with a secret. They are the ones who are still doing it after ten years.",
  how: "Work through the tips in order. The first group protects you, the second sets up your plan, the third helps you choose, and the last keeps you from spoiling it. Skipping the first group is the most expensive mistake.",
  typesTitle: "The tips in brief",
  types: [
    { name: "Protect first", text: "Emergency fund, insurance, and no costly debt." },
    { name: "Plan", text: "Goals with dates, a fixed mix and automatic payments." },
    { name: "Choose", text: "Broad, cheap and simple products that you understand." },
    { name: "Behave", text: "Review once a year and ignore the noise." },
  ],
  example: "Two friends each invest ₹10,000 a month for 20 years and their funds earn 12% a year. One leaves it alone and has about ₹99.9 lakh. The other jumps between last year’s winners, and loses 3% a year to bad timing, tax and fees. At 9% the result is about ₹67.3 lakh. The habit cost ₹32.6 lakh.",
  sections: [
    {
      title: "Protect yourself first (1 to 6)",
      body: [
        {
          steps: [
            "Keep three to six months of expenses where you can reach them in a day. Use nine months if your income is irregular.",
            "Pay off credit cards and personal loans before you invest. Clearing a 40% debt is a certain 40% return.",
            "Buy health insurance even if your employer covers you. Jobs end.",
            "If someone depends on your income, buy term insurance, not an investment plan.",
            "Never invest money you need within three years in shares.",
            "Do not lend your savings to a friend’s “opportunity”. If you want to help, give an amount you can afford to lose.",
          ],
        },
      ],
    },
    {
      title: "Make a plan you can follow (7 to 13)",
      body: [
        {
          steps: [
            "Write down each goal, its cost in today’s money and its date. Add 6% a year for inflation, and more for education.",
            "Choose a mix of shares and safer assets for each goal, and write it down.",
            "Invest on the day after payday, automatically. What you do not see, you do not spend.",
            "Raise the amount every year. ₹10,000 a month for 20 years at 12% makes about ₹1 crore. If you add 10% more each year, it makes nearly ₹2 crore.",
            "Start now with a small amount instead of later with a perfect plan.",
            "Use tax benefits you qualify for, but never buy a poor product to save tax.",
            "Tell your spouse or a trusted person where everything is, and add nominees.",
          ],
        },
      ],
    },
    {
      title: "Choose simple things (14 to 19)",
      body: [
        {
          steps: [
            "If you cannot explain in two sentences how it makes money, leave it.",
            "Make a broad index fund the centre of your equity money. Most active large-cap funds have trailed the index over ten years.",
            "Buy direct plans. The same fund without commission can leave you with several lakh more over 20 years.",
            "Own two to four funds, not fourteen.",
            "Keep any single share below 5% to 10% of your money, and that includes your employer’s. If the company fails, you would lose your job and your savings together.",
            "Treat gold as a small stabiliser and not as the main plan.",
          ],
        },
      ],
    },
    {
      title: "Do not get in your own way (20 to 25)",
      body: [
        {
          steps: [
            "Check your investments a few times a year. Checking daily makes normal swings feel like emergencies.",
            "When markets fall, do nothing for a week. Then read your written plan.",
            "Once a year, move money back to your chosen mix.",
            "Do not compare your return with a colleague’s best share. Nobody talks about the other nine.",
            "Avoid futures and options. About nine in ten individual traders lose money there.",
            "Sell for a reason you wrote down in advance: you need the money, the business has changed, or it has grown too large a part of your savings. “It has gone up” and “it has gone down” are not reasons.",
          ],
        },
      ],
    },
    {
      title: "What to do at each stage",
      body: [
        {
          table: [
            ["Stage", "Main focus", "A possible mix"],
            ["20s, first job", "Habit, emergency fund, skills", "70% to 80% equity"],
            ["30s, family and home loan", "Insurance, children’s goals", "60% to 70% equity"],
            ["40s, peak earnings", "Retirement, clearing debt", "50% to 60% equity"],
            ["50s, near retirement", "Protecting what you have", "30% to 50% equity"],
            ["60 and above", "Income and medical cover", "20% to 40% equity"],
          ],
        },
        "These are starting points, not rules. A 55-year-old with a pension can take more risk than a 30-year-old who supports six people.",
      ],
    },
  ],
  story: {
    title: "The index against the experts",
    body: [
      "S&P compares funds with the market every six months in a report called SPIVA. In a report from 2025, 73% of Indian large-cap funds had done worse than their index over ten years. For mid and small-cap funds it was 82%, and for tax-saving ELSS funds 87%.",
      "These funds are run by intelligent people with large teams. They lose mainly because they are competing with each other and charging fees. So the most useful tip for most people is also the dullest: buy the whole market cheaply, and use your energy to earn and save more.",
    ],
    source: { name: "Angel One, on the SPIVA India scorecard", url: "https://www.angelone.in/news/mutual-funds/most-indian-equity-funds-underperform-s-p-indices-over-10-years" },
  },
  watch: [
    "No tip here is personal advice. Your income, family and health may change the right answer.",
    "Assumed returns are for illustration. Markets do not pay a fixed rate.",
    "If a “tip” names one share and a target price, it is not a tip. It is a sales pitch.",
  ],
  faqs: [
    { question: "What is the best investment for beginners?", answer: "An emergency fund first. After that, a broad index fund through a monthly SIP is hard to beat for money you will not need for seven years or more." },
    { question: "How do I invest ₹1 lakh?", answer: "If you have costly debt, clear it. If you have no emergency fund, start one. Otherwise split it according to when you need it, and put long-term money into a diversified fund, at once or over six months." },
    { question: "Which shares should I buy now?", answer: "We do not recommend shares. Anyone who does so without knowing your situation is guessing, and must by law be registered with SEBI to advise you." },
  ],
  calculators: ["goal-planning-calculator", "sip-calculator", "expense-ratio-impact-calculator"],
} satisfies Note;
