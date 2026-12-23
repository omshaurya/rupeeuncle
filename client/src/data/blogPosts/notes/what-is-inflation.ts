import type { Note } from "../../../types/blog";

export default {
  title: "What is inflation?",
  definition: "Inflation is a general rise in prices over time. The same money buys a little less each year.",
  analogy: "Your money is a block of ice in a warm room. It looks the same from one minute to the next, but leave it for years and much of it is gone.",
  how: "Prices rise when people want more than is available, or when it costs more to make things. The government measures a basket of everyday goods, called the consumer price index. The RBI aims for 4%, within a band of 2% to 6%.",
  types: [
    { name: "Demand-pull", text: "Too many buyers chasing too few goods." },
    { name: "Cost-push", text: "Fuel, wages or materials become more expensive." },
    { name: "Deflation", text: "Prices fall across the economy. This can also do harm." },
    { name: "Hyperinflation", text: "Prices rise so fast that people stop trusting the money." },
  ],
  example: "At 6% inflation, a monthly budget of ₹50,000 becomes ₹1,19,828 in 15 years. If you keep ₹50,000 as cash, it will buy only what ₹20,863 buys today.",
  sections: [
    {
      title: "How it is measured",
      body: [
        "Officials collect the prices of hundreds of goods and services in cities and villages every month. Each item gets a weight that matches how much households spend on it. Food has a large weight in India, which is why vegetables can move the national figure.",
        "If the index was 100 a year ago and is 105 now, inflation is 5%. Core inflation leaves out food and fuel, because they jump about, and shows the slower trend beneath.",
      ],
    },
    {
      title: "Real return is what counts",
      body: [
        "If your deposit pays 7%, you are in the 30% tax slab and inflation is 6%, then after tax you keep about 4.8%. You are losing a little over 1% of buying power each year while your balance goes up.",
        {
          table: [
            ["", "Deposit", "Equity fund (assumed)"],
            ["Return before tax", "7%", "11%"],
            ["After tax, roughly", "4.8%", "9.9%"],
            ["Inflation", "6%", "6%"],
            ["Real return", "−1.1%", "3.7%"],
          ],
        },
        "This does not make deposits useless. They are for safety and for money you need soon. They are not enough by themselves for a goal 20 years away.",
      ],
    },
    {
      title: "Who gains and who loses",
      body: [
        {
          list: [
            "Savers with cash lose.",
            "People on a fixed pension lose.",
            "Borrowers with a fixed EMI gain a little, because the EMI gets lighter as salaries rise.",
            "Companies that can raise prices cope. Those that cannot see profits shrink.",
            "The government gains, because its old debts become easier to repay.",
          ],
        },
      ],
    },
  ],
  story: {
    title: "2026: prices push the RBI to raise rates",
    body: [
      "Consumer prices in India rose 6.1% in the year to October 2026. That was above the upper limit of the RBI’s 2% to 6% range. In December its rate-setting committee raised the repo rate by half a point, from 5.5% to 6%.",
      "For a family this arrived twice. The weekly shopping cost more, and then the EMI on a floating-rate home loan went up as well. That is the bitter medicine: higher rates reduce spending, so that prices can cool down.",
      "At the far end of the scale is Zimbabwe, which printed a note for 100 trillion dollars in 2009. Prices were rising so fast that it could not buy much more than a few loaves of bread.",
    ],
    source: { name: "TaxGuru, on the RBI’s December 2026 policy", url: "https://taxguru.in/rbi/rbi-raises-repo-rate-6-percent-december-2026-mpc-meeting.html" },
  },
  watch: [
    "A return below inflation is a loss that you cannot see.",
    "Your own inflation can be higher than the official figure.",
    "Raise your savings goals for inflation, or they will fall short.",
  ],
  faqs: [
    { question: "Why is zero inflation not the target?", answer: "If people expect prices to stand still or fall, they delay buying, companies earn less and jobs disappear. A little steady inflation keeps the economy moving and gives the RBI room to cut rates in a slump." },
    { question: "What rate should I use for my own planning?", answer: "Six percent is a sensible starting point for household costs. Use 8% to 10% for education and medical costs, which have tended to rise faster." },
    { question: "What protects against inflation?", answer: "Over long periods, shares and property have usually done better than inflation. Gold has at times. Your own skills, which let you ask for higher pay, may be the best protection of all." },
  ],
  calculators: ["inflation-calculator", "future-value-calculator"],
} satisfies Note;
