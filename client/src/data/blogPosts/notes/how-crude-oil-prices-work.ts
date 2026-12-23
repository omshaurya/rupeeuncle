import type { Note } from "../../../types/blog";

export default {
  title: "How do crude oil prices work?",
  definition: "Crude oil is unrefined petroleum. Its price is set in world markets by supply and demand, and it reaches you through petrol, transport, plastics, food and the value of the rupee.",
  analogy: "Oil is the salt in the world’s cooking. You rarely eat it by itself, but it is in nearly every dish, and when its price jumps, the whole meal costs more.",
  how: "Oil is sold in barrels of about 159 litres and priced in dollars. Producers, refiners and traders agree prices on exchanges. India imports close to nine-tenths of the crude it uses, so a higher price sends more dollars out of the country and weakens the rupee.",
  types: [
    { name: "Brent", text: "From the North Sea. The benchmark for most of the world." },
    { name: "WTI", text: "From the United States." },
    { name: "Indian basket", text: "A mix that reflects what Indian refineries buy." },
    { name: "OPEC+", text: "A group of producers, led by Saudi Arabia and Russia, that agrees how much to pump." },
  ],
  example: "At $80 a barrel and ₹90 a dollar, a barrel costs ₹7,200, or about ₹45 a litre. If crude rises to $100 and the rupee falls to ₹92, the barrel costs ₹9,200, up 28%, although the dollar price rose only 25%.",
  sections: [
    {
      title: "From the well to your tank",
      body: [
        "What you pay for a litre of petrol has several layers: crude oil and refining, the oil company’s margin, the dealer’s commission, central excise duty and state VAT. In many states taxes are more than a third of the price.",
        "This explains two things people complain about. When crude falls sharply, petrol falls only a little, and governments often use the moment to raise duty. And the same litre costs several rupees more or less when you cross a state border.",
      ],
    },
    {
      title: "Who controls the price?",
      body: [
        {
          list: [
            "Producers: OPEC+ can raise prices by pumping less, as long as its members keep their word.",
            "Shale oil in the United States: companies start drilling when prices are high, and this limits the rise.",
            "Demand: a slowdown in China or Europe pulls prices down.",
            "Fear: a threat to a narrow sea route such as the Strait of Hormuz adds a “risk premium” overnight.",
          ],
        },
      ],
    },
    {
      title: "Winners and losers in India",
      body: [
        {
          table: [
            ["If oil gets cheaper", "Effect"],
            ["Paint, tyre and plastics makers", "Lower costs"],
            ["Airlines", "Lower fuel bill, their largest cost"],
            ["Oil producers such as ONGC", "Lower income"],
            ["The rupee and inflation", "Under less pressure"],
            ["Families", "Slowly cheaper transport and goods"],
          ],
        },
        "As a rough guide, each $10 rise in a barrel adds more than $12 billion to India’s yearly import bill.",
      ],
    },
    {
      title: "How can you invest in oil?",
      body: [
        "Buying and storing oil is not possible for a household. Futures must be rolled every month, and that can eat up the gain. Shares of oil companies are a business with its own risks, including price control by the government. For most people the sensible response to expensive oil is a smaller car, and not a trade.",
      ],
    },
  ],
  story: {
    title: "20 April 2020: oil for less than nothing",
    body: [
      "In April 2020 the world stopped travelling, and oil kept coming out of the ground. Storage tanks in the United States were nearly full. On 20 April, one day before the May contract ended, anyone who held it would have to collect real barrels in a town in Oklahoma. Traders without a tank paid others to take the contract. The price of WTI closed at minus $37.63.",
      "In India the MCX contract was linked to that price. Trading had closed early because of the lockdown, so nobody could get out. The exchange settled it at minus ₹2,884 a barrel. People who had bought at ₹1,000 thought that they could lose ₹1,000 a barrel at most. They lost almost four times that.",
      "“The price cannot fall below zero” had seemed too obvious to check.",
    ],
    source: { name: "Business Standard", url: "https://www.business-standard.com/amp/article/markets/mcx-creates-history-of-sorts-settles-april-crude-oil-contract-in-negative-120042101606_1.html" },
  },
  watch: [
    "The price at the pump includes large taxes, so it moves much less than crude does.",
    "Oil prices react to wars and politics that nobody can forecast.",
    "Oil futures can lose more than your deposit in a day.",
  ],
  faqs: [
    { question: "Why is oil priced in dollars?", answer: "The United States was the largest producer and economy when the modern market formed, and one common currency makes trade easier. Some countries now trade in other currencies, but the dollar still leads." },
    { question: "Will electric cars end the need for oil?", answer: "Slowly. Cars are only a part of demand. Lorries, ships, planes and chemicals are harder to change." },
    { question: "Why does petrol sometimes stay the same when crude rises?", answer: "Prices are free by law, but the large state-owned companies often hold them steady for months. They earn less in some periods and more in others." },
  ],
  calculators: ["inflation-calculator", "fno-margin-estimator"],
} satisfies Note;
