import type { Note } from "../../../types/blog";

export default {
  title: "What is a mutual fund?",
  definition: "A mutual fund collects money from many people and invests it in shares, bonds or both. Each investor owns units of the whole basket.",
  analogy: "It is like a potluck where everyone gives the cook money. Nobody could cook ten dishes alone, but together everyone gets a full thali.",
  how: "A professional manager chooses the investments. The price of one unit is the net asset value, or NAV, and is worked out every working day. The fund takes a yearly fee called the expense ratio out of the NAV.",
  types: [
    { name: "Equity funds", text: "Mostly shares. Bigger swings, meant for long periods." },
    { name: "Debt funds", text: "Bonds and similar loans. Steadier, but not free of risk." },
    { name: "Hybrid funds", text: "A mix of shares and bonds." },
    { name: "ELSS", text: "Equity funds with a three-year lock-in that count towards Section 80C in the old tax regime." },
  ],
  example: "You invest ₹10,000 when the NAV is ₹40 and receive 250 units, ignoring stamp duty. When the NAV reaches ₹52, your units are worth ₹13,000, a gain of 30%.",
  sections: [
    {
      title: "Who does what",
      body: [
        {
          list: [
            "The sponsor and trustees set up the fund and must act in your interest.",
            "The asset management company, or AMC, employs the manager who picks investments.",
            "A custodian, separate from the AMC, holds the shares and bonds.",
            "The registrar keeps the record of who owns how many units.",
            "SEBI makes the rules, and AMFI publishes the daily NAV of every fund.",
          ],
        },
        "Because the custodian is separate, the money does not disappear if the AMC closes. You carry the risk of the market, not the risk that the AMC goes out of business.",
      ],
    },
    {
      title: "How NAV is worked out",
      body: [
        "Add up the market value of everything the fund owns, subtract what it owes and its costs for the day, and divide by the number of units. A fund with ₹1,000 crore and 25 crore units has a NAV of ₹40.",
        "A fund with a NAV of ₹400 is not ten times as expensive. If both funds own the same shares and those shares rise 10%, your ₹10,000 becomes ₹11,000 in either one.",
      ],
    },
    {
      title: "Direct or regular plan",
      body: [
        "Both hold exactly the same investments. A regular plan pays a yearly commission to whoever sold it to you, out of your money. A direct plan does not.",
        "Suppose the fund earns 12% before costs. With 0.7% in costs, ₹10 lakh becomes about ₹85.1 lakh in 20 years. With 1.7%, it becomes about ₹71.1 lakh. If your distributor gives you advice worth ₹14 lakh, stay. If not, switch, but check exit load and tax first.",
      ],
    },
    {
      title: "Costs under the 2026 rules",
      body: [
        "From 1 April 2026 SEBI splits the cost of a fund into parts. The base expense ratio is what the fund house keeps. Brokerage and government levies are shown separately. The caps are lower than before: for example, 2.10% for the smallest equity funds and 0.90% for index funds and ETFs. Large funds must charge less than small ones.",
        "When you compare two funds, compare the total cost, and not only the base part.",
      ],
    },
  ],
  story: {
    title: "US-64: the fund whose price was not real",
    body: [
      "Unit Scheme 1964, or US-64, was India’s first mutual fund and was run by the government-backed UTI. Around two crore people held it, and many thought of it as a safe deposit. For years UTI announced its price instead of working it out from the investments.",
      "By 2001 the shares it owned were worth far less than the announced price. In July 2001 UTI stopped people from taking money out for six months. The government had to step in with a rescue.",
      "The lasting result is the rule you see today. Every fund must calculate its NAV from market prices on every working day and publish it. The number may go down, but it is honest.",
    ],
  },
  watch: [
    "A lower NAV does not make a fund cheaper or better.",
    "Direct plans cost less each year than regular plans of the same fund.",
    "Last year’s best fund is often not next year’s.",
  ],
  faqs: [
    { question: "Can I lose all my money in a mutual fund?", answer: "It is very unlikely with a diversified fund, since dozens of companies would have to fail together. A fall of 30% to 50% in an equity fund is possible and has happened." },
    { question: "What is an exit load?", answer: "A small charge for leaving early, often 1% within a year for equity funds. It is meant to discourage short stays." },
    { question: "Growth or IDCW option?", answer: "Growth keeps profit in the fund. IDCW, once called the dividend option, pays some out, and that is taxed at your slab rate. For long-term goals growth is usually better." },
  ],
  calculators: ["sip-calculator", "mutual-fund-comparison-calculator", "expense-ratio-impact-calculator"],
} satisfies Note;
