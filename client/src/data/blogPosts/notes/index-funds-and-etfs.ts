import type { Note } from "../../../types/blog";

export default {
  title: "What are index funds and ETFs?",
  definition: "An index fund copies a market index, such as the Nifty 50, instead of trying to beat it. An exchange-traded fund, or ETF, does much the same but trades like a share.",
  analogy: "Most funds hire a chef to invent a menu. An index fund just cooks the most popular recipe exactly as written, so it can charge much less.",
  how: "The fund holds the same companies as the index, in the same proportions. When the index changes, so does the fund. There is little to decide, which keeps costs low.",
  types: [
    { name: "Index mutual fund", text: "Bought from the fund house at the day’s NAV. Works well with a SIP." },
    { name: "Equity ETF", text: "Bought on the exchange at the live price. Needs a demat account." },
    { name: "Gold ETF", text: "Tracks the price of gold." },
    { name: "Bond ETF", text: "Holds a set list of bonds." },
  ],
  example: "Suppose ₹1,00,000 earns 12% a year before costs for 20 years. With a 0.2% yearly cost it grows to about ₹9.31 lakh. With a 1.5% cost it grows to about ₹7.37 lakh.",
  sections: [
    {
      title: "The arithmetic behind the idea",
      body: [
        "Take all investors in a market together. Before costs, they earn exactly what the market earns, because they are the market. After costs they earn less. So the average rupee run by active managers must do worse than the market by about the amount of its costs.",
        "Some managers do beat the index. The trouble is to know in advance who they will be, because last decade’s winners are often not the next decade’s.",
      ],
    },
    {
      title: "Choosing an index",
      body: [
        {
          table: [
            ["Index", "What you own", "Character"],
            ["Nifty 50 or Sensex", "50 or 30 of the largest companies", "The usual starting point"],
            ["Nifty Next 50", "The 50 after those", "Faster and bumpier"],
            ["Nifty 500", "Nearly the whole market", "The widest single choice"],
            ["Nifty Midcap 150", "Mid-size companies", "Large swings"],
            ["Sector or theme index", "One industry", "Not diversified, for experts"],
          ],
        },
      ],
    },
    {
      title: "Tracking error and tracking difference",
      body: [
        "A perfect index fund would earn exactly the index return. In practice it holds some cash and pays costs. Tracking difference is the gap in return over a year. If the index gave 14.0% and the fund 13.7%, the difference is 0.3 points. Lower is better.",
        "Tracking error measures how much that gap jumps around from day to day. For a long-term investor, the difference matters more.",
      ],
    },
    {
      title: "Index fund or ETF?",
      body: [
        "An ETF often has a slightly lower fee, but you pay brokerage, need a demat account, and may have to accept a price a little away from its real value. An index fund is bought at the exact NAV and is easy to automate. For a monthly SIP the index fund is usually simpler.",
      ],
    },
  ],
  story: {
    title: "Bogle’s Folly",
    body: [
      "In 1976 John Bogle of Vanguard offered ordinary Americans the first index fund. He hoped to raise $150 million and got about $11 million. Rivals called it “Bogle’s Folly” and asked who would want to be merely average.",
      "The average turned out to be hard to beat. Index funds now hold more money in the United States than actively managed share funds do. In India the SPIVA report of 2025 found that 73% of large-cap funds had trailed their index over ten years. The index fund won by doing nothing, cheaply.",
    ],
    source: { name: "Angel One, on the SPIVA India scorecard", url: "https://www.angelone.in/news/mutual-funds/most-indian-equity-funds-underperform-s-p-indices-over-10-years" },
  },
  watch: [
    "An index fund falls as much as the market does.",
    "Compare tracking difference, which is how far a fund lags its index.",
    "Some ETFs trade so little that you may get a poor price.",
  ],
  faqs: [
    { question: "Is an index fund safe?", answer: "It protects you from choosing the wrong company, and not from a falling market. In 2020 a Nifty 50 fund fell about 38% along with the index." },
    { question: "Do I need more than one index fund?", answer: "One broad fund is enough to begin. Adding a second for mid-size companies is a choice, not a need. Two funds on the same index are pointless." },
    { question: "Are index funds taxed differently?", answer: "No. Equity index funds follow the same tax rules as other equity funds." },
  ],
  calculators: ["expense-ratio-impact-calculator", "lumpsum-calculator"],
} satisfies Note;
