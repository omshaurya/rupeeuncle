import type { Note } from "../../../types/blog";

export default {
  title: "What are commodities?",
  definition: "Commodities are basic goods that are much the same whoever produces them, such as gold, crude oil, wheat and copper.",
  analogy: "One brand of phone is different from another, but a kilo of the same grade of sugar is a kilo of sugar. That sameness lets it trade at one price.",
  how: "Prices follow supply and demand. A poor monsoon lifts crop prices, and a slowdown lowers demand for metals and oil. Producers and buyers use futures contracts to fix a price early. In India these trade on exchanges such as MCX and NCDEX, under SEBI.",
  types: [
    { name: "Precious metals", text: "Gold and silver." },
    { name: "Energy", text: "Crude oil and natural gas." },
    { name: "Base metals", text: "Copper, aluminium and zinc." },
    { name: "Farm goods", text: "Grain, spices, cotton and oilseeds." },
  ],
  example: "A baker needs 10 tonnes of wheat in three months and agrees a price of ₹26,000 a tonne today. If wheat rises to ₹29,000, the baker has saved ₹30,000. If it falls, the baker still pays ₹26,000.",
  sections: [
    {
      title: "Spot and futures prices",
      body: [
        "The spot price is what you pay for delivery now. The futures price is for delivery on a later date. The gap covers storage, insurance and interest.",
        "When futures cost more than spot, the market is in contango. This is normal for goods that can be stored. When spot costs more, it is in backwardation, a sign that people need the goods urgently. A fund that always rolls into the next contract loses a little each month in contango, even if the spot price does not move.",
      ],
    },
    {
      title: "What moves each group",
      body: [
        {
          table: [
            ["Group", "Main driver", "Example"],
            ["Gold", "Interest rates, the dollar, fear", "Rises when people worry"],
            ["Crude oil", "OPEC decisions, wars, growth", "Rises when supply is cut"],
            ["Copper", "Building and electrical goods", "Seen as a sign of world growth"],
            ["Farm goods", "Rain, export bans, support prices", "Onions, sugar, wheat"],
          ],
        },
      ],
    },
    {
      title: "Hedgers and speculators",
      body: [
        "Hedgers use futures to remove a risk they already have. A jeweller who holds 5 kg of gold sells futures so that a price fall does not ruin the business. Speculators take that risk in the hope of profit.",
        "Each needs the other. Without speculators, the jeweller might find no one to trade with. But a private person who buys futures “to diversify” is a speculator, whatever the broker calls it.",
      ],
    },
    {
      title: "Ways to take part",
      body: [
        {
          list: [
            "Gold and silver ETFs: simple and without borrowing.",
            "Shares of producers, such as metal or oil companies. They depend on management and debt as well as on prices.",
            "Multi-asset funds that hold some commodities.",
            "Futures on MCX or NCDEX: for people who understand margin and can bear a large loss.",
          ],
        },
        "For most families gold is the only commodity worth holding, and even that in a small amount.",
      ],
    },
  ],
  story: {
    title: "The summer of the ₹200 tomato",
    body: [
      "In June 2023 tomatoes cost ₹20 to ₹40 a kilo in many Indian cities. By late July they were above ₹200 in some places. Heat had hurt the crop, rain had blocked the roads, and a farmer who had thrown tomatoes away in May because the price was too low had planted something else.",
      "Fast-food chains took tomatoes off the menu. Farmers who still had a crop earned more in a month than in years. They all planted tomatoes, and by September prices had fallen below ₹10 in some markets.",
      "This is the cycle of every commodity: a high price brings new supply, and new supply brings a low price. Traders say that the cure for high prices is high prices.",
    ],
  },
  watch: [
    "Commodities pay no interest or rent. You earn only if the price rises.",
    "Futures use borrowed exposure, so losses can be larger than your deposit.",
    "Prices react to weather, wars and the dollar, which are hard to predict.",
  ],
  faqs: [
    { question: "Are commodities a good protection against inflation?", answer: "Often in the short run, since they are part of it. Over decades many have only kept pace with prices, or fallen behind, because producers become more efficient." },
    { question: "What is a commodity super-cycle?", answer: "A period of ten years or more in which most commodities rise together, usually because a large country is industrialising, as China did after 2000." },
    { question: "Can I take delivery of the goods?", answer: "Some contracts end in delivery, in fixed lots and at approved warehouses. Small traders normally close the contract before that." },
  ],
  calculators: ["cagr-calculator", "gold-capital-gains-calculator"],
} satisfies Note;
