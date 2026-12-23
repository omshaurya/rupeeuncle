import type { Note } from "../../../types/blog";

export default {
  title: "The Psychology of Money: summary and lessons",
  author: "Morgan Housel, 2020",
  definition: "The Psychology of Money says that doing well with money has less to do with intelligence than with behaviour. In about twenty short chapters, Housel shows how fear, envy, luck and patience shape results.",
  analogy: "Money is less like physics and more like dieting. Everyone knows the rules. The person who wins is the one who can keep to them on a bad Tuesday.",
  how: "Each chapter takes one idea and explains it with a story from history or business. Together they lead to a simple plan: save a lot, keep room for mistakes, leave investments alone for decades, and decide for yourself what is enough.",
  typesTitle: "Key ideas",
  types: [
    { name: "Tails drive everything", text: "A few decisions or shares produce most of the result." },
    { name: "Room for error", text: "Plan for the plan not going according to plan." },
    { name: "Wealth is what you do not see", text: "It is the car that was not bought." },
    { name: "Enough", text: "The hardest skill is to stop moving the goalpost." },
  ],
  example: "₹10,000 a month at 12% becomes about ₹1 crore after 20 years. After 30 years it is about ₹3.5 crore. The last ten years add two and a half times as much as the first twenty, with the same monthly sum. Staying matters more than cleverness.",
  sections: [
    {
      title: "No one is crazy",
      body: [
        "A person who grew up with high inflation sees money differently from one who grew up during a boom. Both have seen only a tiny part of what can happen, and both believe that it is how the world works. So before you judge someone’s choices, ask what they lived through.",
        "In India this explains a lot. Grandparents who saw shortages trust gold and land. Their grandchildren, who have mostly seen rising markets, trust apps. Each is partly right.",
      ],
    },
    {
      title: "Luck and risk",
      body: [
        "Bill Gates went to one of the few schools in the world that had a computer in 1968. He says that there would have been no Microsoft without it. His equally gifted school friend Kent Evans died in a mountain accident before finishing school.",
        "Housel’s advice: be careful whom you admire and whom you look down on, and learn from broad patterns and not from extreme single cases.",
      ],
    },
    {
      title: "Getting rich and staying rich are two skills",
      body: [
        {
          table: [
            ["Getting it", "Keeping it"],
            ["Taking risks", "Fear of losing it"],
            ["Optimism", "Some paranoia"],
            ["Being bold", "Being frugal and humble"],
          ],
        },
        "Compounding works only if you are never forced to stop. That is why cash that seems lazy can be the most valuable thing you own: it saves you from selling shares in a crash.",
      ],
    },
    {
      title: "The highest form of wealth",
      body: [
        "It is waking up and being able to say, “I can do what I want today.” For Housel, control over your time is the best return that money gives. A higher salary that costs you every evening may be a poor trade.",
      ],
    },
    {
      title: "Turn it into habits",
      body: [
        {
          steps: [
            "Save without a goal. You do not need a reason to have a reserve.",
            "Choose a mix of investments that lets you sleep, even if it is not the best on paper.",
            "Look at your portfolio less often.",
            "Write down what “enough” means for your family.",
            "Expect a fall of 30% at some point, and treat it as a fee and not a fine.",
          ],
        },
      ],
    },
  ],
  story: {
    title: "The janitor and the banker",
    body: [
      "Housel opens with Ronald Read, who worked at a petrol station and as a cleaner in a small American town. When he died in 2014 at 92, he left more than $8 million, most of it to the local hospital and library. He had saved a little and held good shares for decades.",
      "In the same period a top executive from a famous bank with a Harvard degree borrowed heavily for a huge house and went bankrupt after the 2008 crisis.",
      "Housel points out that there is hardly another field where someone without training can beat an expert by so much. No one without training does a better heart operation than a surgeon. With money it happens, because patience counts for more than knowledge.",
    ],
  },
  watch: [
    "Many examples come from the United States, where markets have been unusually kind.",
    "It offers principles and no detailed plan.",
    "“Reasonable beats rational” can become an excuse for a costly habit. Check now and then what it costs you.",
  ],
  faqs: [
    { question: "Is it good for beginners?", answer: "Yes. It has no formulas, and each chapter takes ten minutes." },
    { question: "What is its most useful idea?", answer: "For most readers, room for error: keep more cash and less debt than the calculation says you need." },
    { question: "Does it tell me where to invest?", answer: "Only in passing. In the last chapter Housel says that he uses low-cost index funds, owns his home without a loan and keeps a lot of cash." },
  ],
  calculators: ["compound-interest-calculator", "sip-calculator", "emergency-fund-calculator"],
} satisfies Note;
