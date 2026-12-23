import type { Note } from "../../../types/blog";

export default {
  title: "What are the Greeks and basic option strategies?",
  definition: "The Greeks are numbers that show how an option’s price reacts to changes in the share price, time and nervousness in the market. Strategies combine options to limit cost or risk.",
  analogy: "The Greeks are the dials on a dashboard. Delta is your speed, theta is the fuel that burns even while you stand still, and vega shows how rough the road is. Driving without looking at them is possible, but not for long.",
  how: "An option’s price depends on the share price, the strike, the time left, interest rates and expected swings, called implied volatility. Each Greek isolates one of them. Traders add up the Greeks of all their options to see what would hurt them.",
  types: [
    { name: "Delta", text: "How much the option moves when the share moves ₹1." },
    { name: "Theta", text: "How much value it loses each day." },
    { name: "Vega", text: "How much it changes when implied volatility changes by 1 point." },
    { name: "Gamma", text: "How quickly delta itself changes. Highest near expiry." },
  ],
  example: "A call costs ₹20, with a delta of 0.5, theta of −1 and vega of 0.8. Over two days the share rises by ₹4 and volatility drops by 3 points. The change is about 4 × 0.5 − 2 × 1 − 3 × 0.8 = 2 − 2 − 2.4, or −₹2.40. The share went up and you lost money.",
  sections: [
    {
      title: "In, at and out of the money",
      body: [
        {
          table: [
            ["Share at ₹1,000", "Call", "Put"],
            ["Strike ₹950", "In the money by ₹50", "Out of the money"],
            ["Strike ₹1,000", "At the money", "At the money"],
            ["Strike ₹1,050", "Out of the money", "In the money by ₹50"],
          ],
        },
        "The deeper in the money, the more an option behaves like the share. The further out, the more it behaves like a lottery ticket. Delta is also a rough guide to the chance of ending in the money: a delta of 0.10 means about one in ten.",
      ],
    },
    {
      title: "Four strategies in plain words",
      body: [
        {
          list: [
            "Covered call: you own the shares and sell a call above the price. You collect a premium and give up gains beyond the strike.",
            "Protective put: you own the shares and buy a put. Insurance.",
            "Bull call spread: buy a call and sell a higher one. Cheaper, with a capped gain.",
            "Straddle: buy a call and a put at the same strike. You need a very large move in either direction.",
          ],
        },
      ],
    },
    {
      title: "A bull call spread in numbers",
      body: [
        "A share is at ₹1,000. You buy the ₹1,000 call for ₹30 and sell the ₹1,050 call for ₹12. The cost is ₹18, and that is your largest loss. The largest gain is ₹50 − ₹18 = ₹32. You break even at ₹1,018.",
        "With only the first call you would have paid ₹30 and needed ₹1,030. You have given up what lies beyond ₹1,050 to be right more often.",
      ],
    },
    {
      title: "Implied volatility and India VIX",
      body: [
        "India VIX shows how much movement option prices expect in the Nifty over the next 30 days, as a yearly figure. A VIX of 16 means about 16 ÷ √12, or 4.6%, up or down in a month, about two times in three.",
        "It usually jumps when the market falls. Protection costs most just when everybody wants it, so plan ahead.",
      ],
    },
  ],
  story: {
    title: "Picking up coins in front of a steamroller (an illustration)",
    body: [
      "A trader with ₹10 lakh sells far out-of-the-money index options every week. Each week brings about ₹8,000. After a year, 50 of 52 weeks have been profitable, and there is ₹3.9 lakh of profit. Friends ask for lessons.",
      "Then, over one weekend, there is terrible news. On Monday the index opens 7% lower. Options sold for ₹4 now cost ₹400. There was no chance to get out in between. The loss is ₹14 lakh: the whole profit, the whole capital and ₹10,000 more, owed to the broker.",
      "A record of 96% winning weeks said nothing about the size of the loss in the week that mattered. Always ask what the worst week would look like.",
    ],
  },
  watch: [
    "Strategies with fancy names still carry risk, and pay costs on two to four contracts each time.",
    "Before results or elections options are expensive, and lose value the next day even if you guess the direction correctly.",
    "Selling options without protection has ruined professionals.",
  ],
  faqs: [
    { question: "Do I need to calculate the Greeks myself?", answer: "No. Your broker’s option chain or a free calculator shows them. You need to understand what they mean for your position." },
    { question: "What is a good strategy for beginners?", answer: "None that involves selling uncovered options. If you own at least one full lot of a share, a covered call is the easiest to understand. Most people do not need options at all." },
    { question: "What is a weekly expiry?", answer: "Contracts that end within the week. SEBI now allows each exchange to offer them on one index only, because these contracts were attracting most of the gambling." },
  ],
  calculators: ["fno-margin-estimator", "brokerage-calculator"],
} satisfies Note;
