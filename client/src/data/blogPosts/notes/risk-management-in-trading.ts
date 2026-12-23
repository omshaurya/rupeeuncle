import type { Note } from "../../../types/blog";

export default {
  title: "How do traders manage risk?",
  definition: "Risk management means deciding how much you can lose before thinking about how much you can win. It keeps a run of bad luck from ending your trading for good.",
  analogy: "A trapeze artist practises the fall into the net before the jump. The net does not make the act better. It makes sure there is another one tomorrow.",
  how: "Risk only a small part of your money on each trade, decide the exit in advance, and choose the size of the trade from these two. Set limits for a day and a month as well. When you reach one, stop.",
  types: [
    { name: "Position sizing", text: "How many shares to buy, so that a loss stays small." },
    { name: "Stop-loss", text: "The price at which you leave." },
    { name: "Risk-reward ratio", text: "What you may lose against what you may gain." },
    { name: "Drawdown limit", text: "The fall in your capital at which you take a break." },
  ],
  example: "You have ₹2,00,000 and risk 1%, or ₹2,000. You want to buy at ₹450 with a stop at ₹430. The risk is ₹20 a share, so you buy ₹2,000 ÷ ₹20 = 100 shares for ₹45,000. If the stop were ₹440, you could buy 200 shares with the same risk.",
  sections: [
    {
      title: "Ten losses in a row",
      body: [
        {
          table: [
            ["Risk per trade", "Left after 10 losses", "Gain needed to recover"],
            ["1%", "90.4%", "10.6%"],
            ["2%", "81.7%", "22.4%"],
            ["5%", "59.9%", "67.0%"],
            ["10%", "34.9%", "186.8%"],
            ["20%", "10.7%", "831.3%"],
          ],
        },
        "A method that wins half the time will have ten losses in a row sooner or later, if you trade long enough. At 1% it is an unpleasant month. At 20% it is the end.",
      ],
    },
    {
      title: "You can be wrong more often than right",
      body: [
        "Suppose that you lose ₹1,000 when wrong and gain ₹2,500 when right, and that you are right only 4 times in 10. Over 10 trades you gain ₹10,000 and lose ₹6,000, so you are ₹4,000 ahead before costs.",
        "Now turn it round. Someone is right 8 times in 10, gains ₹500 each time and loses ₹2,500 when wrong. That is ₹4,000 minus ₹5,000, a loss of ₹1,000. The share of winning trades tells you nothing without the sizes.",
      ],
    },
    {
      title: "Rules that professionals use",
      body: [
        {
          steps: [
            "Risk no more than 1% per trade and 5% to 6% on all open trades together.",
            "Stop for the day after losing 3%.",
            "Halve your size after a fall of 10%, and stop to review after 20%.",
            "Remember that five bank shares are one trade and not five.",
            "Keep a journal: reason, size, result and mood.",
            "Take out a part of the profits each month.",
          ],
        },
      ],
    },
    {
      title: "The same ideas for investors",
      body: [
        "You may never trade, but position size matters to you as well. If one share is 40% of your savings and it halves, you lose 20% of everything. Keep single shares below 5% to 10%, and decide on a day without stress what would make you sell.",
      ],
    },
  ],
  story: {
    title: "Barings: 233 years, one trader",
    body: [
      "Barings was a bank in London, founded in 1762, that had once lent money to buy Louisiana for the United States. In the early 1990s Nick Leeson, a trader in Singapore in his twenties, was expected to earn small, safe profits on Japanese share futures.",
      "He hid his losses in a secret account and doubled his bets to win them back. He also ran the office that checked his own trades. In January 1995 an earthquake in Kobe sent Japanese shares down. By late February he had lost £827 million, more than the bank’s whole capital. ING bought Barings for one pound.",
      "Every rule above was broken: no limit, no stop, adding to losers, and nobody independent looking. A person who trades alone at home also has no one to check. Your written rules are the only colleague you have.",
    ],
  },
  watch: [
    "Never add to a losing trade to “average down”.",
    "A stop-loss does not protect you from a gap overnight, so size matters more than the stop.",
    "If you are losing sleep, your position is too large.",
  ],
  faqs: [
    { question: "What is the 1% rule?", answer: "You lose at most 1% of your capital if a trade goes wrong. It does not mean that you use only 1% of your money in the trade." },
    { question: "Where should I place a stop?", answer: "At the price where your reason for the trade is no longer true, and not at the loss that feels acceptable. Then adjust the number of shares." },
    { question: "Do long-term investors need a stop-loss?", answer: "Usually not at a fixed price, since good companies often fall 20% to 30% on the way up. Use a change in the business as your signal, and spread your money." },
  ],
  calculators: ["brokerage-calculator", "stock-average-calculator", "fno-margin-estimator"],
} satisfies Note;
