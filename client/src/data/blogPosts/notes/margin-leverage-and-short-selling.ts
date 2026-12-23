import type { Note } from "../../../types/blog";

export default {
  title: "What are margin, leverage and short selling?",
  definition: "Leverage means trading with more money than you have. Margin is the deposit you put down for it. Short selling means selling something you do not own first, in the hope of buying it back cheaper.",
  analogy: "Leverage is a long lever: a small push at one end moves a heavy stone at the other. It works just as well when the stone rolls towards you.",
  how: "Your broker lends you a part of the money, or lets you hold a contract for a deposit. Gains and losses are worked out on the full amount. If losses eat into your deposit, you get a margin call: add money, or the broker closes your position.",
  types: [
    { name: "Intraday margin", text: "For trades closed the same day. At most about five times your money in shares." },
    { name: "Margin trading facility (MTF)", text: "You borrow for days or months and pay interest." },
    { name: "Futures margin", text: "A deposit of roughly 10% to 20% or more of the contract." },
    { name: "Short selling", text: "Within the day in shares, or for longer through futures or borrowed shares." },
  ],
  example: "You have ₹20,000 and buy shares for ₹1,00,000 with five times leverage. A rise of 2% earns ₹2,000, which is 10% of your money. A fall of 2% costs you 10%. A fall of 20% wipes out everything you had.",
  sections: [
    {
      title: "What leverage does to survival",
      body: [
        {
          table: [
            ["Leverage", "Fall that wipes you out", "How often a large share falls that much"],
            ["1 time", "100%", "Almost never"],
            ["2 times", "50%", "In a severe crash"],
            ["5 times", "20%", "Every few years"],
            ["10 times", "10%", "Perhaps yearly"],
            ["20 times", "5%", "Several times a year"],
          ],
        },
        "Leverage does not change how good your ideas are. It changes how long you can be wrong. A person without debt can wait for a share to recover. A person with ten times leverage has been sold out before lunch.",
      ],
    },
    {
      title: "A margin call, step by step",
      body: [
        {
          steps: [
            "You borrow through MTF: ₹50,000 of your own and ₹50,000 from the broker, for shares worth ₹1 lakh.",
            "The shares fall 25% to ₹75,000. You still owe ₹50,000, so your part is now ₹25,000.",
            "The broker requires, say, 40% of ₹75,000, or ₹30,000. You are ₹5,000 short.",
            "You add ₹5,000, or the broker sells some of your shares at today’s low price.",
          ],
        },
        "This is why falls speed up. Forced sellers do not care about value.",
      ],
    },
    {
      title: "How short selling works",
      body: [
        "You think that a share at ₹500 is too expensive. You sell 100 shares in the morning without owning them, and receive ₹50,000. In the afternoon you buy 100 at ₹480 for ₹48,000 and give them back. You earn ₹2,000 minus costs. If the price goes to ₹530 instead, you lose ₹3,000.",
        "If you cannot buy them back before the close, the exchange buys them in an auction at your cost. This can be very expensive when a share is locked at its upper limit.",
      ],
    },
    {
      title: "Is short selling harmful?",
      body: [
        "It is often blamed for market falls. But short sellers also search for fraud, because they earn when the truth comes out, and they bring sellers into a market that has become too excited. SEBI allows it for all investors and bans “naked” shorting, where the shares are not delivered in the end.",
      ],
    },
  ],
  story: {
    title: "GameStop: when the crowd squeezed the funds",
    body: [
      "In January 2021 several hedge funds had sold short the shares of GameStop, an old chain of video game shops in the United States. More shares had been sold short than were freely traded. Users of an internet forum noticed this and began to buy.",
      "As the price rose, the short sellers had to buy back to limit their loss, and that drove the price even higher. This is a short squeeze. The share began the month below $20 and touched $483 on 28 January. One fund, Melvin Capital, lost 53% in that month and closed the year after.",
      "Then the price fell by nearly 90% within weeks. Many of the small investors who had joined at $300 for the fun of it lost their savings. Leverage hurt the professionals, and the crowd hurt itself.",
    ],
  },
  watch: [
    "Your loss can be greater than your deposit, and you owe the difference.",
    "A short seller’s loss has no upper limit, because a price can rise for ever.",
    "MTF interest of 10% to 18% a year is charged daily, whether you win or lose.",
  ],
  faqs: [
    { question: "Is a home loan leverage too?", answer: "Yes. But nobody sends you a margin call when flat prices fall, as long as you pay the EMI. That makes it much safer than borrowing against shares." },
    { question: "Does a delivery purchase involve leverage?", answer: "No, if you pay in full. The most you can lose is what you put in." },
    { question: "Can I pledge my shares for margin?", answer: "Yes. The broker accepts them at less than their value, which is called a haircut. If the market falls, your trade and your security lose value on the same day." },
  ],
  calculators: ["fno-margin-estimator", "brokerage-calculator"],
} satisfies Note;
