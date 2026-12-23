import type { Note } from "../../../types/blog";

export default {
  title: "How is a company valued?",
  definition: "Valuing a company means estimating what its future cash is worth today. Bankers use several methods, get several answers, and settle on a range instead of one number.",
  analogy: "To price a mango orchard, you can ask what the neighbour’s sold for, add up the value of the land and trees, or estimate every harvest to come. A careful buyer does all three.",
  how: "The main method, discounted cash flow or DCF, forecasts the cash a business will produce and brings it back to today with a discount rate. The quicker method compares the company with similar ones by a multiple such as P/E or EV/EBITDA.",
  types: [
    { name: "Discounted cash flow", text: "Future cash in today’s money. Thorough, and sensitive to guesses." },
    { name: "Comparable companies", text: "What the market pays for similar listed firms." },
    { name: "Past deals", text: "What buyers paid for whole companies, usually with a premium." },
    { name: "Asset value", text: "What the parts would fetch. Used for property firms and for closing down." },
  ],
  example: "A company produces ₹100 crore of free cash this year. It grows 10% a year for five years and 4% after that. At a discount rate of 12%, the first five years are worth ₹474 crore today and everything after that ₹1,188 crore. The total is about ₹1,662 crore.",
  sections: [
    {
      title: "A DCF in five steps",
      body: [
        {
          steps: [
            "Forecast free cash flow for five to ten years: cash from operations minus what must be spent on machines and buildings.",
            "Choose a discount rate that fits the risk. For Indian companies it is often 11% to 15%.",
            "Bring each year’s cash back to today.",
            "Estimate a terminal value for all the years after the forecast.",
            "Add these up, subtract debt, add cash, and divide by the number of shares.",
          ],
        },
        {
          table: [
            ["Year", "Cash flow", "Worth today at 12%"],
            ["1", "₹110.0 crore", "₹98.2 crore"],
            ["2", "₹121.0 crore", "₹96.5 crore"],
            ["3", "₹133.1 crore", "₹94.7 crore"],
            ["4", "₹146.4 crore", "₹93.0 crore"],
            ["5", "₹161.1 crore", "₹91.4 crore"],
            ["After that", "₹2,093.7 crore", "₹1,188.0 crore"],
          ],
        },
      ],
    },
    {
      title: "How much depends on two guesses",
      body: [
        {
          table: [
            ["Discount rate", "Long-term growth 3%", "Growth 4%", "Growth 5%"],
            ["11%", "₹1,717 crore", "₹1,907 crore", "₹2,159 crore"],
            ["12%", "₹1,520 crore", "₹1,662 crore", "₹1,845 crore"],
            ["13%", "₹1,362 crore", "₹1,472 crore", "₹1,609 crore"],
          ],
        },
        "The same company is worth anything from ₹1,362 crore to ₹2,159 crore. This is not a weakness of the method. It shows honestly how little we know, and why a margin of safety matters.",
      ],
    },
    {
      title: "Using multiples",
      body: [
        "Three listed rivals trade at 10, 12 and 14 times EBITDA. Your company has an EBITDA of ₹150 crore, so 12 times gives ₹1,800 crore. After ₹200 crore of net debt, the equity is worth ₹1,600 crore.",
        "Then ask why it should get the average. Slower growth, one large customer or weak accounts call for less.",
      ],
    },
    {
      title: "Valuing a business without profit",
      body: [
        "A young company may have neither profit nor steady cash. Investors use sales multiples, or work backwards: “If it could be worth ₹1,000 crore in seven years and I need ten times my money, I can pay for a value of ₹100 crore now.” This is closer to a bet than a valuation, and good investors say so.",
      ],
    },
    {
      title: "Valuing a small shop or firm",
      body: [
        "For a local business, buyers often pay two to four times its yearly profit after a fair salary for the owner. Clean books, a long lease and customers who do not depend on the owner personally raise the price more than anything else.",
      ],
    },
  ],
  story: {
    title: "Byju’s: $22 billion, then nothing",
    body: [
      "In 2022 the education company Byju’s was valued at $22 billion, the highest of any startup in India. The figure came from a funding round in which a few investors bought a small part. It was multiplied up to the whole company.",
      "Its accounts for the year to March 2021 came out about a year and a half late and showed a loss of ₹4,588 crore, nearly twice its income. Schools had reopened, and children no longer needed online classes. Investors marked their stakes down, first to $11 billion and then to almost nothing. In 2024 the company entered insolvency proceedings, and its founder said that it was worth zero.",
      "A valuation is the price that one buyer paid on one day for a small piece, often with special protection. It is not what the whole company could be sold for.",
    ],
  },
  watch: [
    "In that example 71% of the value lies more than five years away. It is a forecast, and not a fact.",
    "A small change in the assumptions moves the answer a lot. Always ask to see a range.",
    "People often choose the price first and the assumptions afterwards.",
  ],
  faqs: [
    { question: "What is the difference between price and value?", answer: "Price is what you pay, and value is what you get. They meet only now and then, and good investors wait for a useful gap." },
    { question: "What is WACC?", answer: "The weighted average cost of capital: the average return that lenders and owners expect together. It is the usual discount rate for a whole company." },
    { question: "What is goodwill?", answer: "What a buyer pays above the fair value of a company’s assets. If the deal turns out badly, the goodwill is written off." },
  ],
  calculators: ["business-valuation-calculator", "present-value-calculator", "break-even-calculator"],
} satisfies Note;
