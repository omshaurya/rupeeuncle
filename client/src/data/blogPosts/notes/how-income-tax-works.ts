import type { Note } from "../../../types/blog";

export default {
  title: "How does income tax work in India?",
  definition: "Income tax is a yearly tax on what you earn. It rises in steps called slabs, so only the money inside each step is taxed at that step’s rate.",
  analogy: "Think of buckets on a staircase. Your income fills the first bucket, which is tax-free, and then spills into the next. A higher bucket never changes the tax on the ones below.",
  how: "Add up your income, subtract the deductions allowed, and apply the slab rates and a 4% cess. Employers deduct tax each month, which is called TDS. You settle the difference when you file a return.",
  types: [
    { name: "New regime", text: "The default. Lower rates and few deductions." },
    { name: "Old regime", text: "Higher rates, with deductions such as 80C, 80D and HRA." },
    { name: "Direct tax", text: "Paid by you on income." },
    { name: "Indirect tax", text: "Included in the price of what you buy, such as GST." },
  ],
  example: "In the new regime, a salary of ₹15 lakh less the ₹75,000 standard deduction leaves ₹14.25 lakh. The tax is ₹20,000 + ₹40,000 + ₹33,750, or ₹93,750. With 4% cess it is ₹97,500.",
  sections: [
    {
      title: "The slabs for 2026–27",
      body: [
        {
          table: [
            ["New regime, taxable income", "Rate"],
            ["Up to ₹4 lakh", "Nil"],
            ["₹4 lakh to ₹8 lakh", "5%"],
            ["₹8 lakh to ₹12 lakh", "10%"],
            ["₹12 lakh to ₹16 lakh", "15%"],
            ["₹16 lakh to ₹20 lakh", "20%"],
            ["₹20 lakh to ₹24 lakh", "25%"],
            ["Above ₹24 lakh", "30%"],
          ],
        },
        "A rebate cancels the tax if your taxable income is ₹12 lakh or less. With the ₹75,000 standard deduction, a salary of up to ₹12.75 lakh therefore pays nothing. The rebate does not cover income taxed at special rates, such as capital gains on shares.",
      ],
    },
    {
      title: "The five kinds of income",
      body: [
        {
          steps: [
            "Salary and pension.",
            "House property: rent minus municipal tax, minus 30% for upkeep, minus interest.",
            "Business and profession, including freelancing and F&O.",
            "Capital gains from selling assets.",
            "Other sources: interest, dividends, prizes.",
          ],
        },
        "Each has its own rules. They are added up and then taxed together, apart from those with special rates.",
      ],
    },
    {
      title: "Marginal and average rate",
      body: [
        "A salary of ₹25 lakh leaves ₹24.25 lakh after the standard deduction. The tax is ₹3,07,500, plus cess, or ₹3,19,800. This person is “in the 30% slab”, but only the last ₹25,000 is taxed at 30%. The average rate is 12.8% of salary.",
        "Use the marginal rate for decisions about the next rupee, such as a bonus or interest on a deposit. Use the average rate to understand your budget.",
      ],
    },
    {
      title: "New or old regime?",
      body: [
        "The old regime starts at a rate of 5% above ₹2.5 lakh and reaches 30% at ₹10 lakh, but lets you deduct 80C, 80D, HRA and home loan interest. At a salary of ₹15 lakh, you need deductions of roughly ₹5.4 lakh, apart from the ₹50,000 standard deduction, before the old regime wins. Few people without a home loan or a high rent get there.",
        "Do not guess. The comparison takes two minutes in our calculator.",
      ],
    },
    {
      title: "The calendar",
      body: [
        {
          list: [
            "April: tell your employer which regime you want.",
            "15 June, September, December and March: advance tax, if you owe ₹10,000 or more beyond TDS.",
            "June: your employer gives you the TDS certificate.",
            "31 July: last date for most salaried people to file.",
            "31 December: last date for a late return.",
          ],
        },
      ],
    },
  ],
  story: {
    title: "One word changes in 2026",
    body: [
      "On 1 April 2026 the Income-tax Act, 2025 replaced a law from 1961 that had grown to more than 800 sections through thousands of changes. The new one has 536 sections, uses tables and drops many old words.",
      "The best change is a small one. People used to earn in the “previous year” and pay in the “assessment year”, and lakhs of them chose the wrong one on forms. Now there is only a “tax year”, from April to March. Your income of April 2026 to March 2027 belongs to Tax Year 2026–27.",
      "Rates and slabs did not change with the new law. If a website still speaks of Section 80C or Form 16, it means the older names of rules that mostly live on under new numbers.",
    ],
    source: { name: "Wikipedia: Income-tax Act, 2025", url: "https://en.wikipedia.org/wiki/Income-tax_Act,_2025" },
  },
  watch: [
    "Moving into a higher slab never lowers your take-home pay by itself.",
    "A salary of up to ₹12.75 lakh pays no tax in the new regime. The same income from capital gains may.",
    "Check your Form 26AS and AIS before you file.",
  ],
  faqs: [
    { question: "Is farm income taxed?", answer: "Income from farming in India is exempt, but large amounts can raise the rate on your other income." },
    { question: "Are gifts taxed?", answer: "Not from close relatives or at your wedding. From others, gifts worth more than ₹50,000 in a year are taxed as income." },
    { question: "Do I have to file if my tax is nil?", answer: "If your gross income is above the basic exemption, ₹4 lakh in the new regime, yes. Certain large expenses also make filing compulsory. It is useful anyway for loans, visas and refunds." },
  ],
  calculators: ["income-tax-calculator-new-regime", "old-vs-new-tax-regime-calculator", "tds-calculator"],
} satisfies Note;
