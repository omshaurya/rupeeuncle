import type { Note } from "../../../types/blog";

export default {
  title: "How do you file an income tax return?",
  definition: "An income tax return, or ITR, is a yearly form in which you tell the tax department what you earned, what tax was already paid, and whether you owe more or should get a refund.",
  analogy: "Filing is like settling the bill after a long hotel stay. The advance you paid is taken off, the mistakes are corrected, and either you pay the rest or they give you money back. You cannot simply leave.",
  how: "Log in to incometax.gov.in with your PAN. Choose the form that fits your kinds of income. Much is filled in already from what others reported. Check it, add what is missing, pay any balance, submit, and verify with an Aadhaar OTP within 30 days.",
  types: [
    { name: "ITR-1 (Sahaj)", text: "Salary, one or two houses and interest, up to ₹50 lakh." },
    { name: "ITR-2", text: "Capital gains, more property or foreign assets, without business income." },
    { name: "ITR-3", text: "Business or professional income, including F&O." },
    { name: "ITR-4 (Sugam)", text: "Small businesses and professionals on the presumptive scheme." },
  ],
  example: "Your salary TDS is ₹97,500. You also earned ₹40,000 in interest, on which nobody deducted tax. In the 15% slab this adds ₹6,000 plus cess, or ₹6,240. You pay it as self-assessment tax before you submit. If you leave it out, a notice with interest will follow.",
  sections: [
    {
      title: "Last dates",
      body: [
        {
          table: [
            ["Who", "For income up to March 2026"],
            ["ITR-1 and ITR-2", "31 July 2026"],
            ["ITR-3 and ITR-4, no audit", "31 August 2026"],
            ["Businesses with an audit", "21 November 2026 (extended from 31 October)"],
            ["Late return", "31 December 2026"],
            ["Correcting a return", "31 March 2027, with a fee after December"],
          ],
        },
        "For Tax Year 2026–27, the same dates come round in 2027 unless they are changed. A late return costs ₹1,000 if your income is up to ₹5 lakh, and ₹5,000 above that.",
      ],
    },
    {
      title: "What to collect first",
      body: [
        {
          list: [
            "TDS certificate from your employer.",
            "AIS and Form 26AS from the portal.",
            "Interest certificates from all banks.",
            "The capital gains statement from your broker and fund registrar.",
            "Home loan interest certificate and rent details.",
            "Proofs for deductions, if you choose the old regime.",
          ],
        },
      ],
    },
    {
      title: "Step by step for a salaried person",
      body: [
        {
          steps: [
            "Log in and choose “File Income Tax Return”.",
            "Select the year and online mode, and then the form.",
            "Check the filled-in salary against your certificate.",
            "Add interest, dividends and other income.",
            "Choose the regime. The portal shows the tax in both.",
            "Compare the TDS with the AIS. Pay any balance.",
            "Read the summary, submit and verify at once.",
            "Save the ITR-V receipt and the filled form as PDF.",
          ],
        },
      ],
    },
    {
      title: "Mistakes that bring notices",
      body: [
        {
          steps: [
            "Forgetting savings and deposit interest.",
            "Income from two employers, with only one shown.",
            "Selling funds or shares and choosing ITR-1.",
            "Leaving out foreign shares received from an employer.",
            "A house rent claim without a real tenancy.",
            "Ignoring an email from the department. Most ask only for a small correction and give you 30 days.",
          ],
        },
      ],
    },
    {
      title: "If you find a mistake later",
      body: [
        "File a revised return. It replaces the first one completely. After that window closes, an updated return is possible for up to four years, but only to pay more tax, with an extra 25% to 70% on top.",
      ],
    },
  ],
  story: {
    title: "Three jobs in a year (an illustration)",
    body: [
      "Dev worked for two companies in one year. Each gave the full ₹75,000 standard deduction, and each worked out the tax as if there were no other income. Dev earned ₹9 lakh at the first and ₹8 lakh at the second. Neither deducted a rupee, because both amounts were below ₹12.75 lakh.",
      "Together it was ₹17 lakh. After one standard deduction, ₹16.25 lakh was taxable. The tax was ₹1,25,000 with cess of ₹5,000: ₹1,30,000, all due in July, plus interest for not paying advance tax.",
      "The money had already been spent. If you change jobs, give your new employer the details of the old salary in the first month.",
    ],
  },
  watch: [
    "A return that you do not verify counts as not filed.",
    "Declare every bank account and all interest, even small amounts. The department already knows.",
    "Do not claim deductions without proof because an agent promises a bigger refund. You are the one who signs.",
  ],
  faqs: [
    { question: "Do I need a chartered accountant?", answer: "Not for salary and interest. For business income, property sales, foreign income or many share trades, the fee is usually well spent." },
    { question: "Why has my refund not come?", answer: "Check that the return is verified, and that the bank account is validated and linked to your PAN. The portal shows the status." },
    { question: "For how long should I keep the papers?", answer: "Keep them for at least six to seven years, and property papers for as long as you own it and eight years after." },
  ],
  calculators: ["income-tax-calculator-new-regime", "old-vs-new-tax-regime-calculator", "capital-gains-calculator"],
} satisfies Note;
