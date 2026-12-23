import type { Note } from "../../../types/blog";

export default {
  title: "What is a recession?",
  definition: "A recession is a period when an economy shrinks instead of growing. Many people use a simple rule: real GDP falls for two quarters in a row.",
  analogy: "An economy breathes. It breathes in for some years and breathes out for a while. A recession is breathing out. A depression is when it struggles to breathe in again.",
  how: "Something makes people spend less: a crisis in the banks, high interest rates, a war or a disease. Sales fall, companies cut jobs, and people without jobs spend even less. Governments and central banks try to break this circle with lower rates and more spending.",
  types: [
    { name: "Slowdown", text: "Growth is weaker but still positive." },
    { name: "Recession", text: "The economy shrinks for several months." },
    { name: "Depression", text: "A very deep and long recession, such as in the 1930s." },
    { name: "Stagflation", text: "Weak growth and high inflation at the same time." },
  ],
  example: "An economy of ₹100 shrinks 6% to ₹94, and then grows 6%. It is now at ₹99.64, not back at ₹100. It needed to grow 6.4% to return, and it has also lost the growth of those years.",
  sections: [
    {
      title: "The four seasons of the business cycle",
      body: [
        {
          list: [
            "Expansion: sales, jobs and lending grow.",
            "Peak: factories are full, prices and wages rise fast, and the central bank raises rates.",
            "Contraction: spending falls and unemployment rises.",
            "Trough: the worst point. Rates are low, stocks are used up, and orders begin to come back.",
          ],
        },
      ],
    },
    {
      title: "Signs people watch",
      body: [
        {
          list: [
            "Car and two-wheeler sales, which people delay first.",
            "Purchasing managers’ indices, where a reading below 50 means that business is shrinking.",
            "Bank lending and electricity use.",
            "An inverted yield curve, when short-term bonds pay more than long-term ones.",
          ],
        },
        "None is reliable alone. Economists often agree that a recession has begun only after it is half over.",
      ],
    },
    {
      title: "What to do before one comes",
      body: [
        {
          steps: [
            "Build an emergency fund of six months, or nine if your industry is unstable.",
            "Pay off loans with floating or high rates.",
            "Keep your skills and your CV up to date.",
            "Do not depend on a single client or a single income in the family.",
            "Continue long-term SIPs if your job is safe. Low prices are when they do the most good.",
          ],
        },
      ],
    },
    {
      title: "How governments respond",
      body: [
        "The central bank cuts rates to make borrowing cheaper. This is monetary policy. The government spends more or taxes less, which is fiscal policy. The first is quick to decide and slow to work. The second can be aimed at those who need help and is slower to agree on.",
      ],
    },
  ],
  story: {
    title: "India, April to June 2020",
    body: [
      "When the country went into lockdown in 2020, India’s economy was nearly a quarter smaller in April to June than in the same months of the year before. It shrank again in the next quarter, so by the simple rule this was a recession, the first in about four decades.",
      "The RBI had cut the repo rate to 4%, borrowers were allowed to pause EMIs, and free grain was given to about 80 crore people. By the end of 2020 the economy was growing again.",
      "The recovery was not equal. Software companies and large firms soon had record profits, while hotels, small shops and daily wage workers took years to get back. People compare it to the letter K: one arm goes up and the other goes down.",
    ],
  },
  watch: [
    "Share prices usually fall before a recession is announced and rise before it ends.",
    "A job loss and a market fall tend to come together, so never count on selling shares in an emergency.",
    "People have predicted far more recessions than have happened.",
  ],
  faqs: [
    { question: "Does India often have recessions?", answer: "No. Since independence there have been only a handful, mostly caused by droughts or oil prices. Slowdowns are more common." },
    { question: "Should I sell my shares if a recession is coming?", answer: "Few people get both the sale and the return right. If you need the money within three to five years, it should not be in shares in any case." },
    { question: "Who does well in a recession?", answer: "Sellers of things people cannot do without: food, medicine, electricity. Those with savings and no debt can also buy good assets cheaply." },
  ],
  calculators: ["emergency-fund-calculator", "debt-payoff-calculator"],
} satisfies Note;
