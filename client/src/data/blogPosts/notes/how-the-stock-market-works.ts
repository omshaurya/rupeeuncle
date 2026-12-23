import type { Note } from "../../../types/blog";

export default {
  title: "How does the stock market work?",
  definition: "The stock market is where investors buy and sell shares of listed companies. An index, such as the Nifty 50, tracks a group of them in one number.",
  analogy: "It works like a vegetable mandi. Many buyers and sellers call out prices, and a deal happens when two of them agree. The index is like the average price of the basket.",
  how: "You place an order with a broker. The exchange matches it with someone who wants the opposite trade. SEBI regulates the market, and a clearing corporation makes sure both sides deliver.",
  types: [
    { name: "Primary market", text: "Companies sell new shares to investors, as in an IPO." },
    { name: "Secondary market", text: "Investors trade existing shares with each other." },
    { name: "Sensex", text: "30 large companies listed on the BSE." },
    { name: "Nifty 50", text: "50 large companies listed on the NSE." },
  ],
  example: "Suppose an index is at 25,000 and rises by 250 points. That is 1%. If it were at 50,000, the same 250 points would be only 0.5%, so look at the percentage and not the points.",
  sections: [
    {
      title: "What happens after you press Buy",
      body: [
        {
          steps: [
            "Your broker checks that you have the money and sends the order to the exchange.",
            "The exchange’s computer looks for the lowest price at which someone will sell. If it matches your order, the trade happens in a fraction of a second.",
            "A clearing corporation steps between the two sides. It becomes the seller to you and the buyer to the other person, so neither has to trust the other.",
            "The next working day, shares move to your demat account and money moves to the seller. This is called T+1 settlement.",
          ],
        },
        "All orders waiting to be matched make up the order book. The best buying price is the bid, the best selling price is the ask, and the gap between them is the spread. A busy share has a spread of a few paise. A rarely traded one can have a spread of several rupees, which is a cost you pay without noticing.",
      ],
    },
    {
      title: "How an index is built",
      body: [
        "The Nifty 50 and Sensex are weighted by free float, which is the value of the shares that the public can actually trade. A company with a 10% weight moves the index ten times as much as one with a 1% weight.",
        "So the index can rise on a day when most companies fall, if the few biggest ones do well. The list is reviewed regularly. Shrinking companies are dropped and growing ones are added.",
      ],
    },
    {
      title: "Who watches over it",
      body: [
        "SEBI makes the rules for companies, brokers and funds. The exchanges watch for unusual trades. If the main index moves 10%, 15% or 20% in a day, trading in the whole market stops for a while. Many single shares also have daily price limits. These pauses do not prevent losses. They give people time to think.",
      ],
    },
  ],
  story: {
    title: "March 2020: down 38% in two months, then back",
    body: [
      "The Nifty 50 was near 12,362 in the early weeks of 2020. As Covid-19 spread and India went into lockdown, it closed at 7,610 on 23 March 2020. That was a fall of about 38%. Trading was halted that day after the index hit its 10% limit.",
      "By November 2020 it was back above its old level. To recover from a 38% fall it had to rise about 62%. Those who sold in March locked in the loss. Those who had money they did not need for years, and left it alone, got it back in eight months.",
      "Do not take the speed as normal. After the crash of 2008 the recovery took far longer.",
    ],
    source: { name: "Equities India", url: "https://equitiesindia.com/glossary/covid-market-crash-march-2020" },
  },
  watch: [
    "Markets can fall sharply and stay down for years.",
    "Bull means rising and bear means falling. Neither tells you what comes next.",
    "Money you need within a few years should not depend on the market.",
  ],
  faqs: [
    { question: "What are the market’s hours?", answer: "The NSE and BSE trade shares from 9:15 am to 3:30 pm on working days, with a short opening session from 9:00 am. Exchanges publish a list of holidays each year." },
    { question: "Who is on the other side of my trade?", answer: "It could be a mutual fund, a foreign investor, a trading firm or someone like you. You are never told, and it does not matter, because the clearing corporation guarantees the trade." },
    { question: "Does my money go to the company when I buy a share?", answer: "Only in an IPO or another new issue. On an ordinary day you are buying from another investor, and the company receives nothing." },
  ],
  calculators: ["lumpsum-calculator", "sip-calculator"],
} satisfies Note;
