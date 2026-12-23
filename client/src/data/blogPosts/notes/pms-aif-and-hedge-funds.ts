import type { Note } from "../../../types/blog";

export default {
  title: "What are PMS, AIFs and hedge funds?",
  definition: "These are investment services for wealthy people and institutions. They have high minimum amounts, fewer rules than mutual funds, higher fees and more room for the manager to take risks.",
  analogy: "A mutual fund is a bus: a fixed route, a low fare and strict safety rules. A PMS is a hired car with a driver. A hedge fund is a racing car. It can be faster, and you should know what happens when it crashes.",
  how: "In a portfolio management service, or PMS, the shares are bought in your own demat account. In an alternative investment fund, or AIF, money is pooled for things such as startups, property or complex trading. Both charge a yearly fee, and often a share of the profit.",
  types: [
    { name: "PMS", text: "Minimum ₹50 lakh. You own the shares directly." },
    { name: "AIF Category I and II", text: "Startups, infrastructure, private companies and loans. Minimum usually ₹1 crore." },
    { name: "AIF Category III", text: "India’s version of hedge funds. May borrow and bet on falling prices." },
    { name: "SIF", text: "A newer type between mutual funds and PMS, with a minimum of ₹10 lakh." },
  ],
  example: "A PMS charges 1.5% a year plus 20% of profit above 10%. On ₹1 crore it earns 20%, or ₹20 lakh. The fixed fee is ₹1.5 lakh. The profit above 10%, after that fee, is ₹8.5 lakh, and 20% of it is ₹1.7 lakh. You keep ₹16.8 lakh, or 16.8% before tax.",
  sections: [
    {
      title: "Compare the four",
      body: [
        {
          table: [
            ["", "Mutual fund", "SIF", "PMS", "AIF"],
            ["Minimum", "₹100 to ₹500", "₹10 lakh", "₹50 lakh", "₹1 crore"],
            ["You own", "Units", "Units", "The shares", "Units"],
            ["Freedom of the manager", "Limited", "More", "A lot", "Most"],
            ["Leaving", "Any day", "Depends on the fund", "Fairly easy", "Often locked"],
            ["Profit share for the manager", "Rare", "Rare", "Common", "Common"],
          ],
        },
      ],
    },
    {
      title: "What hedge funds really do",
      body: [
        "The word comes from hedging, which means protecting. The first such fund, in 1949, bought good shares and sold borrowed weak ones, so that it could earn in any market. Today the name covers many styles:",
        {
          list: [
            "Long-short: buy what looks cheap and sell short what looks expensive.",
            "Arbitrage: earn from small price gaps between two markets.",
            "Macro: bet on interest rates and currencies.",
            "Quantitative: let computer models trade.",
          ],
        },
      ],
    },
    {
      title: "The effect of fees",
      body: [
        "Suppose an index fund and a hedge fund both earn 12% before costs. The index fund costs 0.2%. The hedge fund takes 2% a year plus 20% of the profit, which leaves about 8%.",
        "After 20 years ₹1 crore becomes about ₹9.3 crore in the first and ₹4.7 crore in the second. A manager must be far better than the market, and not just a little, to be worth that.",
      ],
    },
    {
      title: "Taxes and paperwork",
      body: [
        "In a PMS every sale is yours, so you owe tax each year even if you withdraw nothing. In a mutual fund, tax comes only when you sell units. For someone in a high slab this difference alone can cost 1% a year or more.",
      ],
    },
  ],
  story: {
    title: "Long-Term Capital Management: genius is not enough",
    body: [
      "In 1994 a hedge fund called Long-Term Capital Management opened in the United States. Two of its partners later won the Nobel Prize in economics. It found tiny price gaps between similar bonds, and borrowed roughly $25 for each dollar of its own to make them worth having. For several years it earned about 40% a year.",
      "In August 1998 Russia stopped paying its debts, and frightened investors sold everything except the safest bonds. The gaps, which should have closed, grew wider. The fund lost about $4.6 billion in a few months, and 14 banks had to put in money to stop it from pulling others down.",
      "The models were good. They had not allowed for a month in which everyone runs at once, and the borrowing left no time to wait.",
    ],
  },
  watch: [
    "A high minimum does not mean high quality.",
    "Money in an AIF can be locked for five to ten years.",
    "Ask for returns after all fees, and for every client, not only for the best portfolio.",
  ],
  faqs: [
    { question: "Can ordinary people invest in hedge funds?", answer: "In India, only through a Category III AIF with at least ₹1 crore, or in a limited way through the newer SIFs." },
    { question: "Is a PMS better than a mutual fund?", answer: "Some are and many are not. Compare it with an index fund after fees and tax over at least five years." },
    { question: "Are these products regulated?", answer: "Yes, SEBI registers them. But the rules assume that investors can judge the risks for themselves." },
  ],
  calculators: ["roi-calculator", "cagr-calculator", "xirr-calculator"],
} satisfies Note;
