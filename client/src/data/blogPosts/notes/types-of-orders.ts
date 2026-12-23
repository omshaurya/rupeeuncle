import type { Note } from "../../../types/blog";

export default {
  title: "What are the types of orders in trading?",
  definition: "An order tells your broker what to buy or sell, how much, at what price and for how long. Choosing the right type protects you from bad prices and big losses.",
  analogy: "Ordering a taxi, you can say “take me now, whatever it costs” or “only if it is below ₹300”. The first is a market order and gets you there. The second is a limit order and may leave you waiting on the street.",
  how: "A market order trades at once at the best price available. A limit order waits for your price or better. A stop-loss order sleeps until the price reaches a level that you set, and then wakes up and sells, or buys.",
  types: [
    { name: "Market order", text: "Certain to trade, uncertain price." },
    { name: "Limit order", text: "Certain price, uncertain to trade." },
    { name: "Stop-loss order", text: "Becomes active when a trigger price is touched." },
    { name: "GTT order", text: "Good till triggered. Waits for months instead of one day." },
  ],
  example: "You own a share bought at ₹200 and place a stop-loss with a trigger at ₹190 and a limit of ₹189. If the price slides to ₹190, a sell order at ₹189 or better goes out. If bad news makes it open at ₹175 the next day, the order does not trade, because nobody will pay ₹189.",
  sections: [
    {
      title: "What the order book looks like",
      body: [
        {
          table: [
            ["Buyers (bid)", "Quantity", "Sellers (ask)", "Quantity"],
            ["₹199.95", "400", "₹200.05", "150"],
            ["₹199.90", "900", "₹200.20", "300"],
            ["₹199.80", "1,200", "₹200.60", "500"],
          ],
        },
        "You send a market order for 600 shares. You get 150 at ₹200.05, 300 at ₹200.20 and 150 at ₹200.60. Your average is ₹200.26, not ₹200.05. This difference is called slippage. A limit order at ₹200.20 would have bought 450 shares and left the rest waiting.",
      ],
    },
    {
      title: "Which order for which job",
      body: [
        {
          list: [
            "Buying a large company for the long term: a limit order close to the present price.",
            "Leaving at once because of serious news: a market order.",
            "Protecting a trade: a stop-loss order placed at the same time as the purchase.",
            "Buying only if the price falls to your level some day: a GTT order.",
          ],
        },
      ],
    },
    {
      title: "Stop-loss limit or stop-loss market",
      body: [
        "With a stop-loss limit order you choose the worst price you accept, so in a fast fall you may stay in. With a stop-loss market order you are surely out, perhaps at a poor price. In index and large shares many traders choose the second. Exchanges do not allow it for all contracts.",
      ],
    },
    {
      title: "Other words on the order screen",
      body: [
        {
          list: [
            "CNC or delivery: you keep the shares.",
            "MIS or intraday: the broker closes it by itself before the market shuts, and may charge a fee.",
            "IOC: trade what you can at once and cancel the rest.",
            "AMO: an after-market order, sent in the evening for the next morning.",
            "Bracket or cover order: an entry together with an exit.",
          ],
        },
      ],
    },
  ],
  story: {
    title: "5 October 2012: one order moves the Nifty by 900 points",
    body: [
      "Shortly before 10 in the morning a dealer at the broker Emkay Global wanted to sell shares worth ₹17 lakh. The number was typed into the wrong field, and orders to sell about ₹650 crore of Nifty shares went to the exchange, at market price.",
      "They swept away every waiting buyer. The Nifty fell more than 15% in seconds, and trading stopped for 15 minutes. Then the prices came back. The company had to cover a loss of about ₹51 crore, which was a large part of all it had.",
      "With limit orders the damage would have stopped at the first price that made no sense. Exchanges have since added limits on the size and price of orders. Your own check comes before all of them.",
    ],
  },
  watch: [
    "Use limit orders in shares that trade little. A market order there can cost you several percent.",
    "A stop-loss limits your loss, but cannot guarantee the price.",
    "Check the number of shares twice. An extra zero is a common and costly mistake.",
  ],
  faqs: [
    { question: "Is a market order bad?", answer: "No. In a very busy share and for a small quantity it is fine. The danger is in thinly traded shares, small options and the first minutes of the day." },
    { question: "Can the broker see my stop-loss and trade against it?", answer: "The orders go to the exchange, and the broker may not misuse them. But many people put stops at the same round numbers, so prices often touch them. Avoid ₹100 or ₹500 exactly." },
    { question: "Why was my limit order not filled although the price was reached?", answer: "Others with the same price were ahead of you in the queue, and the quantity ran out before your turn." },
  ],
  calculators: ["brokerage-calculator", "stock-average-calculator"],
} satisfies Note;
