import type { Note } from "../../../types/blog";

export default {
  title: "One Up on Wall Street: summary and lessons",
  author: "Peter Lynch with John Rothchild, 1989",
  definition: "One Up on Wall Street says that ordinary people can find great companies before the professionals do, because they see them at work and in shops. But Lynch insists that noticing a product is only the start. The homework comes next.",
  analogy: "You live next to the kitchen, while the analyst reads the menu in an office. You smell first what is cooking. You should still check whether the restaurant makes money.",
  how: "Lynch ran the Magellan fund from 1977 to 1990. He explains where he found ideas, how he sorted companies into six types, what he checked in their accounts and when he sold. For each share you should be able to tell its story in two minutes.",
  typesTitle: "Key ideas",
  types: [
    { name: "Invest in what you know", text: "Use your job and daily life to find ideas." },
    { name: "Six types of company", text: "Each type calls for different expectations." },
    { name: "Tenbagger", text: "A share that grows to ten times its price." },
    { name: "The two-minute story", text: "If you cannot explain why you own it, do not own it." },
  ],
  example: "You own ten shares at ₹10,000 each. Three fall to nothing, five move nowhere, one doubles and one becomes a tenbagger. You have 0 + ₹50,000 + ₹20,000 + ₹1,00,000 = ₹1,70,000 from ₹1,00,000, although eight of the ten earned nothing.",
  sections: [
    {
      title: "The six types",
      body: [
        {
          table: [
            ["Type", "What it is", "What to expect"],
            ["Slow growers", "Large and old, with good dividends", "Income"],
            ["Stalwarts", "Big, growing 10% to 12%", "30% to 50%, then look again"],
            ["Fast growers", "Small, growing 20% to 25%", "The tenbaggers, and many failures"],
            ["Cyclicals", "Steel, cars, airlines", "Buy in gloom, sell in boom"],
            ["Turnarounds", "Nearly broken", "Everything or nothing"],
            ["Asset plays", "Own something hidden, such as land", "Wait until others notice"],
          ],
        },
        "The mistake is to treat one type like another, for example to hold a steel company for ever as if it were a stalwart.",
      ],
    },
    {
      title: "Lynch’s homework list",
      body: [
        {
          steps: [
            "What part of profits comes from the product that you like?",
            "How does the P/E compare with the growth in profit? A P/E of 20 for growth of 20% is fair. This is the PEG ratio of 1.",
            "How much debt is there compared with equity?",
            "Is stock in the warehouse growing faster than sales? That is a warning.",
            "Is there still room to grow into new cities?",
            "Are insiders buying?",
          ],
        },
      ],
    },
    {
      title: "What he likes and avoids",
      body: [
        {
          list: [
            "He likes: a dull name, a dull business, something that people must keep buying, and no analysts who follow it.",
            "He avoids: the hottest share in the hottest industry, “the next Infosys”, companies that buy unrelated businesses, and whispered tips.",
            "He never tries to forecast the economy. Thirteen minutes a year on it, he says, are ten too many.",
          ],
        },
      ],
    },
    {
      title: "When to sell",
      body: [
        "Sell when the story has changed, and not when the price has. A stalwart that has gone up 50% without higher profits can be swapped for another. A fast grower should be held as long as it still grows and finds new places. Lynch warns against pulling out the flowers and watering the weeds.",
      ],
    },
    {
      title: "Before you buy any share",
      body: [
        "He asks three personal questions. Do I own a home? Do I need this money in the next few years? Can I stay calm when it falls by half? If the answers are no, yes and no, close the book.",
      ],
    },
  ],
  story: {
    title: "A great fund whose investors earned less",
    body: [
      "From 1977 to 1990 the Magellan fund grew by about 29% a year, one of the best records ever. $1,000 at the start became around $28,000.",
      "Many who invested in it did far worse. They came after a strong year, left after a fall and so missed the recoveries. Lynch himself found this painful, and he often told the story to show that the stomach matters more than the brain.",
      "In 1990, at 46, he stopped. He said that nobody on a deathbed had ever wished for more time at the office. There is a lesson about money there too.",
    ],
  },
  watch: [
    "“Buy what you know” has been quoted so often without the homework that Lynch has complained about it.",
    "He worked with a large team and visited hundreds of companies a year.",
    "Small companies in India can have weak accounts. Check cash flow and promoters more strictly than he did.",
  ],
  faqs: [
    { question: "Can small investors really beat professionals?", answer: "Some can, since they may buy small companies, wait for years and need not explain a bad quarter. Most do not, usually because they skip the homework." },
    { question: "How many shares should I own?", answer: "Lynch suggests as many as you can follow well. For someone with a job, he thinks of 8 to 12, and no more than 5 at a time in the beginning." },
    { question: "Do the ideas work in India?", answer: "Yes. Many Indian winners sold paint, biscuits, undergarments or loans to people who could see them every day." },
  ],
  calculators: ["cagr-calculator", "brokerage-calculator", "capital-gains-calculator"],
} satisfies Note;
