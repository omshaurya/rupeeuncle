import type { Note } from "../../../types/blog";

export default {
  title: "What is cryptocurrency?",
  definition: "A cryptocurrency is digital money recorded on a shared computer network instead of by a bank. Bitcoin was the first.",
  analogy: "Imagine a village where every family keeps a copy of the same account book. Nobody can cheat, because everyone else’s copy would disagree.",
  how: "Transactions are grouped into blocks and added to a public record called a blockchain. You hold coins with a private key. The price depends only on what others will pay, since there is no profit, rent or government behind most coins.",
  types: [
    { name: "Coins", text: "Such as Bitcoin, with their own blockchain." },
    { name: "Tokens", text: "Built on another blockchain, such as Ethereum’s." },
    { name: "Stablecoins", text: "Meant to hold the value of a currency such as the dollar." },
    { name: "e-Rupee", text: "Digital cash from the RBI. This is legal tender, not a cryptocurrency." },
  ],
  example: "You buy a coin for ₹50,000 and sell for ₹80,000. The gain is ₹30,000, and tax at 30% is ₹9,000, plus cess. If another coin loses ₹20,000, you cannot set that loss against the gain.",
  sections: [
    {
      title: "What a blockchain does",
      body: [
        "A blockchain is a list of transactions that many computers store at the same time. New ones are gathered into a block. The network must agree that the block is valid, and then it is added to the chain and cannot easily be changed.",
        "Bitcoin reaches agreement through “proof of work”: computers race to solve a puzzle, which costs a lot of electricity. Ethereum uses “proof of stake”: people lock up coins and lose them if they cheat. The aim in both is that nobody needs to trust a bank.",
      ],
    },
    {
      title: "Where does the value come from?",
      body: [
        "A share is a claim on profits, a bond on interest, and a flat on rent. Bitcoin pays nothing. It has a fixed limit of 21 million coins, so its supporters call it digital gold. Its critics reply that being rare is not enough, because someone must also want it.",
        "Both agree on one point: the price is whatever the next buyer pays. That is why it can triple or fall by three-quarters within a year without any change in what it is.",
      ],
    },
    {
      title: "Tax in India, worked out",
      body: [
        "You buy coin A for ₹1,00,000 and sell it for ₹1,60,000. You buy coin B for ₹1,00,000 and sell it for ₹60,000. In total you gained ₹20,000. But the loss does not count. You pay 30% on ₹60,000, which is ₹18,000, plus 4% cess, or ₹18,720.",
        "You keep ₹1,280 of a ₹20,000 profit. You also cannot carry the loss forward or deduct any cost except the purchase price.",
      ],
    },
    {
      title: "If you decide to try it anyway",
      body: [
        {
          steps: [
            "Use only money whose complete loss would not change your life, at most 1% to 5% of your savings.",
            "Use an exchange registered with India’s Financial Intelligence Unit.",
            "Never keep large amounts on an exchange. Learn how a hardware wallet works first.",
            "Write the recovery phrase on paper and show it to nobody. Whoever has it owns the coins.",
            "Ignore coins that a celebrity or a chat group recommends.",
          ],
        },
      ],
    },
  ],
  story: {
    title: "WazirX: 45% of the coins gone overnight",
    body: [
      "On 18 July 2024 hackers took about $235 million from WazirX, then one of India’s largest crypto exchanges. That was close to half of what it held for its users. Withdrawals stopped the same day.",
      "The company went to a court in Singapore to divide what was left. Users voted on a plan, and trading began again on 24 October 2025, some 15 months later. They got back about 85% of the value of their claims as fixed on the day of the hack, and tokens for a share in future recoveries.",
      "There was no deposit insurance, no ombudsman and no RBI rescue. Many learned only then that coins on an exchange are a promise from a company, and not something in your own pocket.",
    ],
    source: { name: "Wikipedia: 2024 WazirX hack", url: "https://en.wikipedia.org/wiki/2024_WazirX_hack" },
  },
  watch: [
    "Crypto is not legal tender in India, and investors have little protection.",
    "1% is deducted as TDS on most sales above a small yearly limit.",
    "Prices have fallen by more than half many times. Put in only what you could lose.",
  ],
  faqs: [
    { question: "Is crypto legal in India?", answer: "Buying and holding it is not banned, and it is taxed. It is not legal tender, and there is no full law that protects investors." },
    { question: "Are stablecoins safe?", answer: "They are as safe as the company and the reserves behind them. In May 2022 a large one, TerraUSD, lost almost all its value within days." },
    { question: "Is blockchain useful without coins?", answer: "Possibly, for example for land records or trade papers. So far, many projects have found that an ordinary database does the job." },
  ],
  calculators: ["roi-calculator", "capital-gains-calculator"],
} satisfies Note;
