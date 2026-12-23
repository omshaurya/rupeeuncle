import type { Note } from "../../../types/blog";

export default {
  title: "What is insurance?",
  definition: "Insurance is a contract. You pay a small, certain amount called the premium, and the insurer pays for a large loss if it happens.",
  analogy: "A village of 100 homes knows that one will burn down each year. If every family puts in 1% of the cost of a house, nobody is ruined.",
  how: "The insurer pools premiums from many people and pays the few who have a loss. You choose the cover, called the sum insured. When something happens you make a claim, and the policy wording decides what is paid.",
  types: [
    { name: "Life insurance", text: "Pays your family if you die." },
    { name: "Health insurance", text: "Pays hospital bills." },
    { name: "Motor insurance", text: "Third-party cover is required by law. Own-damage cover is optional." },
    { name: "Home and travel insurance", text: "Cover fire, theft, lost bags or a cancelled trip." },
  ],
  example: "Say 1 in 500 people in a group makes a claim of ₹10 lakh each year. The fair cost is ₹10,00,000 ÷ 500, or ₹2,000 each. The premium is higher, to cover expenses and profit.",
  sections: [
    {
      title: "Why it works",
      body: [
        "Nobody can say whether your house will burn down this year. But among a million houses, the number that burn is quite steady from year to year. This is the law of large numbers, and it lets an insurer set a price for something that is a mystery to each family.",
        "It works only if losses are independent. Fires are. A flood or a war hits everyone together, so insurers limit such risks or insure themselves with bigger companies. That is called reinsurance.",
      ],
    },
    {
      title: "Three principles behind every policy",
      body: [
        {
          list: [
            "Utmost good faith: you must tell the insurer what it needs to know, and it must tell you what the policy does not cover.",
            "Insurable interest: you can insure only what would cost you money to lose. You cannot insure a stranger’s life.",
            "Indemnity: for goods and health, you are paid your loss and no more. Two policies do not mean double money. Life insurance is the exception.",
          ],
        },
      ],
    },
    {
      title: "Words on the policy, in plain language",
      body: [
        {
          table: [
            ["Word", "Meaning"],
            ["Sum insured", "The most the insurer will pay"],
            ["Deductible", "The first part of each loss, which you pay"],
            ["Co-payment", "A share of every bill, which you pay"],
            ["Exclusion", "What is never covered"],
            ["Waiting period", "Time before some things are covered"],
            ["Rider", "An optional extra for more premium"],
            ["Free-look period", "30 days to cancel a new life or health policy"],
          ],
        },
      ],
    },
    {
      title: "What to insure, and what to leave",
      body: [
        "Make two columns: how likely is it, and how bad would it be? Rare and terrible is what insurance is for: early death, serious illness, a big accident, fire. Frequent and small, such as a cracked phone or a delayed flight, is cheaper to pay yourself.",
        "A higher deductible lowers the premium because it removes the small claims. If you have an emergency fund, this is often a good trade.",
      ],
    },
  ],
  story: {
    title: "It began in a coffee house",
    body: [
      "In the 1680s Edward Lloyd ran a coffee house near the Thames in London. Ship owners came there for news. An owner who feared losing a ship would pass round a paper with its details. Wealthy men wrote their names under it, each with the share of the loss they would pay, in return for a fee.",
      "They were the first “underwriters”, because they wrote under the line. No single one could have paid for a ship, but thirty of them could. The place grew into Lloyd’s of London, which still insures ships, satellites and even singers’ voices. The idea has not changed in more than 300 years: many people each carry a little, so that nobody is crushed.",
    ],
  },
  watch: [
    "Insure what would ruin you, not what would annoy you.",
    "Answer every health question honestly. Hidden facts are a common reason for rejected claims.",
    "Read the exclusions before you pay, not when you claim.",
  ],
  faqs: [
    { question: "Is the premium wasted if nothing happens?", answer: "No more than the salary of a night guard. You paid for protection during the year, and you had it." },
    { question: "Who watches over insurers?", answer: "The Insurance Regulatory and Development Authority of India, IRDAI. It makes them keep enough money to pay claims." },
    { question: "Is there GST on premiums?", answer: "Since 22 September 2025, individual life and health policies are free of GST. Motor and most other policies carry 18%." },
  ],
  calculators: ["term-insurance-calculator", "health-insurance-calculator"],
} satisfies Note;
