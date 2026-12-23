import type { Note } from "../../../types/blog";

export default {
  title: "What is real estate?",
  definition: "Real estate is land and anything fixed to it, such as homes, shops and warehouses. It can give you a place to live, rent, or a gain when you sell.",
  analogy: "It is like owning a full-grown mango tree. It can give you fruit every year, but you cannot sell a single branch when you need cash.",
  how: "You earn from rent and from a rise in price. Most buyers use a loan, which makes gains and losses on their own money larger. Buying also brings stamp duty, registration, upkeep and property tax.",
  types: [
    { name: "Residential", text: "Flats, houses and plots for living." },
    { name: "Commercial", text: "Offices and shops. Rent is often higher, and so are empty months." },
    { name: "Industrial", text: "Factories and warehouses." },
    { name: "Land", text: "No rent and little upkeep. Check the title and permitted use with care." },
  ],
  example: "A ₹60 lakh flat rents for ₹15,000 a month, or ₹1.8 lakh a year. That is a gross yield of 3%. After ₹40,000 a year in upkeep and tax, the net yield is about 2.33%.",
  sections: [
    {
      title: "The full cost of a flat",
      body: [
        {
          table: [
            ["For a ₹60 lakh flat", "Amount"],
            ["Price", "₹60,00,000"],
            ["Stamp duty and registration, about 7%", "₹4,20,000"],
            ["GST at 5%, only if under construction", "₹3,00,000"],
            ["Brokerage of 1%", "₹60,000"],
            ["Interiors and repairs", "₹4,00,000"],
            ["Total", "₹71,80,000"],
          ],
        },
        "The price must rise by almost 20% before you are back to what you paid. That is why buying a home to sell in two or three years rarely works.",
      ],
    },
    {
      title: "Rental yield and total return",
      body: [
        "Homes in large Indian cities typically rent for 2% to 4% of their price a year, before costs. Offices and shops give more, perhaps 6% to 9%, but may stand empty for months.",
        "Total return is net rent plus growth in price. With 2.3% net rent and 5% growth, you earn about 7.3%. That is not far from a deposit, with far more work, though a loan and the pleasure of owning can change the balance.",
      ],
    },
    {
      title: "Location, in numbers",
      body: [
        "The building gets older every year, and the land beneath it does not. So a flat in a tall tower, with a small share of land, may stop rising after 15 years, while an old house on its own plot goes on gaining.",
        {
          list: [
            "Look at jobs within 30 minutes, public transport that already exists, schools, water and drainage.",
            "Be careful with “the airport is coming”. Prices often rise when it is announced and go flat for ten years.",
            "Visit at night and in the rain.",
          ],
        },
      ],
    },
    {
      title: "Property and shares side by side",
      body: [
        {
          table: [
            ["", "Property", "Shares or funds"],
            ["Smallest amount", "Lakhs", "₹100"],
            ["Time to sell", "Months", "A day"],
            ["Cost to buy and sell", "8% to 12%", "Below 1%"],
            ["Work", "Tenants, repairs, papers", "Almost none"],
            ["Can you live in it?", "Yes", "No"],
            ["Daily price on a screen", "No, which keeps people calm", "Yes"],
          ],
        },
        "The last row matters more than it seems. Many people earn well from property simply because they cannot see its price every day and so do not sell in a panic.",
      ],
    },
  ],
  story: {
    title: "DLF: when the land boom ended",
    body: [
      "DLF, India’s largest property company, sold shares to the public at ₹525 in 2007, in the middle of a boom. In January 2008 the price touched ₹1,225. Everyone was sure that land could only go up.",
      "Then the global crisis came. Buyers disappeared, loans became hard to get, and at its low in 2009 the share cost about ₹124, almost 90% less. Flat prices fell far less on paper, but in many areas around Delhi they hardly rose for much of the next decade, while other prices went up every year.",
      "Property can stay flat for a very long time. People do not notice, because nobody sends them a statement.",
    ],
    source: { name: "DLF share price history", url: "https://stockpricearchive.com/dlf-share-price-history/" },
  },
  watch: [
    "Check that a new project is registered with your state’s RERA.",
    "Compare carpet area, the space you can use, and not built-up area.",
    "Have a lawyer check the title before you pay a large advance.",
  ],
  faqs: [
    { question: "Is it better to buy or to rent?", answer: "If a home costs more than about 20 to 25 times its yearly rent, renting and investing the difference often comes out ahead in money terms. Our calculator lets you compare. Security and freedom to change the home also count." },
    { question: "Is land a good investment?", answer: "It can be, but it pays nothing while you wait, and it brings risks of false titles and encroachment. Visit it, fence it and check the records every year." },
    { question: "What is carpet area?", answer: "The floor you can put a carpet on, inside the walls. The super built-up area adds a share of stairs and lobbies, and can be 25% to 40% more. RERA requires prices by carpet area." },
  ],
  calculators: ["rent-vs-buy-calculator", "home-loan-calculator", "real-estate-capital-gains-calculator"],
} satisfies Note;
