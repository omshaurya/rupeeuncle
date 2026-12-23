import type { Note } from "../../../types/blog";

export default {
  title: "What is a bond?",
  definition: "A bond is a loan you give to a government or a company. It pays you interest and returns your money on a fixed date.",
  analogy: "With a share you become a partner in the shop. With a bond you lend the shopkeeper money, and you are owed the same amount however well the shop does.",
  how: "A bond has a face value, an interest rate called the coupon, and a maturity date. It can be sold before then. When interest rates in the market rise, older bonds with lower rates fall in price, and the other way round.",
  types: [
    { name: "Government securities", text: "Issued by the central or state governments. You can buy them on RBI Retail Direct." },
    { name: "Treasury bills", text: "Government borrowing for less than a year." },
    { name: "Corporate bonds", text: "Pay more, because a company may fail to repay." },
    { name: "Zero-coupon bonds", text: "Pay no interest. You buy them for less than you get back." },
  ],
  example: "You buy a bond with a face value of ₹1,000 and a 7% coupon, so it pays ₹70 a year. If you pay only ₹950 for it, those ₹70 are a current yield of about 7.37%.",
  sections: [
    {
      title: "Who issues bonds and why",
      body: [
        "A company that needs ₹1,000 crore could ask a bank. It can also divide the loan into ten lakh pieces of ₹10,000 and sell them to thousands of investors. Each piece is a bond. Governments do the same to pay for roads and salaries.",
        "The issuer gets money at a rate it knows. You get regular interest and a date for repayment. Unlike an owner, you have no vote and no share in the profit.",
      ],
    },
    {
      title: "Reading a credit rating",
      body: [
        {
          table: [
            ["Rating", "What it suggests"],
            ["Sovereign", "The government of India. No rating needed"],
            ["AAA", "Highest safety"],
            ["AA", "High safety"],
            ["A", "Adequate safety"],
            ["BBB", "Moderate. The lowest “investment grade”"],
            ["BB and below", "Real risk of not being paid"],
            ["D", "Has already failed to pay"],
          ],
        },
        "Agencies are paid by the companies they rate, and they can be late. Treat a rating as the start of your research. Be extra careful with a bond that pays 3 or 4 points more than others of the same rating, because the market has noticed something.",
      ],
    },
    {
      title: "Who gets paid first?",
      body: [
        {
          steps: [
            "Secured bonds, backed by certain assets.",
            "Unsecured senior bonds.",
            "Subordinated bonds, such as a bank’s Tier 2 bonds.",
            "AT1 or perpetual bonds, which a bank may stop paying and which can be written off.",
            "Shareholders.",
          ],
        },
        "The lower the place in this line, the higher the interest, and the greater the chance of getting nothing.",
      ],
    },
    {
      title: "How to buy",
      body: [
        {
          list: [
            "RBI Retail Direct: government bonds and treasury bills, without a fee.",
            "The stock exchange, through your broker. Check how often the bond is traded.",
            "SEBI-registered online bond platforms. Look at the yield after their margin.",
            "Debt mutual funds and bond ETFs, which spread the risk for you.",
          ],
        },
      ],
    },
  ],
  story: {
    title: "Yes Bank’s AT1 bonds: ₹8,415 crore wiped out, then restored",
    body: [
      "Yes Bank sold high-interest AT1 bonds, and some of its staff offered them to retired customers as something like a better fixed deposit. When the bank was rescued in March 2020, bonds worth ₹8,415 crore were written down to zero. Strangely, shareholders, who normally lose first, kept their shares.",
      "The bondholders went to court. The Bombay High Court ruled for them in 2023, and on 15 October 2026 the Supreme Court agreed that the official in charge had no power to write the bonds off. It took more than six years.",
      "Winning did not make the product suitable. If you are told that a bond is “like an FD but pays more”, ask which place it has in the line.",
    ],
    source: { name: "Moneylife", url: "https://www.moneylife.in/article/yes-bank-at1-bondholders-win-in-supreme-court-as-8415-crore-writeoff-is-struck-down/81958.html" },
  },
  watch: [
    "A very high coupon is a warning sign, not a gift.",
    "Look at the credit rating. AAA is the strongest.",
    "Some bonds are hard to sell before they mature.",
  ],
  faqs: [
    { question: "Is a bond safer than a share?", answer: "Usually, because interest must be paid before dividends, and bondholders are repaid before owners. A weak company’s bond can still be riskier than a strong company’s share." },
    { question: "How are bonds taxed?", answer: "Interest is added to your income. If you sell a listed bond after more than 12 months, the gain is generally taxed at 12.5%. Check the rules for your type of bond." },
    { question: "What is a green bond?", answer: "A bond whose money must go to projects such as solar power or clean transport. Otherwise it works like any other bond." },
  ],
  calculators: ["present-value-calculator", "fd-calculator"],
} satisfies Note;
