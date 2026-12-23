import type { Note } from "../../../types/blog";

export default {
  title: "Why do bond prices fall when interest rates rise?",
  definition: "A bond’s yield is the return you earn at the price you pay for it. When rates in the market rise, older bonds with lower interest must become cheaper, so that a buyer earns the new rate.",
  analogy: "Think of a seesaw with price on one side and yield on the other. When one goes up, the other must come down. The longer the bond, the longer the plank, and the bigger the movement at its end.",
  how: "The interest on a bond is fixed in rupees. If new bonds pay ₹80 a year and yours pays ₹70, nobody will give you full price for yours. Its price falls until ₹70 a year, plus the gain at maturity, adds up to the same 8%.",
  types: [
    { name: "Coupon rate", text: "Interest as a share of face value. It never changes." },
    { name: "Current yield", text: "Yearly interest divided by today’s price." },
    { name: "Yield to maturity", text: "The full yearly return if you hold to the end, including any gain or loss in price." },
    { name: "Duration", text: "How sensitive the price is to rates. A duration of 5 means about a 5% fall for a 1-point rise." },
  ],
  example: "A ten-year bond with a 7% coupon costs ₹1,000. The next day the market rate rises to 8%. The bond is now worth about ₹933, a fall of 6.7%. If the rate had fallen to 6%, it would be worth about ₹1,074.",
  sections: [
    {
      title: "Longer bonds move more",
      body: [
        {
          table: [
            ["7% bond, face value ₹1,000", "Price if rates rise to 8%", "Price if rates fall to 6%"],
            ["2 years left", "₹982", "₹1,018"],
            ["5 years left", "₹960", "₹1,042"],
            ["10 years left", "₹933", "₹1,074"],
            ["20 years left", "₹902", "₹1,115"],
          ],
        },
        "With two years left you soon get your ₹1,000 back and can invest at the new rate. With twenty years left you are stuck with the old rate for a long time, so the discount must be larger.",
      ],
    },
    {
      title: "The yield curve",
      body: [
        "Draw a line through the yields of government bonds from three months to thirty years. Normally it slopes up, because people want more for lending longer.",
        "If it becomes flat or turns downward, investors expect rates to fall, often because they fear a slowdown. An inverted curve has come before many recessions in the United States. In India it has been a weaker signal.",
      ],
    },
    {
      title: "Why people without bonds should care",
      body: [
        "The yield on the ten-year government bond is the base price of money. Home loan rates, company borrowing and even share prices are built on it.",
        "If a safe bond pays 7.5%, a share must offer more than that to be worth the risk. When yields go up, share prices often feel pressure, most of all for companies whose profits lie far in the future.",
      ],
    },
    {
      title: "Using it in your own plan",
      body: [
        {
          list: [
            "You need the money on a known date: buy a bond or a target-maturity fund that ends then.",
            "You think rates have peaked: longer bonds gain most if they fall. This is a bet, so keep it small.",
            "You do not want to think about it: stay with short-term funds and deposits.",
          ],
        },
      ],
    },
  ],
  story: {
    title: "Britain, September 2022: safe bonds in trouble",
    body: [
      "British pension funds had used government bonds, called gilts, as security for other investments. On 23 September 2022 a new government announced large tax cuts without saying how it would pay for them. Investors sold gilts, and yields on 30-year bonds rose by more than a full point within days.",
      "Falling prices meant that pension funds had to find cash quickly, so they sold more gilts, and prices fell again. The Bank of England had to step in and buy bonds to stop the spiral. The prime minister resigned after 45 days in office.",
      "No bond had failed to pay. The damage came only from the change in price, together with borrowing.",
    ],
  },
  watch: [
    "Government bonds have no risk of default, but their price can still fall by a lot.",
    "If you hold to maturity, changes in price on the way do not affect what you receive.",
    "A long-term debt fund can lose money in a year when rates rise.",
  ],
  faqs: [
    { question: "What is a basis point?", answer: "One hundredth of a percent. A rise of 50 basis points is a rise of 0.5 percentage points." },
    { question: "Should I buy bonds when rates are high?", answer: "High yields are good for a lender, because you lock in the rate. The price may fall further if rates go on rising, and that matters only if you must sell." },
    { question: "Why does my debt fund show a loss?", answer: "Rates probably went up, so its bonds fell in price. If they are sound, they now earn more, and the fund recovers over time. Check that no bond has defaulted." },
  ],
  calculators: ["present-value-calculator", "fd-calculator"],
} satisfies Note;
