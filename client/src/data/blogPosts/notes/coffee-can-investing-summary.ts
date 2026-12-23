import type { Note } from "../../../types/blog";

export default {
  title: "Coffee Can Investing: summary and lessons",
  author: "Saurabh Mukherjea, Rakshit Ranjan and Pranab Uniyal, 2018",
  definition: "Coffee Can Investing applies an old American idea to India: buy a small number of consistently good companies, put them away for ten years, and do not touch them.",
  analogy: "In the American West people kept valuables in a coffee can under the mattress. The result depended only on what they put in, because nobody opened it. The authors want you to treat shares like that.",
  how: "The authors apply two filters to large and mid-sized Indian companies over ten years. The few that pass are bought in equal parts and held for a decade. The book also covers costs, property, small companies and financial planning.",
  typesTitle: "Key ideas",
  types: [
    { name: "Consistency", text: "Growth and good returns in each of ten years, and not on average." },
    { name: "Two filters", text: "Sales growth of 10% and return on capital of 15%, every year." },
    { name: "Patience", text: "No selling for ten years." },
    { name: "Low cost", text: "Every trade and fee you avoid is return." },
  ],
  example: "You put ₹10,000 in each of 15 companies. In ten years three lose 70%, six grow 10% a year, four 18% and two 25%. The total is about ₹5.6 lakh from ₹1.5 lakh, or 14.1% a year. The two best make up about 40% of the profit.",
  sections: [
    {
      title: "Why these two filters",
      body: [
        "Sales growth of 10% a year is roughly how fast the Indian economy grows in rupees. A company that manages this every year, through good and bad times, is gaining ground. Return on capital employed (ROCE) of 15% is a little above what the capital costs in India. A company below it makes its owners poorer as it grows.",
        "For banks the authors use growth in loans of 15% and return on equity of 15%. Usually fewer than 25 companies pass both tests.",
      ],
    },
    {
      title: "What the filters keep out",
      body: [
        {
          list: [
            "Companies that depend on commodity prices.",
            "Those with one brilliant year after five poor ones.",
            "Heavy borrowers.",
            "Fashionable businesses without a ten-year record.",
          ],
        },
        "They also keep out some great winners that had a bad year. The method accepts this.",
      ],
    },
    {
      title: "Why doing nothing is so hard",
      body: [
        "A share that rises 20% a year over ten years will probably have fallen by 30% at some point on the way. Friends will be earning more with something else. And the broker, the news and your own fingers all want action.",
        "The authors suggest that you write down on the first day why you bought, close the app, and use a separate account.",
      ],
    },
    {
      title: "On property and gold",
      body: [
        "The book is cool about both. After stamp duty, upkeep, tax and low rents, homes in large Indian cities have often returned less than people believe. It advises keeping the home you live in apart from your investments.",
      ],
    },
    {
      title: "If you want to try it",
      body: [
        {
          steps: [
            "Take only the part of your money that you do not need for ten years.",
            "Use a screener with the two filters over ten years.",
            "Read three annual reports of each company that passes. Look at auditors and dealings with relatives’ firms.",
            "Buy 12 to 15 in equal amounts, over a few months.",
            "Look once a year, and only for fraud.",
            "Compare the result with an index fund on the Nifty 500. If you do not beat it, use the fund.",
          ],
        },
      ],
    },
  ],
  story: {
    title: "The couple with the forgotten portfolio",
    body: [
      "The name goes back to an article by Robert Kirby in 1984. Kirby managed money for a client whose husband also followed the advice in his own account, but only half of it. He bought what Kirby recommended, about $5,000 each time, and never sold.",
      "When he died, his wife brought his portfolio in. Many of the holdings were worth little, several more than $100,000, and one more than $800,000. It had grown from a small purchase in a company that became Xerox. In total it was worth far more than the account that Kirby had managed with care, by buying and selling.",
      "Kirby admitted that he would certainly have sold Xerox long before. Winners grow only if nobody interrupts them.",
    ],
    source: { name: "Stingy Investor, quoting Kirby", url: "https://www.stingyinvestor.com/SI/articles/0602.shtml" },
  },
  watch: [
    "Good companies can become too expensive. Many quality shares in India moved little for several years after 2021.",
    "The results shown are tested on the past, partly with companies already known as winners.",
    "The authors manage money in this style, so they have an interest in it.",
  ],
  faqs: [
    { question: "Which companies pass today?", answer: "The list changes each year, and we do not recommend shares. Work it out yourself with a free screener and read the accounts." },
    { question: "Is there a mutual fund for this?", answer: "Several funds follow quality indices with similar ideas and low costs, for example on the Nifty 200 Quality 30." },
    { question: "What if one of my companies goes wrong?", answer: "The method accepts a few failures. Fraud is the exception for which the authors would open the can." },
  ],
  calculators: ["cagr-calculator", "lumpsum-calculator", "inflation-calculator"],
} satisfies Note;
