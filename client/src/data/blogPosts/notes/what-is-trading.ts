import type { Note } from "../../../types/blog";

export default {
  title: "What is trading?",
  definition: "Trading is buying and selling shares, currencies or commodities over short periods to profit from price changes. Investing means holding for years.",
  analogy: "An investor plants a mango tree and waits for fruit. A trader buys crates of mangoes in the morning and tries to sell them for more by evening.",
  how: "A trader decides when to enter, how much to risk and when to get out, before placing the order. Brokerage, taxes and the gap between buying and selling prices are paid on every trade, so small wins can disappear.",
  types: [
    { name: "Intraday", text: "Everything is sold by the end of the day." },
    { name: "Swing trading", text: "Held for days or weeks." },
    { name: "Positional trading", text: "Held for weeks or months." },
    { name: "Algorithmic trading", text: "A program places the orders by set rules." },
  ],
  example: "You have ₹1,00,000 and risk 1%, or ₹1,000, on each trade. You buy at ₹200 and will sell if it falls to ₹195. The risk is ₹5 a share, so you can buy 200 shares.",
  sections: [
    {
      title: "Trading and investing side by side",
      body: [
        {
          table: [
            ["", "Investing", "Trading"],
            ["Holds for", "Years", "Minutes to months"],
            ["Earns from", "Growth of the business", "Changes in price"],
            ["Decides with", "Accounts and prospects", "Price, volume and news"],
            ["Costs", "Small, paid rarely", "Paid on every trade"],
            ["Tax", "Capital gains", "Intraday is business income"],
            ["Time needed", "Hours a month", "Hours a day"],
          ],
        },
        "Neither is better morally. But investors as a group share the profits of companies, so all of them can win. Traders as a group only pass money to each other, and pay costs on the way. For each winner there must be a loser.",
      ],
    },
    {
      title: "What costs do to a day trader",
      body: [
        "You buy and sell shares worth ₹1,00,000 on the same day. Brokerage, STT, exchange charges, stamp duty and GST may come to about ₹50 to ₹80 in total, or 0.05% to 0.08%. The spread and delay may cost the same again.",
        "That sounds tiny. With two such trades a day over 240 days, it is 480 trades. At ₹120 each you pay ₹57,600 a year on capital of ₹1 lakh. You must earn more than 57% before you make your first rupee of profit.",
      ],
    },
    {
      title: "A trading plan on one page",
      body: [
        {
          steps: [
            "Which shares or index will I trade, and at what time?",
            "What must I see before I enter?",
            "Where will I get out if I am wrong? Set this before you buy.",
            "How much will I lose at most: per trade 1%, per day 2% to 3%?",
            "Where will I take profit?",
            "What will I write in my journal afterwards?",
          ],
        },
        "If you cannot fill this in, you do not have a method yet. Try it on paper for three months first. If it does not work with pretend money, it will not work with real money and a racing heart.",
      ],
    },
    {
      title: "The mind is the hardest part",
      body: [
        {
          list: [
            "Revenge trading: doubling the next trade to win back a loss.",
            "Moving the stop: “I will give it a little more room.”",
            "Taking small profits quickly and letting losses run. Most people do this, and it is exactly the wrong way round.",
            "Overconfidence after three good days.",
          ],
        },
      ],
    },
  ],
  story: {
    title: "Seven in ten lost money",
    body: [
      "In July 2024 SEBI published a study of people who trade shares within the day. In 2022–23, seven out of ten lost money. The number of such traders had grown to more than four times what it was in 2018–19, and almost half were under 30.",
      "Two findings are worth remembering. Those who traded most often did worst: among people with more than 500 trades in a year, eight out of ten lost. And the losers made more trades on average than the winners.",
      "If trading more made people better, the numbers would show the opposite.",
    ],
    source: { name: "Business Today, on SEBI’s study", url: "https://www.businesstoday.in/markets/story/seven-out-of-10-individual-intraday-traders-in-equity-cash-segment-make-losses-finds-sebi-study-438624-2024-07-24" },
  },
  watch: [
    "Most short-term traders lose money after costs.",
    "Never trade with borrowed money or money you need.",
    "Anyone who promises fixed trading returns is breaking the rules.",
  ],
  faqs: [
    { question: "How much can I earn from trading in a month?", answer: "No honest answer exists as a number. Most people lose. Professional traders are pleased with 15% to 25% in a year. Someone who promises 5% a month is selling something." },
    { question: "How is trading income taxed?", answer: "Intraday share trading is speculative business income, and futures and options are ordinary business income. Both are taxed at your slab rate, and you may need to keep accounts." },
    { question: "Are trading courses worth it?", answer: "Free material from NSE and SEBI covers the basics. Ask anyone who sells a course for three years of audited trading results. Few can show them." },
  ],
  calculators: ["brokerage-calculator", "stock-average-calculator"],
} satisfies Note;
