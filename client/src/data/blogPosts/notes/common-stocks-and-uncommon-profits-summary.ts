import type { Note } from "../../../types/blog";

export default {
  title: "Common Stocks and Uncommon Profits: summary",
  author: "Philip A. Fisher, 1958",
  definition: "Fisher shows how to find companies that can grow for decades, by looking at their people, research and customers and not only at their accounts. If you choose well, he says, the time to sell is almost never.",
  analogy: "Graham checks a horse’s teeth and asks for a discount. Fisher talks to the trainer, the jockey and the rivals. Then he pays a fair price and keeps the horse for its whole career.",
  how: "Fisher talks to customers, suppliers, competitors and former employees. He calls this scuttlebutt. He then goes through fifteen questions about the company, buys only a few outstanding ones, and holds them for as long as they stay outstanding.",
  typesTitle: "Key ideas",
  types: [
    { name: "Scuttlebutt", text: "Learn about a company from everyone around it." },
    { name: "Fifteen points", text: "A checklist on products, people, margins and honesty." },
    { name: "Hold for the long term", text: "Selling a great company early is the costliest mistake." },
    { name: "Few but well known", text: "Ten shares you understand beat fifty that you do not." },
  ],
  example: "You sell a share after it has doubled from ₹1 lakh to ₹2 lakh, and feel clever. If it goes on growing 18% a year for 15 more years, it would have been worth about ₹24 lakh. If the ₹2 lakh earns 7% instead, you have ₹5.5 lakh. That sale cost you more than most bad purchases could.",
  sections: [
    {
      title: "The fifteen points in five groups",
      body: [
        {
          list: [
            "Market: can sales grow for years? Is there a will to develop the next product when this one is mature?",
            "Research and sales: does the company get enough out of its research? Is its sales team above average?",
            "Profit: are the margins good, and what is being done to improve them?",
            "People: are relations with staff and among managers good? Is there more than one person who can lead?",
            "Honesty: does management talk openly in bad times? Is its integrity beyond doubt?",
          ],
        },
        "On the last point he allows no compromise. If you doubt the honesty of the people in charge, nothing else counts.",
      ],
    },
    {
      title: "Scuttlebutt for ordinary people",
      body: [
        {
          steps: [
            "Ask shopkeepers which brand sells without a discount, and which company settles returns without a fight.",
            "Read reviews by employees and see what they agree on.",
            "Look at which companies competitors mention with respect.",
            "Read the calls with analysts over three years. Did the managers do what they had promised?",
            "Ask people in the trade: “Which company, apart from yours, would you be afraid of?”",
          ],
        },
      ],
    },
    {
      title: "Three reasons to sell",
      body: [
        {
          list: [
            "You made a mistake about the company.",
            "It no longer meets the fifteen points, usually because management has become comfortable.",
            "You have found something clearly better. This is rare, he warns.",
          ],
        },
        "A high price or a forecast of a crash is not on the list. Neither is “it has gone up so much”.",
      ],
    },
    {
      title: "Fisher and Graham side by side",
      body: [
        {
          table: [
            ["", "Graham", "Fisher"],
            ["Looks at", "Figures", "People and products"],
            ["Buys", "Cheap", "Outstanding"],
            ["Holds", "Until the price is fair", "For decades"],
            ["Number of shares", "Many", "Few"],
          ],
        },
        "Buffett once described himself as 85% Graham and 15% Fisher. Over the years, by most accounts, the second part grew.",
      ],
    },
    {
      title: "Mistakes he warns against",
      body: [
        {
          list: [
            "Buying a young company because of its story alone.",
            "Waiting for a price a few paise lower and missing the whole rise.",
            "Following the crowd.",
            "Spreading your money so thin that nothing matters.",
          ],
        },
      ],
    },
  ],
  story: {
    title: "Motorola, bought in 1955",
    body: [
      "Fisher bought shares of Motorola in 1955. At the time it made radios and televisions and was moving into electronics. He had spoken with people around the company and was impressed by the managers.",
      "He kept the shares until he died in 2004, almost fifty years later. In a later book he mentioned that over 21 years they had grown to about twenty times their price, against seven times for the market. They fell sharply in several of those years, and he did not sell.",
      "There is another side. After 2000 Motorola lost its lead to Nokia and then to Apple. Even a company chosen with fifteen questions does not stay great for ever, and “almost never” is not quite “never”.",
    ],
  },
  watch: [
    "Private investors can seldom question suppliers and managers.",
    "A great company can still be too expensive. Fisher says little about price.",
    "Owning few shares is only for people who really do the work.",
  ],
  faqs: [
    { question: "Is it hard to read?", answer: "Not hard, but old-fashioned. The first part, with the fifteen points, is the core." },
    { question: "Do I need an accounting degree for this?", answer: "No. You need curiosity and patience, and enough accounting to notice if the figures contradict the story." },
    { question: "Is it a good choice after The Intelligent Investor?", answer: "Yes. Together they show the two sides of nearly every modern investor: the price and the business." },
  ],
  calculators: ["cagr-calculator", "lumpsum-calculator", "capital-gains-calculator"],
} satisfies Note;
