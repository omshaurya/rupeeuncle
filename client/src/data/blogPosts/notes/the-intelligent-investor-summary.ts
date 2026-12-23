import type { Note } from "../../../types/blog";

export default {
  title: "The Intelligent Investor: summary and lessons",
  author: "Benjamin Graham, 1949",
  definition: "The Intelligent Investor teaches value investing: work out what a business is worth, and buy only when the price is well below that. Warren Buffett, who studied under Graham, has called it by far the best book on investing.",
  analogy: "An engineer who expects lorries of 10 tonnes builds a bridge for 15. The extra five are not wasted. They are there for the day when the engineer’s sums turn out to be wrong. Graham wants the same gap between price and value.",
  how: "Graham separates investing from speculation, shows how to treat the market’s moods, and gives rules for two kinds of people: the defensive investor, who wants little work and few mistakes, and the enterprising one, who is ready to study.",
  typesTitle: "Key ideas",
  types: [
    { name: "Mr Market", text: "A moody partner who offers you a new price every day. Use the offer or ignore it." },
    { name: "Margin of safety", text: "Pay clearly less than your estimate of the value." },
    { name: "Investor or speculator", text: "An investor studies, protects the capital and expects a fair return." },
    { name: "Know yourself", text: "Your own behaviour is your worst enemy and best tool." },
  ],
  example: "You estimate that a share is worth ₹500. With a margin of safety of 30%, you buy at ₹350 or less. If you were too optimistic and it is worth only ₹400, you have still bought well. At ₹480, the same mistake would cost you ₹80 a share.",
  sections: [
    {
      title: "Mr Market in detail",
      body: [
        "Imagine that you own a part of a business with a partner called Mr Market. Every morning he names a price at which he will buy your share or sell you his. On some days he is thrilled and names a very high price. On others he is in despair and names a very low one.",
        "He does not mind being ignored. He will come again tomorrow. You are free to use his foolish prices, and foolish only if you let his mood become yours.",
      ],
    },
    {
      title: "Rules for the defensive investor",
      body: [
        {
          steps: [
            "Keep between 25% and 75% in shares and the rest in good bonds. Begin with half and half.",
            "Hold 10 to 30 large, sound companies.",
            "Look for a long record of profits and dividends.",
            "Do not pay too much compared with average profits.",
            "Invest a fixed sum regularly, whatever the market does.",
            "Rebalance when the mix has drifted.",
          ],
        },
        "In a later edition Graham added that an index fund would do for most people. That advice has aged very well.",
      ],
    },
    {
      title: "The enterprising investor",
      body: [
        "This is not someone who takes more risk. It is someone who puts in more work, treats investing like a business, and looks at unpopular large companies or special situations. Graham warns that a middle way does not pay. Half the effort does not bring half the extra return, but often a worse result than doing nothing.",
      ],
    },
    {
      title: "Price and quality together",
      body: [
        "Graham’s most repeated idea is that no company is so good that it is a sound purchase at any price. His pupil Buffett later moved a little: better a wonderful business at a fair price than a fair one at a wonderful price. Both agree that the price matters.",
      ],
    },
    {
      title: "Trying it in India",
      body: [
        {
          list: [
            "Decide on your mix of shares and fixed income, and write it down.",
            "For each share, write one page: what it does, what you think it is worth, and why.",
            "Buy only below your limit, and be ready to wait for years.",
            "If this sounds like too much work, you are a defensive investor. Buy an index fund and be proud of it.",
          ],
        },
      ],
    },
  ],
  story: {
    title: "The teacher who learned from ruin",
    body: [
      "Graham was already rich when the crash of 1929 came. He had bought partly with borrowed money, and by 1932 his fund had lost about 70%. He spent years earning it back for his clients and sold his large apartment.",
      "The margin of safety is not a theory from a desk. It comes from someone who had seen what happens without it.",
      "There is a twist. The best investment he ever made broke his own rules. In 1948 his firm put about a quarter of its money in one insurance company, GEICO, and earned more from it than from all his other investments together. He tells this in the last pages, honestly, and says that luck and judgement both played a part.",
    ],
  },
  watch: [
    "The company examples are more than fifty years old, and the book is slow to read.",
    "Strict limits such as a P/E below 15 leave out most good Indian companies today.",
    "A low price alone can be a trap. Some businesses are cheap because they are dying.",
  ],
  faqs: [
    { question: "Is it too difficult for beginners?", answer: "As a first book, yes. Read chapters 8 and 20 first, on Mr Market and the margin of safety. Buffett says that they are the most important." },
    { question: "Which edition should I buy?", answer: "The revised edition with comments by Jason Zweig, which explains the old examples with newer ones." },
    { question: "Does value investing still work?", answer: "Cheap shares have beaten expensive ones over most long periods, but there have been stretches of ten years when they did not. It asks for patience." },
  ],
  calculators: ["cagr-calculator", "stock-average-calculator", "dividend-yield-calculator"],
} satisfies Note;
