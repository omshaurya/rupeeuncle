import type { Note } from "../../../types/blog";

export default {
  title: "Which post office savings scheme suits you?",
  definition: "Post office schemes, also called small savings schemes, are run by the government of India. They pay fixed rates that are usually a little above bank deposits, and the government itself stands behind them.",
  analogy: "They are like the government ration shop of saving. The choice is limited and the queue can be long, but the quality is guaranteed and the price is fair to everyone.",
  how: "The finance ministry reviews the rates every three months. For most schemes the rate on the day you invest is locked for the full term. PPF and Sukanya Samriddhi are different: their rate can change for money already inside.",
  types: [
    { name: "NSC and KVP", text: "A lump sum that grows. NSC runs for five years, and KVP doubles your money." },
    { name: "SCSS", text: "Regular income for people of 60 and above." },
    { name: "Monthly Income Scheme", text: "A fixed payment every month for five years." },
    { name: "PPF and Sukanya Samriddhi", text: "Long-term saving, with interest free of tax." },
  ],
  example: "A couple retires with ₹45 lakh. ₹30 lakh in SCSS at 8.2% pays ₹61,500 every quarter. ₹15 lakh in a joint Monthly Income account at 7.4% pays ₹9,250 a month. Together this is ₹3,57,000 a year, or ₹29,750 a month before tax.",
  sections: [
    {
      title: "All in one table",
      body: [
        {
          table: [
            ["Scheme", "Rate", "Term", "Limit", "Interest taxed?"],
            ["SCSS", "8.2%", "5 years + 3", "₹30 lakh a person", "Yes"],
            ["NSC", "7.7%", "5 years", "None", "Yes"],
            ["KVP", "7.5%", "115 months", "None", "Yes"],
            ["Monthly Income", "7.4%", "5 years", "₹9 lakh, joint ₹15 lakh", "Yes"],
            ["PPF", "7.1%", "15 years", "₹1.5 lakh a year", "No"],
          ],
        },
      ],
    },
    {
      title: "Which one for whom",
      body: [
        {
          list: [
            "Retired and need income: SCSS first, then the Monthly Income Scheme.",
            "Saving a lump sum for about five years: NSC.",
            "Want a simple “double my money” with no limit: KVP, in 115 months at the present rate.",
            "Long-term saving in a high tax slab: PPF, because 7.1% free of tax equals more than 10% taxable for someone in the 30% slab.",
            "A daughter below ten: Sukanya Samriddhi, usually the best rate among tax-free choices.",
          ],
        },
      ],
    },
    {
      title: "Rules that catch people out",
      body: [
        {
          steps: [
            "SCSS closed in the first year pays no interest. In the second year 1.5% of the deposit is deducted, and after that 1%.",
            "NSC normally cannot be closed before five years, except after a death or by court order.",
            "The Monthly Income Scheme cannot be closed in the first year.",
            "Monthly income that you do not withdraw earns nothing extra. Send it to a recurring deposit.",
            "A husband and wife can each open SCSS with ₹30 lakh of their own.",
          ],
        },
      ],
    },
    {
      title: "Post office or bank?",
      body: [
        "Compare after tax, for the same length of time. When interest rates are falling, small savings rates tend to stay high for longer because the government is slow to cut them. When rates are rising, banks may offer more. Up to ₹5 lakh, a bank deposit is just as safe.",
      ],
    },
  ],
  story: {
    title: "Two retired teachers, two plans (an illustration)",
    body: [
      "Both retire with ₹45 lakh. One puts it all in a five-year bank FD at 6.8%, with interest paid out quarterly, and gets ₹3,06,000 a year. The other uses SCSS and the Monthly Income Scheme together with a spouse and gets ₹3,57,000.",
      "The difference is ₹51,000 a year, or about ₹2.55 lakh in five years, with the same level of safety. The cost was two visits to a post office. The second teacher also has money arriving both monthly and quarterly, which makes it easier to pay bills.",
    ],
  },
  watch: [
    "The rates here are for October to December 2026. Check the current ones before you invest.",
    "Most of these schemes have a penalty or a waiting time for early closure.",
    "Interest on NSC, KVP, SCSS and MIS is taxable.",
  ],
  faqs: [
    { question: "Can I open these accounts online?", answer: "If you have a post office savings account with internet banking, you can open several of them online. Many banks also offer PPF, SCSS and Sukanya accounts." },
    { question: "What if the rate changes after I invest?", answer: "For NSC, KVP, SCSS and the Monthly Income Scheme, your rate stays the same until the end. For PPF and Sukanya it follows the new rate." },
    { question: "Can NRIs invest?", answer: "Generally not in new accounts. A PPF account opened while you were a resident can run to its maturity." },
  ],
  calculators: [
    "scss-calculator",
    "post-office-mis-calculator",
    "nsc-calculator",
    "kvp-calculator",
    "ppf-calculator",
    "sukanya-samriddhi-yojana-calculator",
  ],
} satisfies Note;
