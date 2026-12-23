import type { Note } from "../../../types/blog";

export default {
  title: "What is a REIT?",
  definition: "A real estate investment trust, or REIT, owns buildings that earn rent. You buy its units on the stock exchange and receive part of that rent.",
  analogy: "You cannot afford a whole mall, but you can buy one brick. The REIT collects rent from every shop and sends you your brick’s share.",
  how: "A REIT must hold mostly finished, rent-earning property and pay out at least 90% of the cash it can distribute. Units trade like shares, so you can start small and sell on any trading day.",
  types: [
    { name: "Office REIT", text: "Business parks leased to companies." },
    { name: "Retail REIT", text: "Shopping malls." },
    { name: "SM REIT", text: "Smaller schemes built around fewer properties, with a higher minimum investment." },
    { name: "InvIT", text: "A similar trust that owns roads, power lines or other infrastructure." },
  ],
  example: "You buy 100 units at ₹350 for ₹35,000. Over a year the REIT pays ₹21 a unit, so you get ₹2,100, a yield of 6%. The unit price can also rise or fall.",
  sections: [
    {
      title: "How the money travels",
      body: [
        {
          steps: [
            "Tenants, often large companies, pay rent to the companies that own the buildings.",
            "Those companies pay upkeep and interest, and send the rest to the REIT.",
            "The REIT must pass on at least 90% of its distributable cash to unit holders, at least twice a year. Most pay every quarter.",
            "It reaches your bank as a mix of interest, dividend and return of capital.",
          ],
        },
      ],
    },
    {
      title: "What to look at before you buy",
      body: [
        {
          list: [
            "Occupancy: what share of the space is rented? Above 90% is strong.",
            "WALE: the average time left on leases, weighted by rent. Longer is steadier.",
            "Largest tenants: does one of them pay more than 10% of the rent?",
            "Debt: loan-to-value is capped by SEBI at 49%, and below about 30% is comfortable.",
            "Price against net asset value (NAV): are you paying more or less than the buildings are valued at?",
          ],
        },
      ],
    },
    {
      title: "REIT or a flat to let?",
      body: [
        {
          table: [
            ["", "REIT", "Your own flat"],
            ["Smallest amount", "A few hundred rupees", "₹30 lakh or more"],
            ["Yield", "Often 5% to 7%", "2% to 4%"],
            ["Selling", "Any trading day", "Months"],
            ["Tenants and repairs", "Someone else’s job", "Your job"],
            ["Loan to buy it", "Not normally", "Easy to get"],
            ["Price swings", "Visible every day", "Hidden"],
          ],
        },
      ],
    },
    {
      title: "Why interest rates matter",
      body: [
        "People buy REITs for income. If a bank deposit pays 6% and a REIT 6.5%, the extra seems worth the risk. If deposits rise to 8%, buyers want a higher yield, and that means a lower price: a unit that pays ₹21 is worth ₹350 at a yield of 6%, and only ₹280 at 7.5%.",
        "Rents that rise, often about 15% every three years in Indian office leases, work slowly in the other direction.",
      ],
    },
  ],
  story: {
    title: "Embassy: India’s first REIT",
    body: [
      "Embassy Office Parks sold units at ₹300 in March 2019 and raised about ₹4,750 crore. It owned office parks used by global companies in Bengaluru, Mumbai, Pune and Noida. Until then an ordinary person could not own a piece of a large business park.",
      "A year later the pandemic emptied the offices, and many people said that offices were finished. Most tenants went on paying, because they were large companies with long leases. The unit price fell and then recovered, and payments continued every quarter.",
      "It also showed the limits. For some years the price moved very little, and most of the return came from the payouts. That is what a REIT is for.",
    ],
    source: { name: "Business Standard", url: "https://www.business-standard.com/markets/ipo/embassy-office-parks-reit-ipo-74023" },
  },
  watch: [
    "Payouts fall if offices or shops stay empty.",
    "Prices can drop when interest rates rise.",
    "Each part of a payout may be taxed differently. Read the yearly statement.",
  ],
  faqs: [
    { question: "How do I buy a REIT?", answer: "Like a share, through your broker and demat account. You can buy a single unit." },
    { question: "How is the income taxed?", answer: "The interest part is taxed at your slab rate. The dividend part depends on how the REIT’s companies are taxed. Return of capital lowers your cost for later. Your yearly statement shows each part." },
    { question: "Is a REIT safer than a property share?", answer: "Generally steadier. A property company earns by building and selling, which goes in cycles. A REIT mostly collects rent." },
  ],
  calculators: ["dividend-yield-calculator", "cagr-calculator"],
} satisfies Note;
