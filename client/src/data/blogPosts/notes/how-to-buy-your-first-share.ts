import type { Note } from "../../../types/blog";

export default {
  title: "How do you buy your first share?",
  definition: "To buy a share in India you need a bank account, a demat account that holds your shares, and a trading account with a broker. After that, an order takes seconds. Choosing what to buy takes longer.",
  analogy: "The bank account is your wallet, the trading account is the shop counter, and the demat account is the cupboard at home where your purchases are kept.",
  how: "You open the demat and trading accounts together with a SEBI-registered broker, using your PAN, Aadhaar and bank details. You add money, search for a company, and place an order. The shares reach your demat account the next working day.",
  types: [
    { name: "Full-service broker", text: "Offers research, advice and branches. Charges more." },
    { name: "Discount broker", text: "An app and little else. Charges a small flat fee or none for delivery trades." },
    { name: "Market order", text: "Buys at once at the best price available." },
    { name: "Limit order", text: "Buys only at your price or better." },
  ],
  example: "You buy 20 shares at ₹480, which is ₹9,600. Securities transaction tax is 0.1%, or about ₹10. Stamp duty, exchange charges and GST add a few rupees. When you sell, STT applies again and the depository charges a small fixed fee, so tiny trades cost more in proportion.",
  sections: [
    {
      title: "Before you open an account",
      body: [
        {
          list: [
            "Keep three to six months of expenses in a bank or liquid fund.",
            "Clear credit card balances and other costly loans. No share reliably earns the 40% a year that a card charges.",
            "Have health insurance, and term cover if anyone depends on you.",
            "Decide how much you can invest each month without stress.",
          ],
        },
        "This order matters. Most people who sell at a bad time do so because they need the money, and not because they changed their mind.",
      ],
    },
    {
      title: "Opening the account",
      body: [
        {
          steps: [
            "Check that the broker is on SEBI’s list of registered brokers.",
            "Complete the online KYC with PAN, Aadhaar, a photo and a signature.",
            "Add a nominee. It saves your family months of paperwork.",
            "Compare the yearly demat charge, brokerage and charges for selling.",
            "Turn on two-factor login and email alerts from the depository.",
          ],
        },
      ],
    },
    {
      title: "Choosing the company",
      body: [
        "Write one page before you buy. What does the company sell, and who are its customers? Has profit grown over five years? How much does it owe? What are you paying for each rupee of profit? What would make you sell?",
        "If you cannot fill the page, buy an index fund while you learn. It is not a lesser choice. Many experienced investors do the same.",
      ],
    },
    {
      title: "Your first year",
      body: [
        "Start with a small amount in three or four companies you understand, or with an index fund. Note why you bought each one. Read their results every quarter. After a year, compare what you earned with the Nifty 50 index. If the index did better with no effort, that tells you something useful.",
      ],
    },
  ],
  story: {
    title: "Karvy: why you should check your own demat account",
    body: [
      "In November 2019 SEBI barred Karvy Stock Broking, then one of India’s larger brokers, from taking new clients. It had used power of attorney to move shares worth over ₹2,000 crore out of clients’ accounts and pledge them for its own loans.",
      "Most clients got their shares back. SEBI then changed the rules, so that you now approve a sale or pledge yourself with an OTP or a similar step. The habit to take from this is simple. Read the monthly statement from CDSL or NSDL, which comes from the depository and not from your broker.",
    ],
  },
  watch: [
    "Never share your password, PIN or OTP with anyone who offers to trade for you.",
    "Do not give a broker a general power of attorney. Approve each sale yourself.",
    "Your first purchase should be money you will not need for at least five years.",
  ],
  faqs: [
    { question: "Can I have more than one demat account?", answer: "Yes, with different brokers. Each may have its own yearly charge, and all are linked to your PAN." },
    { question: "Do I need a demat account for mutual funds?", answer: "No. You can buy funds directly from the fund house or through an app. ETFs do need one." },
    { question: "Can I buy shares for my child?", answer: "Yes. A parent or guardian can open a minor’s demat account and run it until the child turns 18. Income from it is usually added to a parent’s income for tax." },
  ],
  calculators: ["brokerage-calculator", "stock-average-calculator"],
} satisfies Note;
