import type { Note } from "../../../types/blog";

export default {
  title: "How do you read a candlestick chart?",
  definition: "A candlestick shows four prices for one period: where trading opened and closed, and the highest and lowest points in between. A row of candles shows how the mood of buyers and sellers changed.",
  analogy: "Each candle is a short diary entry of a tug-of-war. The thick part shows how far the rope moved by the end of the day, and the thin lines show how far each team pulled it before the other pulled it back.",
  how: "The thick part, or body, runs from the open to the close. It is green or white if the price rose, and red or black if it fell. The thin lines, called wicks or shadows, reach to the high and the low. You can choose candles of a minute, a day or a month.",
  types: [
    { name: "Long body", text: "One side was clearly in control." },
    { name: "Doji", text: "Open and close are nearly equal. Nobody won." },
    { name: "Hammer", text: "A long lower wick after a fall. Buyers came back." },
    { name: "Engulfing pattern", text: "A body that covers the whole body of the day before. A possible turn." },
  ],
  example: "A share opens at ₹250, falls to ₹238, rises to ₹256 and closes at ₹254. The candle is green, with a body from ₹250 to ₹254, an upper wick to ₹256 and a long lower wick to ₹238. Sellers pushed hard in the morning, and buyers took it all back.",
  sections: [
    {
      title: "The four parts",
      body: [
        {
          table: [
            ["Part", "What it tells you"],
            ["Body length", "Strength of the move"],
            ["Colour", "Direction from open to close"],
            ["Upper wick", "How far buyers went before they were pushed back"],
            ["Lower wick", "How far sellers went before they were pushed back"],
          ],
        },
      ],
    },
    {
      title: "Lines that traders draw",
      body: [
        {
          list: [
            "Trend line: joins rising lows or falling highs.",
            "Support: a level where falls have stopped several times.",
            "Resistance: a level where rises have stopped.",
            "Moving average: the average of, say, the last 50 closing prices.",
            "Volume bars: how many shares changed hands. A break with low volume often fails.",
          ],
        },
        "When a price breaks through resistance, that level often becomes the new support, because those who missed it are waiting to buy there.",
      ],
    },
    {
      title: "Three popular indicators",
      body: [
        {
          list: [
            "RSI runs from 0 to 100. Above 70 is called overbought and below 30 oversold. In a strong trend it can stay there for weeks.",
            "MACD compares two moving averages to show whether a trend is getting stronger or weaker.",
            "Bollinger Bands draw a channel around the average. The channel widens when prices swing.",
          ],
        },
        "All three are worked out from past prices. They cannot contain anything that the chart does not already show.",
      ],
    },
    {
      title: "Test before you trust",
      body: [
        "Take a pattern you like. Go back through two years of charts of ten shares and write down every time it appeared, and not only the ones that worked. Note what happened over the next ten days, and take off the costs.",
        "Most people never do this. Those who do become much more modest about patterns, and this is a gain.",
      ],
    },
  ],
  story: {
    title: "The rice trader of Sakata",
    body: [
      "In the 1700s Munehisa Homma traded rice in Japan. The market in Osaka already dealt in rice for future delivery, and traders wrote down prices daily. Homma noticed that prices depended on the harvest and also on the feelings of the traders. When everyone was gloomy, he wrote, there was reason for prices to rise.",
      "He is said to have used men on rooftops with flags to send prices over hundreds of kilometres, and he became one of the richest people in the country. The drawing method that grew from this tradition reached the West only around 1990, through the books of Steve Nison.",
      "It is worth noting what made Homma rich: better information, sooner than others, and an understanding of fear. The candles were only the way to write it down.",
    ],
  },
  watch: [
    "One candle means little. Look at where it appears in the trend, and at the volume.",
    "The shorter the period, the more of what you see is noise.",
    "You will find patterns in random lines too. Our eyes are made for that.",
  ],
  faqs: [
    { question: "Which time frame should I use?", answer: "Use one that fits how long you hold. For weeks, look at daily and weekly candles. One-minute charts are for full-time traders." },
    { question: "Are candlesticks better than a line chart?", answer: "They show more. For a long-term view, a simple line of closing prices is often clearer." },
    { question: "Can candlestick patterns predict prices?", answer: "They describe what happened and hint at the balance of power. Their record as predictions is weak, so never risk much on one." },
  ],
  calculators: ["stock-average-calculator", "brokerage-calculator"],
} satisfies Note;
