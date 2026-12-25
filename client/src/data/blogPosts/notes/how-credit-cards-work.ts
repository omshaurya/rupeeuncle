import type { Note } from "../../../types/blog";

export default {
  title: "How does a credit card work?",
  definition: "A credit card lets you spend the bank’s money and pay it back by a due date. Pay in full and it costs no interest. Pay less and it is one of the most expensive loans there is.",
  analogy: "It is like a friend who lends you money free for a few weeks, then charges you by the day on everything if you return even slightly less.",
  how: "Your purchases are added up once a month in a statement. You then get some days to pay. If any balance is left, interest runs from the date of each purchase, and new purchases usually lose their free period too.",
  types: [
    { name: "Rewards and cashback cards", text: "Give something back as you spend." },
    { name: "Travel cards", text: "Give miles, lounge access or lower currency fees." },
    { name: "Fuel and store cards", text: "Give discounts with one brand." },
    { name: "Secured cards", text: "Backed by a fixed deposit. Useful for a first credit record." },
  ],
  example: "₹50,000 left unpaid at 3.5% a month costs ₹1,750 in the first month. GST of 18% on that adds ₹315, so ₹2,065 in all.",
  sections: [
    {
      title: "The free period, with dates",
      body: [
        "Suppose your statement is made on the 5th and payment is due on the 25th. Something you buy on 6 March appears in the statement of 5 April and is due on 25 April. That is 50 free days. Something bought on 4 March is due on 25 March, only 21 days later.",
        "The free period exists only if you paid the previous bill in full. Otherwise each new purchase costs interest from its first day.",
      ],
    },
    {
      title: "What the minimum due really costs",
      body: [
        "You owe ₹1,00,000 at 3.5% a month and stop using the card. With 18% GST on the interest, the true cost is 4.13% a month.",
        {
          table: [
            ["You pay each month", "Time to clear", "Total interest and GST"],
            ["The minimum, 5% of the balance or ₹500", "More than 21 years", "About ₹3.6 lakh"],
            ["₹5,000 fixed", "About 44 months", "About ₹1.16 lakh"],
            ["₹10,000 fixed", "About 14 months", "About ₹32,000"],
          ],
        },
        "The bank is not doing you a favour by asking for so little.",
      ],
    },
    {
      title: "If you are already stuck",
      body: [
        {
          steps: [
            "Stop using the card today, and take it out of your shopping apps.",
            "Ask your bank for a personal loan or a balance conversion. ₹2 lakh at 14% over three years costs about ₹46,000 in interest. At the card’s rate it would cost about ₹1.88 lakh.",
            "Pay a fixed amount far above the minimum.",
            "Keep one card and close the rest after they are cleared.",
          ],
        },
      ],
    },
    {
      title: "Using a card well",
      body: [
        {
          list: [
            "Turn on automatic payment of the total due, and not the minimum.",
            "Spend no more than you would in cash.",
            "Keep use below 30% of the limit.",
            "Set limits for online and foreign use in the app.",
            "Count reward points honestly. 1% back is worth nothing if you spend 10% more.",
          ],
        },
      ],
    },
  ],
  story: {
    title: "The Supreme Court and the 30% question",
    body: [
      "In 2008 the National Consumer Commission decided that charging more than 30% a year on card dues was an unfair trade practice. Banks appealed. For sixteen years the matter waited, and on 20 December 2024 the Supreme Court sided with the banks. There is no such cap, and card companies may set their own rates within the RBI’s general rules.",
      "At 3.5% a month the yearly cost is 42%, and more with compounding and GST. The court’s message to customers was plain: the terms were in the agreement. No law will protect you from this rate. Only paying in full will.",
    ],
  },
  watch: [
    "The minimum due keeps you out of default, not out of debt.",
    "Cash withdrawals are charged interest from the first day.",
    "Never share an OTP, even with someone who says they are from the bank.",
  ],
  faqs: [
    { question: "Is a “no-cost EMI” really free?", answer: "Often you lose a discount or pay a processing fee and GST. Compare the total with the price for paying at once." },
    { question: "Should I convert a big purchase to an EMI?", answer: "If you cannot pay in full, yes. An EMI at 14% to 16% is far better than 42%. It is better still to wait and save." },
    { question: "What should I do if a charge is not mine?", answer: "Block the card in the app, call the bank, and write to them the same day. Your protection depends on reporting quickly." },
  ],
  calculators: ["credit-card-payoff-calculator", "debt-payoff-calculator"],
} satisfies Note;
