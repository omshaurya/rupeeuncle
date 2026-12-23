import type { Note } from "../../../types/blog";

export default {
  title: "How do you send money abroad from India?",
  definition: "Residents of India can send up to $2,50,000 a year abroad under the RBI’s Liberalised Remittance Scheme, or LRS. It covers studies, travel, treatment, gifts and investments.",
  analogy: "LRS is a yearly water quota. You may use it for the garden, the kitchen or the car, but there is one meter for all of it, and some uses are not allowed at all.",
  how: "You go to a bank or an authorised dealer, give your PAN, state the purpose and sign a declaration. They convert rupees and send the money. On larger sums they also collect tax in advance, called TCS, which you can set off against your income tax.",
  types: [
    { name: "Education and medical", text: "TCS of 2% on the amount above ₹10 lakh a year." },
    { name: "Education paid with a loan", text: "No TCS if the loan is from a recognised lender." },
    { name: "Investments, gifts and others", text: "TCS of 20% above ₹10 lakh a year." },
    { name: "Overseas tour packages", text: "A flat 2% from the first rupee." },
  ],
  example: "You send ₹25 lakh for your child’s fees from savings. The first ₹10 lakh is free of TCS. On ₹15 lakh you pay 2%, or ₹30,000. For an investment abroad it would be 20%, or ₹3 lakh. Both sums come back as a tax credit, but the second ties up a lot of money for months.",
  sections: [
    {
      title: "The three costs of a transfer",
      body: [
        "Look past the fee. On ₹20 lakh:",
        {
          table: [
            ["", "Bank A", "Transfer service B"],
            ["Fee", "₹500", "₹3,000"],
            ["Mid-market rate", "₹90.00", "₹90.00"],
            ["Rate you get", "₹92.25", "₹90.45"],
            ["Dollars received", "$21,675", "$22,079"],
            ["Real cost", "About ₹49,300", "About ₹13,000"],
          ],
        },
        "The bank with the smaller fee was almost four times as expensive. Always ask one question: “If I pay this many rupees, how many dollars arrive?”",
      ],
    },
    {
      title: "What you need",
      body: [
        {
          list: [
            "PAN, and an account with the bank for at least a year in some cases.",
            "Form A2 and the declaration of purpose. Most banks have it online.",
            "For education: the admission letter and the fee invoice.",
            "For gifts: the receiver’s name, address, account number and SWIFT code.",
          ],
        },
      ],
    },
    {
      title: "Investing abroad",
      body: [
        "You can buy foreign shares through a broker that works with LRS, or use Indian mutual funds that invest overseas. The funds need no LRS papers and no foreign account in your tax return, but they have an industry limit and are sometimes closed to new money.",
        "Shares in US companies can bring US estate tax if you die with more than $60,000 of them. Few people know this. If you plan to invest a large amount, ask an adviser first.",
      ],
    },
    {
      title: "Money coming in",
      body: [
        "Money sent home by family abroad is free of tax in your hands if it comes from close relatives. There is no upper limit. India receives more money from its people abroad than any other country, well over $100 billion a year.",
      ],
    },
  ],
  story: {
    title: "The 2026 change for students’ families",
    body: [
      "Until March 2026, a family that sent ₹40 lakh a year for a child’s studies from savings had to pay TCS of 5% on ₹30 lakh. That was ₹1.5 lakh, returned only after the tax return was processed. The Budget of 2026 cut the rate to 2% from 1 April, so the same family now parts with ₹60,000.",
      "The saving is in cash flow, and not in tax, because the credit came back in both cases. A bigger cost often goes unnoticed. If the bank’s exchange rate is 2.5% worse than the market, ₹40 lakh loses ₹1 lakh, and nobody ever gives that back.",
    ],
    source: { name: "Outlook Business", url: "https://www.outlookbusiness.com/budget/fm-sitharaman-lowers-tcs-to-2-for-overseas-tours-education-and-medical-remittances" },
  },
  watch: [
    "TCS is not an extra tax. Claim it in your return, or ask your employer to consider it when deducting TDS.",
    "LRS money may not be used for lottery tickets, betting, or margin trading.",
    "A resident must show foreign accounts and shares in the income tax return, even without any income from them. Penalties are heavy.",
  ],
  faqs: [
    { question: "Does each family member have a separate limit?", answer: "Yes. Each resident, including a minor, has $2,50,000 a year. A family of four can send $10 lakh." },
    { question: "Do credit card payments abroad count under LRS?", answer: "Payments with an international credit card while you are travelling abroad are at present outside the LRS limit and TCS. Forex cards and debit cards count." },
    { question: "Can I send more than the limit?", answer: "Only with permission from the RBI, for example for medical treatment or fees that are higher according to an official estimate." },
  ],
  calculators: ["education-loan-calculator", "child-education-calculator", "future-value-calculator"],
} satisfies Note;
