import type { Note } from "../../../types/blog";

export default {
  title: "What is capital gains tax?",
  definition: "Capital gains tax is charged on the profit you make when you sell an asset such as shares, property or gold.",
  analogy: "If you buy a plant for ₹100 and sell it for ₹150, the tax is on the ₹50 it grew, not on the whole ₹150. While it stays in your garden, there is no tax.",
  how: "The rate depends on what you sold and how long you held it. Longer holding is usually taxed less. Losses can be set against some gains, and carried forward if you file your return on time.",
  types: [
    { name: "Short-term, listed shares", text: "Held for 12 months or less. Taxed at 20%." },
    { name: "Long-term, listed shares", text: "Held for longer. 12.5% on gains above ₹1.25 lakh a year." },
    { name: "Property and physical gold", text: "Long-term after 24 months." },
    { name: "Debt funds", text: "Units bought since April 2023 are taxed at your slab rate." },
  ],
  example: "You sell listed shares after three years for a gain of ₹2,00,000. The first ₹1,25,000 is free of tax. The other ₹75,000 is taxed at 12.5%, which is ₹9,375, plus cess.",
  sections: [
    {
      title: "Rates for 2026–27",
      body: [
        {
          table: [
            ["Asset", "Long-term after", "Short-term rate", "Long-term rate"],
            ["Listed shares, equity funds", "12 months", "20%", "12.5% above ₹1.25 lakh a year"],
            ["Listed bonds, gold ETFs", "12 months", "Slab", "12.5%"],
            ["Property", "24 months", "Slab", "12.5%"],
            ["Physical gold, unlisted shares", "24 months", "Slab", "12.5%"],
            ["Debt funds bought since April 2023", "Never", "Slab", "Slab"],
            ["Crypto", "Never", "30%", "30%"],
          ],
        },
        "Add 4% cess, and a surcharge for high incomes. For land and buildings bought before 23 July 2024, a resident individual can also choose 20% with indexation if that comes out lower.",
      ],
    },
    {
      title: "Working out the gain",
      body: [
        "Sale price, minus costs of selling, minus the purchase price, minus the cost of improvements. For shares, brokerage counts and STT does not.",
        "You sell a flat for ₹90 lakh and pay ₹1 lakh in brokerage. You bought it for ₹50 lakh in 2019, including stamp duty, and added a room for ₹4 lakh. The gain is ₹35 lakh. At 12.5% the tax is ₹4,37,500, plus cess, or ₹4,55,000.",
      ],
    },
    {
      title: "Setting off losses",
      body: [
        {
          list: [
            "Short-term losses can be set against both short-term and long-term gains.",
            "Long-term losses can be set only against long-term gains.",
            "What is left can be carried forward for eight years, if you filed on time.",
            "Losses cannot be set against salary.",
          ],
        },
        "Before 31 March, look at your list. If you have a gain of ₹80,000 taxed at 20% and also hold a share with a loss of ₹30,000 that you no longer believe in, selling it saves you ₹6,000 plus cess.",
      ],
    },
    {
      title: "Ways to pay less, legally",
      body: [
        {
          steps: [
            "Use the ₹1.25 lakh limit every year instead of letting gains pile up.",
            "Sell a home and buy or build another: the gain is exempt up to ₹10 crore if you keep to the dates. Buy within one year before or two years after, or build within three.",
            "Put up to ₹50 lakh of a property gain into special bonds, such as those of REC, within six months. They are locked for five years at a modest rate.",
            "If you cannot buy in time, put the gain in a Capital Gains Account at a bank before you file.",
          ],
        },
      ],
    },
    {
      title: "Inherited and gifted assets",
      body: [
        "You pay no tax when you inherit. When you sell, the cost and the holding period of the earlier owner count as yours. For something bought before April 2001 you may use its value on 1 April 2001. Look for the old papers now, and not on the day you need them.",
      ],
    },
  ],
  story: {
    title: "Vodafone: a tax bill that lasted 14 years",
    body: [
      "In 2007 Vodafone paid about $11 billion for a mobile phone business in India. The sale took place between two foreign companies, through a firm in the Cayman Islands. The Indian tax office said that the real asset was in India, and asked Vodafone for about ₹11,000 crore, because the buyer should have deducted the tax.",
      "In January 2012 the Supreme Court ruled for Vodafone. A few months later Parliament changed the law with effect back to 1962, which brought the bill back. Vodafone went to an international tribunal and won in 2020. In 2021 India dropped the backdated tax and began to return what others had paid.",
      "For ordinary people the lesson is smaller and still useful. Who must deduct the tax, and when the rules changed, can matter as much as the rate. Check both before a large sale.",
    ],
  },
  watch: [
    "Selling one day too early can change the rate.",
    "The rates here are for 2026–27. Budgets can change them.",
    "Buying a home with the gain can reduce the tax on some sales. Check the conditions first.",
  ],
  faqs: [
    { question: "Do I pay tax on gains I have not taken?", answer: "No. Tax is due only when you sell, exchange or give up the asset. A gift to a relative does not count as a sale." },
    { question: "Does switching between mutual funds count as a sale?", answer: "Yes, even within one fund house or from a regular to a direct plan." },
    { question: "Is the ₹1.25 lakh limit for each share?", answer: "No. It is one limit a year for all your long-term gains on listed shares and equity funds together." },
  ],
  calculators: ["capital-gains-calculator", "real-estate-capital-gains-calculator", "debt-fund-capital-gains-calculator"],
} satisfies Note;
