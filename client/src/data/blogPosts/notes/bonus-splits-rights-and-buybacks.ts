import type { Note } from "../../../types/blog";

export default {
  title: "What are bonus issues, splits, rights and buybacks?",
  definition: "These are corporate actions: steps a company takes that change the number of its shares. Some change nothing about your wealth, and some ask you to make a decision.",
  analogy: "Cut a cake into 8 pieces or 16 and you have the same cake. That is a split or a bonus. A rights issue bakes more cake and asks you to pay for some. A buyback is when the baker buys slices back, so each remaining slice is a bigger part of the cake.",
  how: "The board announces the action and a record date. If you hold the shares on that date, you qualify. For a bonus or a split you do nothing. For a rights issue or a buyback you must choose, and there is a deadline.",
  types: [
    { name: "Bonus issue", text: "Free extra shares from the company’s reserves. A 1:1 bonus gives one for each one held." },
    { name: "Stock split", text: "One share is divided into several with a smaller face value." },
    { name: "Rights issue", text: "Existing shareholders may buy new shares, usually below the market price." },
    { name: "Buyback", text: "The company buys its own shares and cancels them." },
  ],
  example: "You own 100 shares at ₹1,200, worth ₹1,20,000. After a 1:1 bonus you own 200 at about ₹600, still ₹1,20,000. After a 1-for-4 rights issue at ₹900 instead, you could buy 25 more. You would then have 125 shares at about ₹1,140, having paid ₹22,500 extra.",
  sections: [
    {
      title: "Why companies do these things",
      body: [
        "A split brings a high price down so that small investors can buy a share. A bonus does the same and signals confidence. Neither brings the company any money.",
        "A rights issue raises cash without a loan and offers it to existing owners first. Ask what the money is for. Growth is a good answer, and paying old debts is a weaker one.",
        "A buyback returns cash to shareholders. With fewer shares, each one has a bigger claim on profit. It also tells you that the company cannot find a better use for the money.",
      ],
    },
    {
      title: "The price after a rights issue",
      body: [
        "Take the example above. Before the issue there are 4 shares at ₹1,200, worth ₹4,800. One new share adds ₹900, so 5 shares are worth ₹5,700, or ₹1,140 each. This is called the theoretical ex-rights price.",
        "The right to buy at ₹900 something worth ₹1,140 has value, about ₹240 a share. That is why ignoring it costs you money. Either use it or sell it before the deadline.",
      ],
    },
    {
      title: "Tax on a buyback",
      body: [
        "The rules have changed three times in a short period. From 1 April 2026 the gain is taxed as a capital gain: the buyback price minus what you paid. Promoters pay extra. Between October 2024 and March 2026 the whole amount was treated as a dividend, which was much harsher for small investors. Older articles may describe the earlier rules.",
      ],
    },
    {
      title: "What to do when you get the email",
      body: [
        {
          steps: [
            "Read which action it is and note the last date.",
            "Bonus or split: do nothing, and check the new number of shares in your demat account a few days later.",
            "Rights: compare the offer price with the market price, and decide whether you want more of this company.",
            "Buyback: compare the offer price with the market price, and remember that only a part of your shares may be accepted.",
          ],
        },
      ],
    },
  ],
  story: {
    title: "Infosys buys back ₹18,000 crore of its shares",
    body: [
      "In 2025 Infosys announced its largest buyback: ₹18,000 crore at ₹1,800 a share, well above the market price at the time. So many shareholders wanted to sell that they offered about five times as many shares as the company would take.",
      "That is common. A part of each buyback is reserved for small shareholders, and their chances are better, but you should still not expect all your shares to be accepted. The rest stay in your account at the market price.",
    ],
    source: { name: "Business Standard", url: "https://www.business-standard.com/markets/news/infosys-buyback-tendering-five-times-offer-size-125112500801_1.html" },
  },
  watch: [
    "A bonus or a split does not make a share cheaper in any way that matters.",
    "If you ignore a rights issue, your part of the company shrinks. You may be able to sell the rights.",
    "A buyback at a high price can waste the company’s money.",
  ],
  faqs: [
    { question: "My share price fell by half overnight. What happened?", answer: "Check for a bonus or a split first. If there was one, you now have more shares and your total is about the same." },
    { question: "Do bonus shares have a cost for tax?", answer: "Their cost is taken as zero, and their holding period starts on the day they are allotted. The original shares keep their full cost." },
    { question: "What is a demerger?", answer: "A company separates one of its businesses into a new company and gives you shares in it. Your original cost is divided between the two." },
  ],
  calculators: ["stock-average-calculator", "dividend-yield-calculator"],
} satisfies Note;
