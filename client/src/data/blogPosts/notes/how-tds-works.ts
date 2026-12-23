import type { Note } from "../../../types/blog";

export default {
  title: "What is TDS and how do you get it back?",
  definition: "Tax deducted at source, or TDS, is tax that someone takes off before paying you and sends to the government in your name. It is an advance on your yearly tax, and not an extra tax.",
  analogy: "It is like a cinema that collects the money at the door instead of after the film. If you paid too much at the door, you get change at the end, but you have to go to the counter and ask.",
  how: "Your employer, bank or client deducts a set percentage and reports it with your PAN. It appears in your AIS and Form 26AS. When you file your return, you compare the TDS with your real tax. You pay the difference, or the department refunds it.",
  types: [
    { name: "On salary", text: "Worked out on your yearly tax and spread over the months." },
    { name: "On interest", text: "10% above ₹50,000 a year from a bank, or ₹1 lakh for people of 60 and above." },
    { name: "On rent and property", text: "2% on monthly rent above ₹50,000, and 1% on property from ₹50 lakh." },
    { name: "On professional fees", text: "10% above ₹50,000 a year from one client." },
  ],
  example: "A freelancer bills ₹6,00,000 to one client. The client deducts 10%, or ₹60,000, and pays ₹5,40,000. The freelancer’s taxable income is below ₹12 lakh, so the tax in the new regime is nil. After filing, all of the ₹60,000 comes back.",
  sections: [
    {
      title: "Common rates in one place",
      body: [
        {
          table: [
            ["Payment", "Threshold", "TDS"],
            ["Bank interest", "₹50,000 a year, ₹1 lakh from age 60", "10%"],
            ["Dividend", "₹10,000 a year", "10%"],
            ["Rent paid by individuals", "₹50,000 a month", "2%"],
            ["Property purchase", "₹50 lakh", "1%"],
            ["Professional fees", "₹50,000 a year", "10%"],
            ["Lottery and game shows", "₹10,000", "30%"],
            ["Crypto sales", "₹10,000 or ₹50,000 a year", "1%"],
          ],
        },
      ],
    },
    {
      title: "How salary TDS is worked out",
      body: [
        "Your employer estimates your income for the year, takes off what you have declared, works out the tax and divides it by the months left. If you hand in proofs late, the last months of the year carry a much higher TDS. The money is not lost, but you will wait for the refund until summer or autumn.",
        "If you change jobs in the middle of the year, give the new employer your income from the old one. Otherwise both give you the tax-free part, and you will owe a large sum in July.",
      ],
    },
    {
      title: "How to avoid TDS when you owe nothing",
      body: [
        "If your total tax for the year is zero, give the bank Form 121 at the start of the tax year. It has replaced Forms 15G and 15H since April 2026. A false declaration is an offence, so use it only if it is true. If you owe a little, you can apply to the tax department for a certificate with a lower rate.",
      ],
    },
    {
      title: "When you must deduct it yourself",
      body: [
        {
          list: [
            "Buying a home for ₹50 lakh or more: deduct 1% and pay it online with the challan-cum-statement for property.",
            "Paying more than ₹50,000 a month in rent: deduct 2% once a year or when you leave.",
            "Paying a contractor or professional more than ₹50 lakh a year as a private person: deduct 2%.",
          ],
        },
        "None of these needs a TAN. Many people learn of them only through a notice with interest and a late fee.",
      ],
    },
    {
      title: "If the TDS does not show up",
      body: [
        {
          steps: [
            "Check the AIS and Form 26AS on the income tax portal in June.",
            "If something is missing, ask the person who deducted it to correct their TDS statement. A wrong PAN is the usual cause.",
            "Keep payslips and certificates as proof.",
            "Do not file before it is corrected, unless the last date is near.",
          ],
        },
      ],
    },
  ],
  story: {
    title: "The ₹18,000 that waited three years (an illustration)",
    body: [
      "Lakshmi, 67, had deposits of ₹25 lakh at 7.2%, which earned ₹1,80,000 a year. She had no other income, so her tax was nil. The bank deducted 10%, because the interest was above the limit and nobody had told her about the form.",
      "₹18,000 a year went to the government. She thought that this was the tax, and did not file a return. After two years a grandchild looked at the AIS. The return for the latest year brought back ₹18,000. For the first year the time had run out, and she had to ask for permission to file late.",
      "One form in April would have avoided all of it. If your parents live on interest, check this for them.",
    ],
  },
  watch: [
    "Without a PAN, or with one that is not linked to Aadhaar, the rate can jump to 20%.",
    "No TDS does not mean no tax. Interest below the limit is still taxable.",
    "A refund message with a link is a fraud. Refunds go to your verified bank account by themselves.",
  ],
  faqs: [
    { question: "How long does a refund take?", answer: "Often two to five weeks after you verify the return. If it is late, you receive interest of 0.5% a month." },
    { question: "What is the difference between TDS and TCS?", answer: "TDS is taken by the one who pays you. TCS is collected by the one you pay, for example when you buy a car above ₹10 lakh or a foreign tour. Both count towards your tax." },
    { question: "What is AIS?", answer: "The Annual Information Statement lists what banks, brokers and others have reported about you. Compare it with your own records before you file." },
  ],
  calculators: ["tds-calculator", "income-tax-calculator-new-regime", "advance-tax-calculator"],
} satisfies Note;
