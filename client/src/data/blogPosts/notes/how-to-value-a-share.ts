import type { Note } from "../../../types/blog";

export default {
  title: "How do you know if a share is cheap or expensive?",
  definition: "Valuation means comparing a share’s price with what the business earns, owns and may earn in future. A share is cheap only if you get more value than you pay for.",
  analogy: "Two flats cost ₹50 lakh each. One earns rent of ₹20,000 a month and the other earns ₹10,000. The price tag is the same, and the first is half as expensive. Shares are judged in the same way, with profit in place of rent.",
  how: "Investors start with quick ratios such as P/E and P/B, compare them with similar companies and with the company’s own past, and then ask what growth the price already assumes. Careful investors also leave a gap for being wrong, called a margin of safety.",
  types: [
    { name: "P/E ratio", text: "Price divided by yearly profit per share. The most common measure." },
    { name: "P/B ratio", text: "Price divided by book value per share. Useful for banks." },
    { name: "EV/EBITDA", text: "Enterprise value divided by operating profit. Takes debt into account." },
    { name: "PEG ratio", text: "P/E divided by the yearly growth rate. Links price to growth." },
  ],
  example: "A share trades at ₹900 and earns ₹30, so its P/E is 30. If profit grows 20% a year for five years, earnings become about ₹74.65 a share. If investors then pay only 18 times profit, the price is ₹1,344. That is a return of about 8.4% a year, even though profit grew at 20%.",
  sections: [
    {
      title: "What a P/E ratio really says",
      body: [
        "A P/E of 25 means you pay ₹25 for each ₹1 of yearly profit. Turn it upside down and you get the earnings yield: 1 ÷ 25, or 4%. If a safe deposit pays 7%, a 4% earnings yield makes sense only if the profit will grow.",
        "So every P/E contains a forecast. A high one says that the market expects fast growth for many years. You make money when reality turns out better than that forecast, and lose when it turns out worse, even if the company does well.",
      ],
    },
    {
      title: "Growth and price work together",
      body: [
        {
          table: [
            ["", "Fast grower", "Steady company"],
            ["Price", "₹900", "₹900"],
            ["Profit per share now", "₹15", "₹60"],
            ["P/E now", "60", "15"],
            ["Growth a year", "25%", "10%"],
            ["Profit per share in 5 years", "₹45.78", "₹96.63"],
            ["P/E in 5 years", "25", "15"],
            ["Price in 5 years", "₹1,144", "₹1,449"],
          ],
        },
        "The fast grower tripled its profit and gave a smaller return, because buyers had paid for that growth in advance.",
      ],
    },
    {
      title: "A simple routine",
      body: [
        {
          steps: [
            "Find the P/E for each of the past ten years. Is it now near the top or the bottom of that range?",
            "Compare it with three close rivals.",
            "Estimate growth from the past five years, then cut it by a third to be careful.",
            "Work out the price in five years with a lower P/E than today’s.",
            "Buy only if the return is well above what a deposit gives. If not, wait.",
          ],
        },
      ],
    },
    {
      title: "Margin of safety",
      body: [
        "Every estimate is wrong by some amount. If you think a share is worth ₹500, buying at ₹490 leaves no room for error. Buying at ₹350 does. Benjamin Graham, who taught Warren Buffett, called this gap the margin of safety and thought it the most important idea in investing.",
      ],
    },
  ],
  story: {
    title: "Cisco: a great company at the wrong price",
    body: [
      "In March 2000 Cisco, which makes equipment for the internet, briefly became the most valuable company in the world. Its P/E was well above 100. People who bought believed that the internet would change everything, and they were right.",
      "Over the following two years the share fell by more than 80%. The company went on growing and earned far more in later years, but the share needed about 25 years to return to its price of 2000. The forecast about the internet was correct. The price was the mistake.",
    ],
  },
  watch: [
    "There is no single good P/E. A 40 can be fair for one company and a 10 can be too much for another.",
    "A very low P/E often means that profit is about to fall.",
    "Do not use P/E for a company that makes a loss, or for one at the peak of a cycle.",
  ],
  faqs: [
    { question: "What is a good P/E for the Nifty 50?", answer: "Over the past two decades it has mostly moved between about 15 and 30. A high reading has often been followed by weaker returns over the next several years, though not always." },
    { question: "Is a share at its lowest price in a year a bargain?", answer: "Only if the business is fine. A 52-week low tells you where the price has been, and nothing about value." },
    { question: "Should beginners try to value shares?", answer: "Learn it, because it will protect you from hype. But if you do not enjoy it, an index fund gives you a fair share of the market without it." },
  ],
  calculators: ["business-valuation-calculator", "cagr-calculator", "present-value-calculator"],
} satisfies Note;
