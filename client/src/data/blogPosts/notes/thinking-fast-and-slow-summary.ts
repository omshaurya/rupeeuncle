import type { Note } from "../../../types/blog";

export default {
  title: "Thinking, Fast and Slow: summary for investors",
  author: "Daniel Kahneman, 2011",
  definition: "Thinking, Fast and Slow explains how we decide, and why we make the same mistakes again and again. Kahneman, a psychologist, received the Nobel Prize in economics in 2002 for the research behind it, much of it done with Amos Tversky.",
  analogy: "Your mind has an autopilot and a pilot. The autopilot flies nearly all the time and does it well. The trouble starts when it meets a storm it has never seen, and the pilot is asleep.",
  how: "System 1 is fast, automatic and emotional. System 2 is slow, careful and lazy. System 1 offers an answer, and System 2 usually signs it without reading. Kahneman describes the errors that follow, and when you should slow down.",
  typesTitle: "Key ideas",
  types: [
    { name: "Loss aversion", text: "A loss hurts about twice as much as an equal gain pleases." },
    { name: "Anchoring", text: "The first number we hear pulls our estimate towards it." },
    { name: "Availability", text: "What comes to mind easily seems more likely." },
    { name: "Outside view", text: "Ask how similar cases ended before you look at your own." },
  ],
  example: "A bat and a ball cost ₹110 together. The bat costs ₹100 more than the ball. How much is the ball? Most people say ₹10. But then the bat would be ₹110 and both ₹120. The answer is ₹5. Your System 1 answered, and System 2 did not check.",
  sections: [
    {
      title: "Biases and what they do to your money",
      body: [
        {
          table: [
            ["Bias", "How it shows", "What helps"],
            ["Loss aversion", "Keeping a bad fund until it is “back to my price”", "Ask: would I buy it today?"],
            ["Anchoring", "“It was ₹800, so ₹400 is cheap”", "Look at value and ignore the old price"],
            ["Availability", "Buying insurance after a flood, stopping two years later", "Decide by checklist"],
            ["Overconfidence", "One large bet", "Limit any share to 5%"],
            ["Narrow framing", "Checking each share every day", "Look at the whole, twice a year"],
            ["Sunk cost", "Paying a poor policy because you have paid for years", "Count only future costs and gains"],
          ],
        },
      ],
    },
    {
      title: "Prospect theory",
      body: [
        "Would you rather have ₹900 for certain, or a 90% chance of ₹1,000? Most people take the certain money. Now: lose ₹900 for certain, or take a 90% chance of losing ₹1,000? Most people gamble.",
        "So we avoid risk when we are winning and look for it when we are losing. This is why people sell winners early and hold losers, and why traders double their bets after a loss.",
      ],
    },
    {
      title: "Regression to the mean",
      body: [
        "Israeli flight instructors told Kahneman that praise made pilots worse and shouting made them better. He saw that neither was true. After an unusually good landing the next is likely to be more average, and the same after a bad one, whatever anyone says.",
        "The best mutual fund of last year is like that good landing. Part of the result was skill, part was luck, and luck does not repeat.",
      ],
    },
    {
      title: "The premortem",
      body: [
        "Before a big decision, imagine that a year has passed and it was a disaster. Write for ten minutes how it happened. People find risks this way that they would not mention when asked “Any concerns?” Try it before you buy a flat, leave a job or lend money to a friend.",
      ],
    },
    {
      title: "Five rules for your System 2",
      body: [
        {
          steps: [
            "Wait 48 hours before any purchase above a tenth of your salary.",
            "Write down why you buy an investment and what would make you sell.",
            "Automate saving, so that no daily decision is needed.",
            "Look at your portfolio twice a year.",
            "Before you decide, ask how it went for others who did the same.",
          ],
        },
      ],
    },
  ],
  story: {
    title: "The advisers whose skill was zero",
    body: [
      "A firm that looked after wealthy clients once invited Kahneman to speak and gave him the results of 25 advisers over eight years. He compared each year’s ranking with every other, 28 pairs in all, to see whether the same people did well.",
      "The average correlation was 0.01, which is as good as zero. The ranking was like that of a dice game. Yet the firm paid bonuses for it as if it were skill.",
      "Kahneman told the directors. They were not angry. They nodded, went on with dinner, and nothing changed. A fact that threatens people’s work and self-image, he writes, is simply not absorbed. If you hear yourself explaining why the figures do not apply to you, think of that dinner.",
    ],
  },
  watch: [
    "It is long and dense. Read one chapter at a time.",
    "Some of the studies it cites, above all on “priming”, could not be repeated. Kahneman later said that he had trusted them too much.",
    "Knowing a bias does not remove it. Rules help more than good intentions.",
  ],
  faqs: [
    { question: "Is it a finance book?", answer: "No, but there is hardly a better one on why investors harm themselves." },
    { question: "What should I read if I have little time?", answer: "Part 3 on overconfidence and Part 4 on choices. They have the most about money." },
    { question: "Is System 1 bad?", answer: "No. You need it to drive, talk and recognise faces. It is unreliable with statistics, large numbers and long periods, and money has all three." },
  ],
  calculators: ["emergency-fund-calculator", "lumpsum-calculator", "sip-calculator"],
} satisfies Note;
