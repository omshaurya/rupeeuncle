import type { Note } from "../../../types/blog";

export default {
  title: "15 tax-saving tips for 2026–27",
  definition: "Saving tax legally means choosing the right regime, using the deductions you really qualify for, and timing sales with care. These tips are for the tax year 2026–27.",
  analogy: "Tax rules are like a railway timetable. It is not cheating to take the faster train. You only need to know that it exists, and to be on the platform before it leaves.",
  how: "First compare the two regimes with your real numbers. Then use what still works in the new regime. Only if the old one wins should you plan deductions such as 80C, and you should do it in April instead of March.",
  typesTitle: "The tips in brief",
  types: [
    { name: "Regime choice", text: "The largest single decision for most salaried people." },
    { name: "Salary structure", text: "Employer NPS and other benefits work in both regimes." },
    { name: "Investments", text: "Hold for longer, and use yearly limits." },
    { name: "Family and paperwork", text: "Spread income legally and file on time." },
  ],
  example: "Your salary is ₹15,75,000 in the new regime. After the ₹75,000 standard deduction, ₹15 lakh is taxed at ₹1,05,000, plus 4% cess, or ₹1,09,200. If your employer moves ₹70,000 of your pay into your NPS, the tax falls by ₹10,500 + cess = ₹10,920.",
  sections: [
    {
      title: "Start with the regime (1 to 4)",
      body: [
        {
          steps: [
            "Compare both regimes each year. The new one is automatic, and wins for most people without large deductions.",
            "In the new regime, salary up to ₹12.75 lakh has no tax. Just above it, marginal relief limits your tax to the amount by which you crossed the line.",
            "The old regime can win if you claim a high HRA, a full 80C, home loan interest and health premiums together. Our calculator shows how much you would need.",
            "Salaried people can switch every year when they file. People with business income can go back to the new regime only once.",
          ],
        },
      ],
    },
    {
      title: "What works in the new regime too (5 to 7)",
      body: [
        {
          steps: [
            "Ask your employer to pay up to 14% of your basic salary into NPS. It is deductible in the new regime. In the old one the limit is 10% for private-sector employees.",
            "EPF from your employer, gratuity and leave encashment at retirement keep their exemptions within limits.",
            "Interest on a home loan for a property you rent out can be set against its rent.",
          ],
        },
      ],
    },
    {
      title: "Old regime deductions (8 to 10)",
      body: [
        {
          steps: [
            "80C, up to ₹1.5 lakh: EPF, PPF, ELSS, principal of a home loan, children’s tuition fees and life insurance. Many people have used it up through EPF and school fees alone.",
            "80D: health premiums up to ₹25,000 for your family and ₹50,000 for parents aged 60 or more.",
            "HRA, home loan interest up to ₹2 lakh for your own home, education loan interest, and ₹50,000 more in NPS.",
          ],
        },
        "The section numbers changed when the Income-tax Act, 2025 replaced the old law on 1 April 2026. Most people still use the old names.",
      ],
    },
    {
      title: "When you sell investments (11 to 13)",
      body: [
        {
          steps: [
            "Use the yearly ₹1.25 lakh of tax-free long-term gains on listed shares and equity funds. You can sell units with that much gain and buy them again, which raises your cost for the future.",
            "Wait for the 12-month mark if you are close. The rate on listed shares drops from 20% to 12.5%.",
            "Sell losing investments you no longer want before 31 March, and set the loss against gains. Losses can be carried forward for eight years if you file on time.",
          ],
        },
      ],
    },
    {
      title: "Family and filing (14 and 15)",
      body: [
        {
          steps: [
            "A gift to a parent or an adult child is free of tax, and income from it is then theirs. Income from a gift to your spouse is still counted as yours.",
            "File by the due date and check your AIS first. A late return costs up to ₹5,000, and you lose the right to carry forward losses and to choose the old regime.",
          ],
        },
      ],
    },
  ],
  story: {
    title: "Is ₹12.75 lakh a cliff?",
    body: [
      "When the tax-free limit was raised, many people worried that a raise from ₹12.75 lakh to ₹12.85 lakh would cost them over ₹60,000 in tax. It would, if the slabs were applied blindly. Taxable income of ₹12.10 lakh gives ₹61,500 of tax.",
      "Marginal relief prevents this. You earned ₹10,000 above the limit, so your tax cannot be more than ₹10,000, plus cess. It works until taxable income is about ₹12.71 lakh, where the normal slabs take over. So you should never refuse a raise, although the first ₹70,000 or so above the limit brings you almost nothing.",
    ],
  },
  watch: [
    "Do not spend ₹100 to save ₹30.",
    "Fake rent receipts and donation slips are easily found now, because the department compares records.",
    "Rules change with every Budget. Check the date on any article, and on this one.",
  ],
  faqs: [
    { question: "Is the last week of March too late?", answer: "For 80C payments, 31 March is the last day. Payments must reach the scheme by then. But hurried choices are how people end up with 20-year policies they do not want." },
    { question: "Can both of us claim deductions on a joint home loan?", answer: "In the old regime, yes, if both own the home and both pay. Each can claim up to the limit for their share." },
    { question: "Is tax avoidance legal?", answer: "Using rules as they were meant is legal. Hiding income or inventing expenses is evasion, which can bring penalties of 50% to 200% of the tax and prosecution." },
  ],
  calculators: ["old-vs-new-tax-regime-calculator", "income-tax-calculator-new-regime", "hra-exemption-calculator"],
} satisfies Note;
