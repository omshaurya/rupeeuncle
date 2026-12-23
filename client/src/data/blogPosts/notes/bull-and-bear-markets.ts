import type { Note } from "../../../types/blog";

export default {
  title: "What are bull and bear markets?",
  definition: "A bull market is a long period of rising prices and confidence. A bear market is a long period of falling prices and fear, usually counted as a drop of 20% or more from the peak.",
  analogy: "A bull attacks by throwing its horns up, and a bear by swiping its paw down. Think of the two as seasons. Summer does not cancel winter, and farmers prepare for both.",
  how: "Rising profit and easy money bring in buyers, and rising prices bring in more. At some point prices run far ahead of profit. Then a shock arrives, borrowed money is withdrawn, and the fall feeds on itself until shares are cheap enough to attract buyers again.",
  types: [
    { name: "Correction", text: "A fall of 10% or more. Common, often once in a year or two." },
    { name: "Bear market", text: "A fall of 20% or more. It can last months or years." },
    { name: "Crash", text: "A sudden, very sharp fall over days." },
    { name: "Sideways market", text: "Prices go nowhere for a long time. It tests patience more than courage." },
  ],
  example: "An index falls from 20,000 to 14,000, which is 30%. To return to 20,000 it must rise by 6,000 from 14,000, which is 42.9%. A 50% fall needs a 100% rise. Avoiding the largest losses matters more than catching every gain.",
  sections: [
    {
      title: "The stages of a cycle",
      body: [
        {
          list: [
            "Doubt: prices begin to rise while the news is still bad. Few people believe it.",
            "Acceptance: profits improve and more investors join.",
            "Excitement: everyone is talking about shares. New companies list every week and weak ones soar.",
            "Denial: the first falls are called a chance to buy.",
            "Fear: people sell because prices are falling, and stop opening their statements.",
            "Exhaustion: nobody wants to hear about shares, and value has quietly returned.",
          ],
        },
        "You cannot time these stages exactly. Knowing roughly which one you are in can stop you from doing something foolish.",
      ],
    },
    {
      title: "Why we behave badly",
      body: [
        "We copy other people, we feel losses about twice as strongly as gains, and we believe that whatever happened recently will go on. So we feel safest when shares are expensive and most afraid when they are cheap.",
        "A written plan helps because it was made on a calm day. Decide now what you will do if your shares fall 30%, and write it down.",
      ],
    },
    {
      title: "What to do in each",
      body: [
        {
          list: [
            "In a bull market: keep to your planned mix. If shares have grown from 60% to 75% of your money, sell some and move it back.",
            "In a bear market: continue your SIPs, which now buy more units. Do not stop them.",
            "At any time: keep money you need within three to five years out of shares.",
            "Near retirement: move gradually into safer assets over several years.",
          ],
        },
      ],
    },
  ],
  story: {
    title: "1992: the Harshad Mehta boom and bust",
    body: [
      "In the early 1990s the broker Harshad Mehta used gaps in the banking system, including fake bank receipts, to get money from banks and pour it into shares. The price of the cement maker ACC rose from about ₹200 to nearly ₹9,000. Thousands of ordinary people bought because prices were rising.",
      "The scheme was exposed in April 1992. The Sensex, which had been near 4,500, dropped to about 2,500, and a long bear market followed. SEBI was given legal powers that year, and the National Stock Exchange followed with electronic trading. The people who suffered most were those who joined last.",
    ],
    source: { name: "Wikipedia: 1992 Indian stock market scam", url: "https://en.wikipedia.org/wiki/1992_Indian_stock_market_scam" },
  },
  watch: [
    "Nobody rings a bell at the top or the bottom.",
    "Rallies inside a bear market can be fast and convincing, and then fail.",
    "Borrowed money turns a bad year into a permanent loss.",
  ],
  faqs: [
    { question: "How long do bear markets last?", answer: "It varies widely. The fall in 2020 was over in weeks. The one that began in 2008 took more than a year to reach the bottom and far longer to recover." },
    { question: "Should I stop my SIP when the market falls?", answer: "Usually not. A SIP gains from low prices because the same money buys more units. Stop only if you need the money." },
    { question: "Should I wait for a crash before investing?", answer: "People have waited for years while prices doubled. If you have a large sum and feel nervous, spread it over 6 to 12 months." },
  ],
  calculators: ["sip-calculator", "lumpsum-calculator", "swp-calculator"],
} satisfies Note;
