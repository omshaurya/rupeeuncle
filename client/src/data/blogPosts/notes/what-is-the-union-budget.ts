import type { Note } from "../../../types/blog";

export default {
  title: "What is the Union Budget?",
  definition: "The Union Budget is the central government’s yearly plan for what it will collect and spend. It also contains most changes to taxes, and is presented to Parliament on 1 February.",
  analogy: "It is a household budget for the whole country, with one difference. A family that overspends must borrow from a bank. A government borrows from its own citizens, through their banks, funds and deposits.",
  how: "Ministries send their requests, the finance ministry estimates tax income, and the finance minister presents the plan. Parliament debates it and passes the Finance Bill. Most changes start on 1 April. If the government spends more than it collects, it borrows the difference.",
  types: [
    { name: "Revenue receipts", text: "Taxes, dividends from public companies and fees." },
    { name: "Capital receipts", text: "Borrowing and money from selling stakes." },
    { name: "Revenue expenditure", text: "Salaries, pensions, subsidies and interest. It leaves no asset behind." },
    { name: "Capital expenditure", text: "Roads, railways and equipment that last for years." },
  ],
  example: "A government collects ₹36 and spends ₹53. The fiscal deficit is ₹17, which it must borrow. If ₹14 of the spending is interest on old loans, then the primary deficit is only ₹3. That is the part caused by this year’s choices.",
  sections: [
    {
      title: "The deficits explained",
      body: [
        {
          list: [
            "Fiscal deficit: total spending minus everything collected except borrowing. This is the number markets watch.",
            "Revenue deficit: everyday spending minus everyday income. If this is above zero, the government is borrowing to pay for running costs.",
            "Primary deficit: the fiscal deficit without interest payments.",
          ],
        },
        "They are given as a share of GDP, so that a large and a small economy can be compared. Borrowing to build a railway that will earn for 50 years is different from borrowing to pay this month’s wages.",
      ],
    },
    {
      title: "Why a large deficit is a problem",
      body: [
        "The government competes with companies and home buyers for the same savings. If it borrows too much, interest rates rise for everyone. The interest on the debt then takes money that could have gone to schools and hospitals.",
        "Too little spending can also hurt. In a slump, when families and companies stop buying, government spending may be all that keeps people at work.",
      ],
    },
    {
      title: "How to read a Budget in ten minutes",
      body: [
        {
          steps: [
            "Look at the fiscal deficit target. Is it lower or higher than last year?",
            "Look at capital spending. Is it growing?",
            "Read the changes to income tax, TDS and capital gains, because they touch you directly.",
            "Check customs duties if you plan to buy a phone, gold or a car.",
            "Ignore the television debate and read the official “Budget at a Glance”. It is short.",
          ],
        },
      ],
    },
  ],
  story: {
    title: "The 2026–27 Budget in numbers",
    body: [
      "The government planned to spend ₹53.47 lakh crore in 2026–27 and to collect ₹36.52 lakh crore without borrowing. The gap is about ₹16.96 lakh crore, or 4.3% of GDP. The year before it was 4.4%.",
      "Interest on past loans takes 26% of all spending and 40% of revenue. In other words, four of every ten rupees that come in are already promised to lenders. Capital spending was set at ₹12.2 lakh crore, up from ₹11.2 lakh crore.",
      "Compare it with a family that earns ₹36,520 a month, spends ₹53,470, and pays about ₹13,900 of that as interest. A family could not go on like this. A government can for as long as the economy grows faster than its debt.",
    ],
    source: { name: "PRS Legislative Research", url: "https://prsindia.org/budgets/parliament/union-budget-2026-27-analysis" },
  },
  watch: [
    "Budget day news moves share prices, and the moves often reverse within a week.",
    "A tax change that is announced is not law until the Finance Act is passed.",
    "“Allocated” is not the same as “spent”. Compare with last year’s actual figures.",
  ],
  faqs: [
    { question: "What is an interim Budget?", answer: "A short one, presented in an election year, that covers spending until the new government brings a full Budget." },
    { question: "Do states have budgets too?", answer: "Yes. States spend more in total than the centre, on police, schools, hospitals and farming. They get a share of central taxes." },
    { question: "Who lends to the government?", answer: "Mostly banks, insurance companies, provident funds and the RBI, by buying bonds. Your EPF and LIC premium are partly loans to the government." },
  ],
  calculators: ["income-tax-calculator-new-regime", "old-vs-new-tax-regime-calculator"],
} satisfies Note;
