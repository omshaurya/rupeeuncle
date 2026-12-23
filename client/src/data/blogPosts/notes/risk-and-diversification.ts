import type { Note } from "../../../types/blog";

export default {
  title: "What are risk and diversification?",
  definition: "Risk is the chance that you get less than you expected. Diversification means spreading your money so that one bad result cannot do too much harm.",
  analogy: "A shop that sells only umbrellas suffers in a dry year. One that sells umbrellas and ice cream does all right in any weather.",
  how: "Shares, bonds, gold and property often move at different times. Holding a mix makes the total steadier than its parts. Asset allocation is your chosen split, and rebalancing means bringing it back when one part has grown too large.",
  types: [
    { name: "Market risk", text: "Everything falls together. Spreading out does not remove it." },
    { name: "Company risk", text: "One business does badly. Spreading out helps a lot." },
    { name: "Inflation risk", text: "Your money grows more slowly than prices." },
    { name: "Liquidity risk", text: "You cannot sell when you need the cash." },
  ],
  example: "You hold ₹10 lakh, with 60% in shares and 40% in deposits. Shares fall 30% and deposits earn 7%. You lose ₹1,80,000 and earn ₹28,000, so you are down 15.2% instead of 30%.",
  sections: [
    {
      title: "Risk is more than prices moving",
      body: [
        "A price that goes up and down is uncomfortable. It becomes a real loss only if you have to sell at a bad time, or if the investment never recovers. So the questions to ask are: when do I need this money, and could this go to zero?",
        "One company can go to zero. An index of 50 companies would need all of them to fail. That is the main gift of diversification: it removes the chance that a single mistake ruins you.",
      ],
    },
    {
      title: "Spread in four directions",
      body: [
        {
          list: [
            "Across companies: 20 to 30 shares, or one broad fund.",
            "Across industries: banks, software, medicine and consumer goods do not suffer at the same time.",
            "Across types: shares, bonds and deposits, gold.",
            "Across time: invest monthly, so that you never put everything in on the worst day.",
          ],
        },
        "Some people add a fifth, across countries, through international funds.",
      ],
    },
    {
      title: "Rebalancing, step by step",
      body: [
        "You choose 60% shares and 40% debt for ₹10 lakh. After a strong year, shares have grown to ₹7.8 lakh and debt to ₹4.28 lakh. The total is ₹12.08 lakh and shares are now 64.6%.",
        "To return to 60%, move about ₹55,000 from shares to debt. You have just sold some of what became expensive and bought what did not, without having to predict anything. Once a year is enough. New money can do most of the work, which also saves tax.",
      ],
    },
    {
      title: "Too much of a good thing",
      body: [
        "After about 25 to 30 companies, adding more does little. Owning eight equity funds usually means owning the same 60 companies several times and paying eight fees. Two or three funds of different kinds are plenty.",
      ],
    },
  ],
  story: {
    title: "Franklin Templeton: when “safe” funds were frozen",
    body: [
      "On 23 April 2020 Franklin Templeton closed six Indian debt funds that held about ₹25,000 crore. The funds had bought bonds from lower-rated companies to earn more. When the pandemic froze the bond market, investors wanted their money and the bonds could not be sold.",
      "Over the next three years, about ₹27,500 crore was returned, 9% more than the value on the day the funds closed. So in the end the money came back. But people who had put their emergency savings there had no access to them in the middle of a pandemic. The loss was not in the price. It was in the timing, and that is liquidity risk.",
    ],
    source: { name: "Business Standard", url: "https://www.business-standard.com/companies/news/liquidator-completes-franklin-templeton-s-debt-fund-asset-sale-process-123082200838_1.html" },
  },
  watch: [
    "A loss of 50% needs a gain of 100% to recover.",
    "Five funds that own the same companies are not diversified.",
    "No investment has high returns and no risk. Anyone who offers that is not telling the truth.",
  ],
  faqs: [
    { question: "Does diversification lower my return?", answer: "It lowers the best possible result and lifts the worst one. You will never own only the winner, and you will never own only the loser." },
    { question: "Is gold a good diversifier?", answer: "It has often moved differently from shares, so a small part, perhaps 5% to 10%, can make a mix steadier. It has also had long flat periods." },
    { question: "I own five flats. Am I diversified?", answer: "No. All of them depend on property prices, probably in one city, and none can be sold in a week." },
  ],
  calculators: ["wealth-calculator", "goal-planning-calculator"],
} satisfies Note;
