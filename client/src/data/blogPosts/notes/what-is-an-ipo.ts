import type { Note } from "../../../types/blog";

export default {
  title: "What is an IPO?",
  definition: "An initial public offering, or IPO, is the first time a company sells its shares to the public and lists them on a stock exchange.",
  analogy: "A family restaurant has always had four owners. An IPO is the day it lets anyone in town buy a small part of it.",
  how: "The company files a document with SEBI that explains its business, risks and plans for the money. Investors apply within a price band, and the money is only blocked in their bank account until shares are allotted. If too many people apply, small investors are chosen by lottery.",
  types: [
    { name: "Fresh issue", text: "New shares are created and the money goes to the company." },
    { name: "Offer for sale", text: "Existing owners sell their shares and keep the money." },
    { name: "Book-built issue", text: "Bids within a price band decide the final price." },
    { name: "Fixed-price issue", text: "The price is set in advance." },
  ],
  example: "An IPO has a price band of ₹190 to ₹200 and a lot of 75 shares. One lot at the top price costs ₹15,000. If the share lists at ₹180, that lot is worth ₹13,500, a loss of ₹1,500.",
  sections: [
    {
      title: "Why companies go public",
      body: [
        "Some need money to build factories, repay loans or expand. Others want to give early investors and employees a way to sell. A listing also brings public attention and makes it easier to raise money again later.",
        "It has a price. A listed company must publish results every quarter, disclose major events and answer to thousands of owners. Some good businesses choose to stay private for exactly this reason.",
      ],
    },
    {
      title: "The journey of an IPO",
      body: [
        {
          steps: [
            "The company hires merchant bankers, who study it and prepare the offer document, called a draft red herring prospectus.",
            "SEBI reviews the document and asks questions. It does not approve the price or say that the shares are a good buy.",
            "The company sets a price band and opens the issue, usually for three working days.",
            "You apply through your bank or UPI. The money is blocked in your account and leaves it only if you get shares.",
            "Shares are allotted. If the small investors’ part is heavily oversubscribed, a lottery decides who gets one lot.",
            "The shares list on the exchange, normally three working days after the issue closes.",
          ],
        },
      ],
    },
    {
      title: "How to read the offer document in 20 minutes",
      body: [
        {
          list: [
            "Objects of the issue: how much is a fresh issue, and what will the money be used for? “General corporate purposes” tells you little.",
            "Financials: have sales, profit and cash from operations grown for at least three years, or only in the last one?",
            "Risk factors: read the first ten. The most serious ones come first.",
            "Comparison with rivals: the company lists its own P/E beside those of listed rivals.",
            "Promoters and selling shareholders: who is selling, and how much will they still own?",
            "Legal cases against the company and its promoters.",
          ],
        },
      ],
    },
  ],
  story: {
    title: "Paytm: a record IPO that fell 27% on day one",
    body: [
      "In November 2021 Paytm’s parent sold shares at ₹2,150 each in what was then India’s largest IPO, worth about ₹18,300 crore. The brand was known in every market in the country. On the first day of trading the shares closed about 27% lower.",
      "The company was making losses, and more than half of the issue was existing owners selling. Many analysts had asked how it would earn a profit large enough to support the price. A product you use every day can still be a poor investment at the wrong price.",
    ],
    source: { name: "Business Standard", url: "https://www.business-standard.com/amp/article/companies/paytm-wipes-out-rs-38-000-crore-in-investor-wealth-on-market-debut-121111801087_1.html" },
  },
  watch: [
    "Many IPOs fall below their issue price.",
    "Grey market prices are unofficial and unregulated.",
    "Check whether the money goes to the business or to owners who are leaving.",
  ],
  faqs: [
    { question: "What is the grey market premium?", answer: "It is a price that unofficial dealers quote for shares before they list. It is not regulated, it can be pushed up on purpose, and it often turns out wrong. Do not decide with it." },
    { question: "Does applying for more lots improve my chances?", answer: "In a heavily oversubscribed issue, no. For small investors the lottery gives each valid application one lot at most. Several applications with the same PAN are rejected." },
    { question: "Should I sell on listing day?", answer: "Decide before you apply. If you bought for a quick gain, take it or cut the loss. If you studied the business and like it at this price, the first day’s price does not matter much." },
  ],
  calculators: ["cagr-calculator", "stock-average-calculator"],
} satisfies Note;
