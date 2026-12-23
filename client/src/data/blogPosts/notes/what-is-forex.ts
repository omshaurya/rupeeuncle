import type { Note } from "../../../types/blog";

export default {
  title: "What is forex?",
  definition: "Forex, or foreign exchange, is the swapping of one currency for another. The exchange rate is the price of one currency in terms of the other.",
  analogy: "A currency is like a ticket that works in only one country’s fair. At the border there is a counter that swaps tickets, and the rate on its board changes all day.",
  how: "Banks, companies, travellers and governments all trade currencies. Rates are quoted in pairs. If USD/INR is 90, one US dollar costs ₹90. Dealers buy at one rate and sell at a slightly higher one, and that gap is their earning.",
  types: [
    { name: "Spot", text: "Exchange now, at today’s rate." },
    { name: "Forward", text: "Fix a rate today for a later date. Used by importers and exporters." },
    { name: "Futures and options", text: "Standard contracts traded on an exchange." },
    { name: "Travel forex", text: "Cash, forex cards and transfers abroad." },
  ],
  example: "Suppose a course costs $20,000. At ₹85 to the dollar that is ₹17,00,000. If the rupee weakens to ₹90, the same course costs ₹18,00,000, although its price in dollars has not changed.",
  sections: [
    {
      title: "How to read a quote",
      body: [
        "In USD/INR = 90.00, the first currency is the one being bought, and the second is the price. If it goes to 91, the dollar has become stronger and the rupee weaker.",
        "A bank might show 88.20 / 91.80 for cash. It buys dollars from you at ₹88.20 and sells them to you at ₹91.80. If you change ₹91,800 into $1,000 and straight back, you get ₹88,200. That missing ₹3,600, nearly 4%, is the cost, even at a counter that says “zero commission”.",
      ],
    },
    {
      title: "Which way to pay abroad?",
      body: [
        {
          table: [
            ["Way", "Typical extra cost", "Good for"],
            ["Forex card", "1% to 2%, rate fixed when you load it", "Trips"],
            ["Credit card without foreign markup", "0% to 1%", "Hotels and shops"],
            ["Ordinary credit or debit card", "2% to 3.5% and GST", "Emergencies"],
            ["Cash from an authorised dealer", "2% to 4%", "Taxis and small shops"],
            ["Airport counter", "Often 5% to 10%", "Avoid"],
            ["UPI abroad, where accepted", "Around 1% to 3%", "Small payments in some countries"],
          ],
        },
        "If a foreign shop asks whether you want to pay in rupees, say no. Choose the local currency, because its conversion rate is worse than your bank’s.",
      ],
    },
    {
      title: "Why companies use forwards",
      body: [
        "An importer must pay $1 lakh in three months. At ₹90 that is ₹90 lakh. If the rupee slips to ₹93, it costs ₹3 lakh more and the profit may be gone. So the importer agrees a forward at ₹90.60 today. The cost is now known. If the rupee improves, the importer does not gain, but that was never the aim.",
        "Families can do a small version: if you must pay fees abroad next year, buy a part of the currency every few months.",
      ],
    },
    {
      title: "What the law allows",
      body: [
        "Under FEMA, a resident may trade currency pairs only on recognised Indian exchanges, and should have a real exposure behind the trade. Sending money to a foreign forex or “CFD” platform to speculate is not permitted, even if the app works in India. The RBI publishes an alert list of such names.",
      ],
    },
  ],
  story: {
    title: "Summer 2013: the fee that grew by a quarter",
    body: [
      "In May 2013 a dollar cost about ₹54. Then the head of the US central bank hinted that it would soon buy fewer bonds. Investors pulled money out of countries such as India. On 28 August the dollar touched almost ₹69.",
      "A student who had planned for a $20,000 fee at ₹54 needed ₹10.8 lakh. In late August it cost about ₹13.8 lakh. Nothing had changed at the university or in the family.",
      "The rupee recovered a part of this within weeks, after the RBI brought in dollars with special deposits. But fees have a due date. If you will have to pay in a foreign currency, do not leave the whole amount to the last month.",
    ],
  },
  watch: [
    "Residents may trade forex only through authorised dealers, recognised exchanges and platforms approved by the RBI.",
    "Many forex trading apps advertised online are not authorised. Using one can bring penalties under FEMA.",
    "Compare the full cost of a transfer, including the markup hidden in the rate.",
  ],
  faqs: [
    { question: "How big is the forex market?", answer: "It is the largest market in the world, with trades worth several trillion dollars every day. Most of it is between banks and large institutions." },
    { question: "Is forex trading a good way to earn?", answer: "For individuals, rarely. Moves are small, so people borrow heavily to make them count, and costs and leverage finish most accounts." },
    { question: "How much cash can I carry abroad?", answer: "Up to $3,000 in notes per trip to most countries, and the rest on a card. Coming back, you must declare more than $5,000 in cash." },
  ],
  calculators: ["future-value-calculator", "child-education-calculator"],
} satisfies Note;
