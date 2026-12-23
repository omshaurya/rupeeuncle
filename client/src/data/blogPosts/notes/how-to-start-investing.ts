import type { Note } from "../../../types/blog";

export default {
  title: "How do you start investing?",
  definition: "Investing means putting money into something that you expect to grow or pay you over years. Saving keeps money safe. Investing accepts some risk in return for a better chance of beating inflation.",
  analogy: "Saving is keeping seeds in a jar. Investing is planting them. Some will fail, the weather will have bad years, and you still need a jar of seeds at home while you wait.",
  how: "Build an emergency fund and buy insurance first. Then list your goals with dates. Money needed soon goes into deposits, and money for the distant future goes mostly into shares through funds. Automate it, keep costs low and review it once a year.",
  types: [
    { name: "Equity", text: "Shares and equity funds. Best over long periods, with the largest swings." },
    { name: "Debt", text: "Deposits, bonds, PPF and debt funds. Steadier and slower." },
    { name: "Gold", text: "Holds up in some crises. It pays no income." },
    { name: "Real estate", text: "Needs a lot of money and is slow to sell. REITs are a smaller way in." },
  ],
  example: "₹5,000 a month for 25 years at an assumed 12% a year becomes about ₹95 lakh. Starting ten years earlier, for 35 years in all, makes it about ₹3.25 crore. The extra ten years cost ₹6 lakh in payments and add about ₹2.3 crore.",
  sections: [
    {
      title: "Match the money to the date",
      body: [
        {
          table: [
            ["When you need it", "Where it can go", "Why"],
            ["Within 1 year", "Savings account, short FD, liquid fund", "No time to recover from a fall"],
            ["1 to 3 years", "FD, short-term debt funds", "Safety first, a little more interest"],
            ["3 to 7 years", "A mix, such as 40% equity and 60% debt", "Some growth with smaller swings"],
            ["More than 7 years", "Mostly equity through index or diversified funds", "Time to ride out bad years"],
          ],
        },
        "The same person can have money in all four rows. A wedding next year and retirement in 2055 should not be in the same place.",
      ],
    },
    {
      title: "Know your own risk",
      body: [
        "Risk has two parts. One is how much you can afford to lose, which depends on your age, income and family. The other is how much you can bear to watch, which depends on you. Take the lower of the two.",
        "A quick test: imagine that ₹1 lakh you invested shows ₹65,000 next month. If you would sell, you have too much in shares.",
      ],
    },
    {
      title: "A simple plan that works for many people",
      body: [
        {
          steps: [
            "Emergency fund in a bank or liquid fund.",
            "EPF, PPF or another safe scheme for the debt part.",
            "One or two broad index funds for the equity part.",
            "Up to 10% in gold, if you want it.",
            "Increase the amount by 10% each year when your salary rises.",
            "Once a year, bring the mix back to your plan.",
          ],
        },
        "It is dull, and that is its strength. A plan with four parts that you follow for 20 years beats a clever one with fifteen parts that you give up in two.",
      ],
    },
    {
      title: "What costs do to you",
      body: [
        "₹1 lakh that earns 10% a year for 30 years becomes ₹17.4 lakh. If fees take 1.5% a year, it becomes ₹11.6 lakh. A fee that sounds tiny took a third of the result. Choose direct plans and low-cost funds, and avoid frequent buying and selling.",
      ],
    },
  ],
  story: {
    title: "What patience did for index investors",
    body: [
      "A study of monthly SIPs in the Nifty 100 index from April 2005 to October 2026 looked at every possible starting month. The worst five-year SIP lost 5.9% a year. The worst seven-year SIP lost 0.8% a year. The worst ten-year SIP still gained 2.8% a year.",
      "That period includes the crash of 2008 and the pandemic. Time did not remove the risk, and 2.8% is less than inflation, but the longer people stayed, the smaller the chance of an actual loss became. The past does not guarantee the future. It does show why the date you need the money matters so much.",
    ],
    source: { name: "5paisa, on a Motilal Oswal study", url: "https://www.5paisa.com/blog/10-year-sip-observations-no-negative-returns-motilal-oswal-study" },
  },
  watch: [
    "If you do not understand how it makes money, do not buy it.",
    "Guaranteed high returns are the most common sign of fraud.",
    "Do not start with borrowed money.",
  ],
  faqs: [
    { question: "How much should I invest?", answer: "A common aim is 20% of your take-home pay. Start with any amount that you can keep up, even ₹500 a month, and raise it every year." },
    { question: "Do I need a financial adviser?", answer: "Not for a simple plan. If you want one, choose a SEBI-registered investment adviser who charges you a fee and earns no commission on what they recommend." },
    { question: "Is now a good time to start?", answer: "For money you will not need for ten years, the date you start matters less than people think. For a large lump sum, spread it over several months if that helps you sleep." },
  ],
  calculators: ["goal-planning-calculator", "sip-calculator", "wealth-calculator"],
} satisfies Note;
