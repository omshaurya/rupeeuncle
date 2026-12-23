import type { Note } from "../../../types/blog";

export default {
  title: "How do home loans work?",
  definition: "A home loan is a long, secured loan for buying or building a home. The home itself is the security, so the rate is low, but the lender can sell it if you stop paying.",
  analogy: "It is like climbing a long staircase with a heavy bag. The first steps seem to take you nowhere, because most of your effort goes into the weight. Every brick you drop early makes all the later steps lighter.",
  how: "The bank checks your income, your credit score and the property papers, and lends a part of the price. You pay the rest yourself. Most loans have a floating rate that follows the repo rate. You pay an EMI for 15 to 30 years.",
  types: [
    { name: "Purchase loan", text: "For a ready or under-construction home." },
    { name: "Construction loan", text: "Paid out in stages as the building grows." },
    { name: "Balance transfer", text: "Moves your loan to a cheaper lender." },
    { name: "Overdraft-linked loan", text: "Spare money you park in it cuts the interest, and you can take it out again." },
  ],
  example: "₹50 lakh at 8.5% for 20 years has an EMI of ₹43,391. In the first month ₹35,417 is interest and only ₹7,974 reduces the loan. Over 20 years you pay ₹54.1 lakh in interest, more than the loan itself.",
  sections: [
    {
      title: "How much can you borrow?",
      body: [
        "Lenders look at two limits. Your EMIs together should not pass about 40% to 50% of your income. And the loan can be at most 90% of the price for loans up to ₹30 lakh, 80% up to ₹75 lakh, and 75% above that.",
        "On a ₹80 lakh flat you may get ₹60 lakh. You need ₹20 lakh yourself, plus stamp duty, registration, brokerage and basic furniture, which together may add 8% to 12% of the price. Save for that before you start looking.",
      ],
    },
    {
      title: "How slowly the balance falls",
      body: [
        {
          table: [
            ["After", "You have paid", "You still owe"],
            ["5 years", "₹26.0 lakh", "₹44.1 lakh"],
            ["10 years", "₹52.1 lakh", "₹35.0 lakh"],
            ["15 years", "₹78.1 lakh", "₹21.1 lakh"],
            ["20 years", "₹1.04 crore", "Nil"],
          ],
        },
        "Halfway through, you still owe 70% of the loan. That is normal, and it is why early action pays.",
      ],
    },
    {
      title: "Three ways to save lakhs",
      body: [
        {
          steps: [
            "Pay ₹2 lakh extra at the end of the first year. On the loan above this saves about ₹7.3 lakh in interest and ends it 21 months early.",
            "Pay one extra EMI each year. This saves about ₹10.3 lakh and ends the loan more than three years early.",
            "Watch your rate. If new customers of your bank get half a point less, ask for the same. Often a small fee is enough. If not, consider a transfer.",
          ],
        },
        "Ask the bank to shorten the term and not to reduce the EMI. That is where the saving comes from.",
      ],
    },
    {
      title: "Prepay or invest?",
      body: [
        "If your loan costs 8.5%, repaying is like a certain return of 8.5% without tax. An equity fund may give more over 15 years, and may not. Many people do both. Clear costly loans first, keep your emergency fund, and never use it all for a prepayment.",
      ],
    },
    {
      title: "The papers to check",
      body: [
        {
          list: [
            "Title deed and chain of owners for 30 years.",
            "Encumbrance certificate, which shows that no one else has a claim.",
            "Approved building plan and, for a finished building, the occupancy certificate.",
            "RERA registration for new projects.",
            "Your sanction letter: rate, reset dates and all fees.",
          ],
        },
      ],
    },
  ],
  story: {
    title: "When rates rose by 2.5 points",
    body: [
      "Between May 2022 and February 2023 the RBI raised the repo rate from 4% to 6.5%. A borrower with a 20-year loan of ₹50 lakh at 6.75% had an EMI of ₹38,018. At 9.25% the EMI for the same term would be ₹45,793.",
      "Many banks did not raise the EMI. They made the loan longer, and some borrowers in their forties found that it would now end after they turned 70. Others were paying less than the monthly interest, so the loan was growing. In August 2023 the RBI told lenders to inform borrowers and let them choose between a higher EMI, a longer term or a part payment.",
      "Before you sign, work out whether you could still pay if the rate were two points higher.",
    ],
  },
  watch: [
    "Do not take the largest loan the bank offers. It does not know your plans for children, parents or a change of job.",
    "The insurance sold with a home loan is optional.",
    "A rate that looks low for the first year may jump later. Ask what it becomes.",
  ],
  faqs: [
    { question: "Fixed or floating rate?", answer: "Floating is cheaper most of the time, and you can repay early without a charge. A truly fixed rate for the whole term is rare and costs more. Read whether “fixed” means only the first few years." },
    { question: "Should my spouse be a co-borrower?", answer: "It raises the amount you can borrow. Many states also charge lower stamp duty if a woman is an owner. Both of you are then fully responsible for the loan." },
    { question: "What happens to the loan if I die?", answer: "It must still be repaid, by a co-borrower or from the property. Term insurance equal to the loan protects the family better and usually more cheaply than the bank’s own policy." },
  ],
  calculators: ["home-loan-calculator", "loan-prepayment-calculator", "home-loan-balance-transfer-calculator", "loan-eligibility-calculator"],
} satisfies Note;
