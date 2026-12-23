import type { Note } from "../../../types/blog";

export default {
  title: "What is money, and where does it come from?",
  definition: "Money is anything people accept as payment, use to compare prices and can save for later. Most money today is not notes and coins. It is numbers in bank accounts.",
  analogy: "Money is like the points on a scoreboard. The points have no value by themselves. They work because every player agrees on what they mean and trusts the person keeping score.",
  how: "The RBI issues banknotes, and the government issues coins and the one-rupee note. Banks create most of the rest: when a bank gives a loan, it adds a deposit to the borrower’s account, and that deposit can be spent like any other money.",
  types: [
    { name: "Commodity money", text: "Something useful in itself, such as gold, silver or salt." },
    { name: "Fiat money", text: "Has value because the law and the public accept it, such as the rupee note." },
    { name: "Bank money", text: "Deposits you can spend by card, UPI or cheque." },
    { name: "Digital rupee", text: "An electronic form of cash issued by the RBI itself." },
  ],
  example: "Ravi deposits ₹10,000 in a bank. The bank keeps ₹1,000 and lends ₹9,000 to Meena, who pays a carpenter. The carpenter deposits the ₹9,000. Now Ravi’s account shows ₹10,000 and the carpenter’s shows ₹9,000. There is ₹19,000 of money, although only ₹10,000 in notes was ever handed over.",
  sections: [
    {
      title: "The three jobs of money",
      body: [
        {
          list: [
            "A way to pay. Without it, a teacher who wants rice must find a farmer who wants lessons. This problem is called the double coincidence of wants.",
            "A way to measure. One unit lets you compare a haircut with a bus ticket.",
            "A way to save. You can work today and spend next year. Inflation makes money do this job badly over long periods.",
          ],
        },
      ],
    },
    {
      title: "From gold to trust",
      body: [
        "Early money was valuable in itself. Later, paper notes were a promise to hand over gold. Countries gave that up during the last century. The line on an Indian note, “I promise to pay the bearer the sum of…”, now means that the note is a claim on the RBI, which backs it with assets such as government bonds, foreign currency and gold.",
        "So the value of a modern currency rests on two things: people must accept it for taxes and debts, and the central bank must not create too much of it.",
      ],
    },
    {
      title: "What happens when too much is created",
      body: [
        "If the amount of money doubles and the amount of goods stays the same, prices rise until the extra money is used up. That is why the RBI raises interest rates when inflation is high. Higher rates mean fewer loans, and fewer loans mean that less new money is created.",
      ],
    },
  ],
  story: {
    title: "November 2016: 86% of cash stops being money",
    body: [
      "On the evening of 8 November 2016 the government announced that ₹500 and ₹1,000 notes would no longer be legal tender. They made up about 86% of the value of cash in India. The paper had not changed. What disappeared was the agreement that shops had to accept it.",
      "People could deposit the old notes in banks, but new notes were scarce for weeks. Small shops that had only ever used cash put up QR codes. It was a hard lesson in what money is: a shared rule, and not an object.",
    ],
  },
  watch: [
    "Notes kept at home for years lose buying power to inflation.",
    "A torn or soiled note can be exchanged at any bank. You do not need an agent who charges for it.",
    "Something that only a few sellers accept, such as reward points, is not money.",
  ],
  faqs: [
    { question: "Why can’t the government simply print money to end poverty?", answer: "Printing notes does not create more food, houses or doctors. It gives people more money to bid for the same things, so prices rise, and the poor are hurt first." },
    { question: "Is UPI a kind of money?", answer: "No. UPI is a way to move money between bank accounts. The money is the bank deposit." },
    { question: "Is Bitcoin money?", answer: "It can be used to pay in some places, but its price moves too much to measure or store value reliably, and it is not legal tender in India." },
  ],
  calculators: ["inflation-calculator", "savings-interest-calculator"],
} satisfies Note;
