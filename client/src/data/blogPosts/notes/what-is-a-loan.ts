import type { Note } from "../../../types/blog";

export default {
  title: "What is a loan?",
  definition: "A loan is money you borrow now and pay back later with interest, usually in equal monthly instalments called EMIs.",
  analogy: "Interest is rent for money. The more you borrow and the longer you keep it, the more rent you pay.",
  how: "Each EMI covers that month’s interest first, and the rest reduces the loan. Early on most of the EMI is interest. As the balance falls, more of each payment goes to the loan itself.",
  types: [
    { name: "Secured loan", text: "Backed by something the lender can take, such as a home, car or gold. Cheaper." },
    { name: "Unsecured loan", text: "Backed only by your promise, such as a personal loan. Costs more." },
    { name: "Fixed rate", text: "The rate stays the same, so you know every EMI." },
    { name: "Floating rate", text: "The rate moves with a benchmark such as the RBI repo rate." },
  ],
  example: "₹5,00,000 at 12% for three years has an EMI of ₹16,607. You pay ₹97,858 in interest. Over five years the EMI falls to ₹11,122, but the interest rises to ₹1,67,333.",
  sections: [
    {
      title: "Inside an EMI",
      body: [
        {
          table: [
            ["₹5 lakh, 12%, 3 years", "EMI", "Interest", "Loan repaid", "Balance"],
            ["Month 1", "₹16,607", "₹5,000", "₹11,607", "₹4,88,393"],
            ["Month 2", "₹16,607", "₹4,884", "₹11,723", "₹4,76,670"],
            ["Month 36", "₹16,607", "₹164", "₹16,443", "Nil"],
          ],
        },
        "Interest is charged on what you still owe. As that falls, a bigger part of the same EMI repays the loan. This is also why an extra payment in the first year saves much more than one in the last year.",
      ],
    },
    {
      title: "Flat rate and reducing rate",
      body: [
        "A dealer offers “only 7% flat” on ₹1 lakh for three years. Interest is 7% of the full ₹1 lakh for each year, or ₹21,000, although you repay a part each month. The EMI is ₹3,361. A true rate that gives this EMI is about 12.8%.",
        "As a rough rule, a flat rate is really a little less than double. Always ask for the reducing rate or the APR.",
      ],
    },
    {
      title: "The real cost: APR",
      body: [
        "The annual percentage rate includes the processing fee, insurance forced on you and other charges. A ₹2 lakh loan at 13% for two years with ₹6,000 in fees gives you only ₹1.94 lakh in your hand. Its APR is about 16.1%. Lenders regulated by the RBI must show the APR in a key facts statement before you sign.",
      ],
    },
    {
      title: "Good debt, bad debt",
      body: [
        "A loan is easier to defend if it buys something that lasts longer than the loan or raises your income, such as education, a home or a machine. It is hard to defend for a holiday, a phone or a wedding, because you go on paying long after the pleasure is over.",
        "Keep all EMIs together below about 40% of your take-home pay, and the total below 30% if your job is not secure.",
      ],
    },
  ],
  story: {
    title: "The instant loan app trap",
    body: [
      "Around 2020, hundreds of apps offered loans of a few thousand rupees in minutes. A typical one approved ₹5,000, paid out ₹3,500 after “fees”, and asked for ₹5,000 back in seven days. That is a cost of about 43% in one week.",
      "When people could not pay, agents called everyone in their phone’s contact list and sent altered photos. Police cases followed in several states, and some borrowers took their own lives. In 2022 the RBI set rules for digital lending: money must move directly between the lender and your bank account, all costs must be shown as an APR, and an app may not read your contacts.",
      "Illegal apps still appear under new names. A real lender tells you which RBI-registered bank or NBFC the money comes from. If you are being threatened, call 1930 and go to the police.",
    ],
  },
  watch: [
    "Compare the APR, which includes fees, and not only the interest rate.",
    "A smaller EMI often means a bigger total cost.",
    "Use lending apps only if they name an RBI-regulated lender.",
  ],
  faqs: [
    { question: "Is a longer loan better?", answer: "The EMI is lower and the total cost is higher. Choose the shortest term whose EMI you can pay comfortably even in a bad month." },
    { question: "What if I cannot pay an EMI?", answer: "Call the lender before the due date. They may be able to change the term. One missed EMI brings a fee and hurts your credit score, and after 90 days the loan is classed as bad." },
    { question: "Can I repay early?", answer: "Yes. On floating-rate loans to individuals that are not for business, lenders may not charge for it. Fixed-rate loans may carry a fee of 2% to 5%." },
  ],
  calculators: ["emi-calculator", "loan-eligibility-calculator", "flat-vs-reducing-rate-calculator"],
} satisfies Note;
