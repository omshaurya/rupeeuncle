import type { Note } from "../../../types/blog";

export default {
  title: "How do you buy a property safely in India?",
  definition: "Buying safely means proving three things before you pay: the seller really owns the property, nobody else has a claim on it, and the building is legal.",
  analogy: "Buying property is like marrying into a family. You do not only meet the bride or groom. You ask about the relatives, the debts and the old quarrels, because they all come to live with you.",
  how: "Fix a budget, choose the home, and have a lawyer check the papers. Pay a small token, sign an agreement for sale, arrange the loan, and register the sale deed. After that, change the name in the municipal and electricity records.",
  types: [
    { name: "Ready to move in", text: "You see what you get, and pay no GST with a completion certificate. Costs more." },
    { name: "Under construction", text: "Cheaper and paid in stages. Risk of delay." },
    { name: "Resale", text: "Faster, in a settled area. Old papers need more care." },
    { name: "Plot", text: "You build as you like. Check the land use and the road." },
  ],
  example: "You buy a resale flat for ₹72 lakh. Because the price is ₹50 lakh or more, you must deduct 1% TDS, or ₹72,000, and pay it to the government in the seller’s name. You give the seller ₹71,28,000. If you forget, the tax office will ask you for it with interest.",
  sections: [
    {
      title: "The paper checklist",
      body: [
        {
          table: [
            ["Paper", "What it proves"],
            ["Sale deed and chain for 30 years", "The seller’s right to sell"],
            ["Encumbrance certificate", "No loan or claim is registered against it"],
            ["Approved plan", "The building is what was permitted"],
            ["Occupancy certificate", "It is legal to live there"],
            ["RERA number", "The project is registered and has a deadline"],
            ["Tax receipts and society “no dues”", "You will not inherit bills"],
            ["Khata, patta or mutation record", "The name in the local records"],
          ],
        },
        "A property lawyer charges perhaps ₹10,000 to ₹50,000 for this check. For most people it is the best money spent in the whole purchase.",
      ],
    },
    {
      title: "What RERA gives you",
      body: [
        {
          list: [
            "Projects above a small size must be registered before they are advertised.",
            "70% of buyers’ money goes into a separate account for that project.",
            "The builder cannot take more than 10% before a registered agreement.",
            "If possession is late, you can leave with a refund and interest, or stay and get interest for each month.",
            "Structural defects must be repaired free for five years.",
          ],
        },
        "Look up the project on your state’s RERA website. See how many flats are sold, whether the reports are up to date, and which complaints there are.",
      ],
    },
    {
      title: "Step by step",
      body: [
        {
          steps: [
            "Get a loan approved in principle, so that you know your limit.",
            "Visit five or more homes at different times of day. Talk to people who live there.",
            "Agree the price, pay a token of ₹50,000 to ₹1 lakh by bank transfer, and get a receipt that says when it is returned.",
            "Let the lawyer check the papers.",
            "Sign and register the agreement for sale.",
            "Pay stamp duty, deduct TDS, and register the sale deed in person.",
            "Take the original papers, keys and “no dues” letters.",
            "Apply for mutation, and change the electricity, water and tax records.",
          ],
        },
      ],
    },
    {
      title: "Special cases",
      body: [
        {
          list: [
            "Seller living abroad: TDS is much higher and has different rules. Get a tax adviser.",
            "Inherited property: every heir must sign, including married daughters.",
            "Property with a loan: pay the bank directly and collect its release letter.",
            "Farm land: many states let only farmers buy it.",
          ],
        },
      ],
    },
  ],
  story: {
    title: "Amrapali: 42,000 flats and a missing builder",
    body: [
      "The Amrapali group sold tens of thousands of flats around Noida from about 2010. Buyers paid up to 90% of the price, often with a loan, and waited. The towers stood half-finished for years. People paid an EMI and rent at the same time.",
      "On 23 July 2019 the Supreme Court found that the group had moved the buyers’ money elsewhere. It cancelled its RERA registration and gave the state-owned NBCC the job of finishing around 42,000 flats. Work has continued for years since.",
      "Many of those buyers had chosen a famous name with a cricketer in its advertisements. A better guide is what the builder has already finished on time, and whether you can walk through it.",
    ],
    source: { name: "LiveLaw", url: "https://www.livelaw.in/top-stories/sc-amrapali-rera-nbcc-noida-146598" },
  },
  watch: [
    "Never pay a large part in cash. It is illegal above ₹20,000, and it takes away your proof.",
    "A power of attorney is not ownership.",
    "Do not rely on the bank’s check alone. It protects the bank’s loan, and not all of your money.",
  ],
  faqs: [
    { question: "What is the difference between an agreement for sale and a sale deed?", answer: "The agreement is a promise to sell on certain terms. The registered sale deed passes ownership to you. Until then you are not the owner." },
    { question: "Is it cheaper to register in a woman’s name?", answer: "In many states yes, by one or two percentage points of stamp duty. Remember that the person named is the legal owner." },
    { question: "Can I register for less than the real price?", answer: "Do not. It is tax evasion, you may be taxed on the difference, and your own gain will look larger when you sell." },
  ],
  calculators: ["home-loan-calculator", "rent-vs-buy-calculator", "real-estate-capital-gains-calculator"],
} satisfies Note;
