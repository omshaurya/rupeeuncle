import type { Note } from "../../../types/blog";

export default {
  title: "Why does the rupee rise and fall?",
  definition: "The rupee’s value changes with how much people want rupees compared with other currencies. More demand makes it stronger, and less makes it weaker.",
  analogy: "Think of a seesaw. When more people sit on the dollar side, the rupee side goes down, even if nothing changed in India.",
  how: "Exports, foreign investment and money sent home bring dollars in and support the rupee. Imports, mainly oil and gold, send dollars out. The RBI does not fix a rate, but it buys and sells dollars to calm sharp moves.",
  types: [
    { name: "Depreciation", text: "The market makes the rupee weaker. A dollar costs more rupees." },
    { name: "Appreciation", text: "The rupee gets stronger. A dollar costs fewer rupees." },
    { name: "Floating rate", text: "Set by the market. India’s is a managed float." },
    { name: "Pegged rate", text: "Fixed by a government to another currency, as in the UAE." },
  ],
  example: "An exporter sells goods for $10,000. At ₹88 it receives ₹8,80,000, and at ₹91 it receives ₹9,10,000. An importer paying the same bill loses the ₹30,000 that the exporter gains.",
  sections: [
    {
      title: "The country’s two accounts",
      body: [
        "Everything that moves between India and the world is recorded in the balance of payments. It has two main parts.",
        {
          list: [
            "Current account: goods, services such as software, and money sent home by Indians abroad. India usually has a small deficit here, because it imports so much oil, gold and electronics.",
            "Capital account: foreign investment in Indian shares, bonds and factories, and loans from abroad. This usually brings dollars in and fills the gap.",
          ],
        },
        "When foreign investors sell Indian shares, the capital account shrinks. The gap opens, and the rupee falls.",
      ],
    },
    {
      title: "Inflation decides the long run",
      body: [
        "If prices rise 5% a year in India and 2% in the United States, a rupee loses value faster than a dollar. Over many years, the exchange rate tends to move by about that gap, around 3% a year.",
        "So a rupee that slowly weakens is not a sign of failure. At independence a dollar cost less than ₹5. India’s economy has grown enormously since then.",
      ],
    },
    {
      title: "What the RBI does",
      body: [
        "It holds foreign currency reserves worth hundreds of billions of dollars. When the rupee falls too fast, it sells some dollars. When too many come in, it buys. It aims to prevent panic, and not to defend a certain number, because a central bank that promises a fixed price can run out of dollars.",
      ],
    },
    {
      title: "Who gains and who loses",
      body: [
        {
          table: [
            ["A weaker rupee helps", "A weaker rupee hurts"],
            ["Software and medicine exporters", "Importers of oil, phones and machines"],
            ["Families who receive money from abroad", "Students who pay fees abroad"],
            ["Hotels with foreign guests", "Indian tourists abroad"],
            ["Indians who hold foreign shares", "Companies with dollar loans"],
          ],
        },
      ],
    },
  ],
  story: {
    title: "1991: gold on a plane to London",
    body: [
      "In 1990 oil prices jumped because of the Gulf War, Indian workers came home from the Gulf, and lenders lost confidence. By June 1991 the country had foreign currency for only about three weeks of essential imports.",
      "To raise dollars, India sent 47 tonnes of gold to the Bank of England and 20 tonnes to a Swiss bank as security for loans. In the first days of July the rupee was devalued twice, by about 9% and then 11%.",
      "The shock led to the reforms of that year: lower import duties, fewer licences and an open door for foreign investment. The large reserves India holds today are a direct result. Those who lived through that summer decided that it should never happen again.",
    ],
    source: { name: "Wikipedia: 1991 Indian economic crisis", url: "https://en.wikipedia.org/wiki/1991_Indian_economic_crisis" },
  },
  watch: [
    "A weaker rupee makes fuel, phones and foreign study cost more.",
    "A strong currency is not always good. It can hurt exports and jobs.",
    "Nobody can predict exchange rates reliably, so plan for both directions.",
  ],
  faqs: [
    { question: "One yen costs less than a rupee. Does that make the rupee stronger?", answer: "No. The number alone says nothing. Countries simply chose different units. What matters is how the value changes over time." },
    { question: "Can India make the rupee equal to the dollar?", answer: "By law it could rename its units, but prices and wages would change in the same proportion and nobody would be richer." },
    { question: "Should I buy dollars to protect myself?", answer: "If you will have costs in dollars, yes, a little at a time. Otherwise some money in international funds gives protection and a chance of growth." },
  ],
  calculators: ["inflation-calculator", "future-value-calculator"],
} satisfies Note;
