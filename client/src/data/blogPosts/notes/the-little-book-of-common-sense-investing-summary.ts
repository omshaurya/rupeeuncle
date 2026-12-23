import type { Note } from "../../../types/blog";

export default {
  title: "The Little Book of Common Sense Investing: summary",
  author: "John C. Bogle, 2007",
  definition: "This book makes one argument: buy the whole share market through a low-cost index fund, and keep it for ever. Bogle, who founded Vanguard and opened the first index fund for ordinary people, shows with arithmetic why most people cannot do better.",
  analogy: "Do not look for the needle in the haystack, Bogle says. Just buy the haystack.",
  how: "All investors together own the market, so together they earn the market’s return, minus costs. If one beats the market, another falls behind. Whoever pays the least keeps the most. The index fund is the cheapest way to own everything.",
  typesTitle: "Key ideas",
  types: [
    { name: "Costs compound too", text: "A small yearly fee takes a large part over decades." },
    { name: "Before costs, a zero-sum game", text: "After costs, active investors as a group must lose." },
    { name: "Performance comes and goes", text: "Last year’s best fund is rarely the next one." },
    { name: "Stay the course", text: "Doing nothing is usually the right decision." },
  ],
  example: "You invest ₹10 lakh for 30 years in a market that returns 12%. In an index fund at 0.2% you get about ₹2.84 crore. In an active fund at 1.8%, with the same shares, it is about ₹1.84 crore. The fee took ₹1 crore, or more than a third.",
  sections: [
    {
      title: "The arithmetic that nobody can escape",
      body: [
        "Suppose that the market returns 12% in a year. Half of the money is in index funds and earns 12% before costs. Then the other half, all active investors together, must also have earned 12% before costs, because the two halves make up the market. After costs of 0.2% and 1.8%, the first group has 11.8% and the second 10.2%.",
        "This is not an opinion about how clever managers are. It is addition. Some active investors will win, but only because others lose more.",
      ],
    },
    {
      title: "Investors do worse than their funds",
      body: [
        "Bogle shows a second loss. People buy funds after good years and sell after bad ones, so the average investor earns less than the fund itself reports. In several studies of American investors the gap was between one and two percentage points a year.",
        "An index fund does not remove this mistake. It only removes the search for a better fund, which is the usual excuse for it.",
      ],
    },
    {
      title: "What drives returns in the long run",
      body: [
        "Share returns come from dividends and growth in profits. Bogle calls this the investment return. On top comes the speculative return: whether people pay more or less for each rupee of profit. Over a year the second is everything. Over thirty years it nearly disappears.",
        "So own businesses, all of them, and let the mood of others pass by.",
      ],
    },
    {
      title: "How to do this in India",
      body: [
        {
          steps: [
            "Choose an index fund on the Nifty 50, Nifty 500 or Sensex. Take the direct plan.",
            "Compare the expense ratio and the tracking error. Under 0.3% is good for a Nifty 50 fund.",
            "Set up a SIP.",
            "Add a PPF, EPF or debt fund as the safe part. Bogle suggests that this should grow with age.",
            "Do not look at rankings any more.",
          ],
        },
      ],
    },
  ],
  story: {
    title: "“Bogle’s folly”",
    body: [
      "When Bogle offered the first index fund to the public in 1976, he hoped for $150 million. He got about $11 million. Competitors laughed and called it un-American to aim for the average. The bankers suggested giving up.",
      "He carried on. Vanguard belongs to the funds and so to its customers, which means that it has no outside owners to feed with high fees. Today index funds hold more money in the United States than active share funds do.",
      "Had Bogle owned the company like other founders, he would have been a billionaire many times over. When he died in 2019, his fortune was estimated at some $80 million. Millions of savers have the rest.",
    ],
  },
  watch: [
    "Bogle writes about the United States. In India, active funds did better for a long time, though the lead has shrunk, above all in large companies.",
    "The same argument returns in every chapter.",
    "An index fund falls exactly as much as the market. Low cost is not low risk.",
  ],
  faqs: [
    { question: "Is one index fund really enough?", answer: "For the share part, a fund on the Nifty 500 covers most of the Indian market. Add fixed income, and perhaps a foreign index." },
    { question: "What about ETFs?", answer: "Bogle liked their low cost and disliked that people trade them. If you hold them, they are fine." },
    { question: "Does he allow any fun?", answer: "Yes. If you must pick shares, use at most 5% of your money and compare the result honestly after five years." },
  ],
  calculators: ["lumpsum-calculator", "sip-calculator", "expense-ratio-impact-calculator"],
} satisfies Note;
