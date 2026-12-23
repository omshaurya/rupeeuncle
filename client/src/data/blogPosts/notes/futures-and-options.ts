import type { Note } from "../../../types/blog";

export default {
  title: "What are futures and options?",
  definition: "Futures and options, or F&O, are contracts whose value depends on something else, such as a share or an index. They are also called derivatives.",
  analogy: "A future is agreeing today to buy a flat next month at a set price, whatever happens. An option is paying a small token for the right to buy it, which you can walk away from.",
  how: "You put down a part of the contract’s value, called margin, or pay a premium for an option. A small price move then has a large effect on your money. Contracts end on an expiry date, and many options are worth nothing by then.",
  types: [
    { name: "Futures", text: "Both sides must complete the deal." },
    { name: "Call option", text: "The right to buy at a set price." },
    { name: "Put option", text: "The right to sell at a set price." },
    { name: "Hedging", text: "Using these contracts to protect something you already own." },
  ],
  example: "You buy a call option on 100 shares with a set price of ₹500 and pay ₹15 a share, or ₹1,500. If the share ends at ₹530, you make ₹30 − ₹15, or ₹1,500 in all. At ₹500 or below you lose the full ₹1,500.",
  sections: [
    {
      title: "Futures, with a calculation",
      body: [
        "One lot of a share future is 500 shares at ₹1,000, a contract of ₹5,00,000. You put down a margin of about ₹1,00,000. If the price rises to ₹1,030, you gain ₹15,000, or 15% of your margin. If it falls to ₹970, you lose ₹15,000. Gains and losses move between accounts every evening, which is called marking to market.",
        "Since late 2024 a new index contract must be worth at least ₹15 lakh, so that small savers think twice.",
      ],
    },
    {
      title: "Options, with a picture in numbers",
      body: [
        "A call with a strike of ₹500 costs ₹15 for each share.",
        {
          table: [
            ["Share price at expiry", "Buyer of the call", "Seller of the call"],
            ["₹480", "−₹15", "+₹15"],
            ["₹500", "−₹15", "+₹15"],
            ["₹515", "Nil", "Nil"],
            ["₹530", "+₹15", "−₹15"],
            ["₹600", "+₹85", "−₹85"],
          ],
        },
        "The buyer has a limited loss and an open gain, and usually loses. The seller has a small limited gain and an open loss, and usually wins a little, until one day the loss is enormous. Neither side has free money.",
      ],
    },
    {
      title: "Why most option buyers lose",
      body: [
        "An option’s price has two parts. Intrinsic value is what it would be worth if it ended now. Time value is hope, and it melts every day, fastest in the last week. So you must be right about three things: the direction, the size of the move and the date.",
        "An out-of-the-money weekly option for ₹3 looks cheap. It is cheap for the same reason that a lottery ticket is.",
      ],
    },
    {
      title: "The honest use: protection",
      body: [
        "You own shares worth ₹10 lakh and are worried about the next two months. You buy index put options for ₹20,000. If the market falls 15%, your shares lose about ₹1.5 lakh and the puts may gain most of that back. If it does not fall, you have lost ₹20,000, like any insurance premium.",
        "This is what derivatives were invented for.",
      ],
    },
    {
      title: "Costs went up in 2026",
      body: [
        "From 1 April 2026 the securities transaction tax is 0.05% on selling a future and 0.15% of the premium on selling an option. On a futures contract of ₹15 lakh that is ₹750 each time you sell, whether you make money or not.",
      ],
    },
  ],
  story: {
    title: "Jane Street and expiry day",
    body: [
      "In July 2025 SEBI accused the American trading firm Jane Street of moving Indian indices. According to the order, it bought large amounts of bank shares and futures in the morning, which lifted the index, while it held a far bigger bet in options that would gain if the index fell. Later in the day it sold the shares. SEBI put the unlawful gains at about ₹4,843 crore.",
      "Jane Street denies this and says it was ordinary arbitrage. It paid the sum into an escrow account and appealed. In December 2026 the tribunal gave it only a part of the documents it had asked for, and there was still no final decision.",
      "Whoever is right, look at who was in the market on those days: a firm with some of the best mathematicians and fastest computers in the world on one side, and hundreds of thousands of people with a phone on the other. About 88% of individual traders lost money in F&O in 2025–26.",
    ],
    source: { name: "Moneylife", url: "https://www.moneylife.in/article/jane-street-gets-partial-relief-from-sat-sebi-told-to-share-additional-documents/82403.html" },
  },
  watch: [
    "SEBI found that about 88% of individual F&O traders lost money in 2025–26, and 91% the year before.",
    "Selling options can lose far more than the premium you receive.",
    "Learn the terms with no money at stake first.",
  ],
  faqs: [
    { question: "Can I lose more than I invested?", answer: "As a buyer of options, no. As a seller of options or in futures, yes, and by a lot." },
    { question: "How is F&O income taxed?", answer: "As business income at your slab rate. Losses can be carried forward for eight years if you file on time." },
    { question: "How can I learn safely?", answer: "Trade on paper for six months and write down every trade with its costs. If the total is negative, you have saved real money." },
  ],
  calculators: ["fno-margin-estimator", "brokerage-calculator"],
} satisfies Note;
