import type { Note } from "../../../types/blog";

export default {
  title: "What are mergers and acquisitions?",
  definition: "In a merger, two companies join to become one. In an acquisition, one company buys another. Together they are called M&A.",
  analogy: "A merger is two neighbours knocking down the wall to make one big shop. An acquisition is one neighbour buying the other’s shop and keeping the keys.",
  how: "The buyer values the target, checks its accounts and contracts, and agrees a price in cash, shares or both. Shareholders, regulators and sometimes a tribunal must approve. The hope is that the two are worth more together, which is called synergy.",
  types: [
    { name: "Horizontal", text: "Two companies in the same business." },
    { name: "Vertical", text: "A company joins with its supplier or its customer." },
    { name: "Conglomerate", text: "Two unrelated businesses." },
    { name: "Hostile takeover", text: "The buyer goes ahead against the wishes of the management." },
  ],
  example: "A company worth ₹400 crore is bought for ₹500 crore, a premium of 25%. Joining the two saves ₹15 crore a year. Before tax and interest, those savings take nearly seven years to earn back the ₹100 crore premium.",
  sections: [
    {
      title: "Why companies do it",
      body: [
        {
          list: [
            "To grow faster than they could alone.",
            "To save money by joining offices, factories and buying.",
            "To get technology, a brand or a licence.",
            "To enter a new country.",
            "To remove a rival. Here the Competition Commission may say no.",
          ],
        },
        "There is one more reason that nobody writes down: it feels good to run something bigger. Many bad deals begin there.",
      ],
    },
    {
      title: "Cash or shares?",
      body: [
        "If the buyer pays in cash, it takes all the risk and all the gain. If it pays in shares, both sets of owners share them. Buyers tend to pay with shares when they think that their own share is expensive, and this alone is a signal worth noticing.",
        "Say Company B has 10 crore shares and buys Company S with 4 crore new shares of its own. S’s owners then hold 4 ÷ 14, or 28.6%, of the combined company.",
      ],
    },
    {
      title: "The takeover rules in India",
      body: [
        "Anyone who buys 25% or more of a listed company, or takes control of it, must offer to buy at least 26% more from the other shareholders at a fair minimum price. This is the open offer. It lets small shareholders leave at a similar price to the one paid to the large one.",
        "Mergers also need approval from shareholders and from the National Company Law Tribunal, and large ones from the Competition Commission.",
      ],
    },
    {
      title: "Why so many deals fail",
      body: [
        {
          steps: [
            "The buyer pays too much, usually after a contest.",
            "The savings were counted twice or were never real.",
            "The two cultures do not fit, and the best people leave.",
            "The deal is paid with debt just before a downturn.",
            "Managers are busy with the merger while customers go elsewhere.",
          ],
        },
      ],
    },
    {
      title: "What to do if you own shares",
      body: [
        {
          list: [
            "Target gets a cash offer: compare it with the market price. A gap means that people doubt the deal will close.",
            "Target is merged for shares: note the swap ratio. Your original cost and date usually carry over for tax.",
            "Buyer’s share falls on the news: read why before you act.",
          ],
        },
      ],
    },
  ],
  story: {
    title: "Tata Steel and Corus, HDFC and HDFC Bank",
    body: [
      "In 2007 Tata Steel bought the British-Dutch company Corus after an auction against CSN of Brazil. Its first offer had been 455 pence a share. It won at 608 pence, about $12 billion, much of it borrowed. A year later came the financial crisis, and steel demand collapsed. Tata wrote off billions and in 2016 sold a part of the British business for one pound.",
      "In July 2023 the home lender HDFC joined HDFC Bank in a deal of about $40 billion. No cash was paid. Owners of 25 HDFC shares got 42 shares of the bank. The two had worked together for almost thirty years, and the bank could now offer home loans to its own customers. Even this friendly merger brought problems: the bank took over many loans and few deposits, and its share did little for the following year and a half.",
      "One deal was a race with borrowed money at the top of the market. The other was a marriage of old friends paid in shares. Price, timing and payment decided more than the plan did.",
    ],
    source: { name: "Business Today", url: "https://www.businesstoday.in/magazine/cover-story/story/what-went-wrong-with-tata-steel-uk-operations-63609-2016-04-21" },
  },
  watch: [
    "Many deals never deliver the savings that were promised.",
    "The buyer’s share price often falls when a deal is announced.",
    "If you hold shares in the target, read the open offer and its deadline.",
  ],
  faqs: [
    { question: "What is a demerger?", answer: "The opposite of a merger: a company divides itself in two. Owners then hold shares in both. It often helps if one part was hidden behind the other." },
    { question: "What is a poison pill?", answer: "A defence against a hostile takeover, for example by issuing cheap new shares to everyone except the attacker. It is common in the United States and hardly possible in India." },
    { question: "What happens to employees?", answer: "Contracts usually continue under the new owner, but double jobs are cut. Support departments such as finance and HR are hit first." },
  ],
  calculators: ["business-valuation-calculator", "roi-calculator"],
} satisfies Note;
