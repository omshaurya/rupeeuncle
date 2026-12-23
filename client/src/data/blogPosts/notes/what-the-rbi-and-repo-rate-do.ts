import type { Note } from "../../../types/blog";

export default {
  title: "What do the RBI and the repo rate do?",
  definition: "The Reserve Bank of India, or RBI, is the country’s central bank. The repo rate is what it charges banks for short loans, and it influences every other interest rate.",
  analogy: "The RBI is the driver of a bus. The repo rate is the accelerator and the brake: lower to speed the economy up, higher to slow rising prices.",
  how: "A committee reviews the repo rate about every two months. When it changes, floating-rate home loans linked to it change too, usually within three months. New deposit rates tend to follow more slowly.",
  types: [
    { name: "Repo rate", text: "The RBI lends to banks at this rate." },
    { name: "Cash reserve ratio", text: "The share of deposits that banks must keep with the RBI." },
    { name: "Statutory liquidity ratio", text: "The share that banks must keep in safe assets such as government bonds." },
    { name: "Open market operations", text: "The RBI buys or sells bonds to add or remove money." },
  ],
  example: "You have a ₹50 lakh home loan for 20 years at 8.5%, with an EMI of ₹43,391. If the rate falls to 8.25%, the EMI becomes ₹42,603, which is ₹788 less each month.",
  sections: [
    {
      title: "The many jobs of the RBI",
      body: [
        {
          list: [
            "It keeps inflation near 4%.",
            "It issues banknotes.",
            "It is the banks’ bank and lends to them in an emergency.",
            "It licenses, inspects and fines banks and NBFCs.",
            "It manages the government’s borrowing.",
            "It holds the country’s foreign currency and gold.",
          ],
        },
      ],
    },
    {
      title: "How one number reaches your kitchen",
      body: [
        {
          steps: [
            "The committee raises the repo rate.",
            "Banks pay more for short-term money.",
            "They charge more on loans and slowly pay more on deposits.",
            "Families buy fewer cars and homes, and companies delay new plants.",
            "With less demand, sellers cannot raise prices so easily.",
            "Inflation comes down, usually many months later.",
          ],
        },
        "A cut works the other way round. The delay is the difficult part. The RBI must act on where prices will be next year and not on where they are now.",
      ],
    },
    {
      title: "The corridor around the repo rate",
      body: [
        "Two other rates mark the edges. Banks with spare money can park it with the RBI at the standing deposit facility, a quarter point below the repo rate. Banks that are short can borrow at the marginal standing facility, a quarter point above. Rates between banks stay mostly inside this corridor.",
      ],
    },
    {
      title: "What it means for your loan",
      body: [
        "Floating-rate home loans from banks are linked to an outside benchmark, mostly the repo rate. If you pay repo + 2.75% and the repo rate rises by half a point, so does your rate.",
        "On a ₹50 lakh loan for 20 years, going from 8.5% to 9% lifts the EMI from ₹43,391 to ₹44,986, or ₹1,595 a month. If you keep the old EMI instead, the loan runs for more than two years longer. Your lender must let you choose, so ask.",
      ],
    },
  ],
  story: {
    title: "December 2026: a half-point rise",
    body: [
      "In December 2026 the RBI raised the repo rate from 5.5% to 6%. Consumer prices were rising by 6.1% a year in October, above its upper limit, and it expected inflation to stay near 6% for some months. At the same time it raised its forecast for economic growth to 7.5%.",
      "That combination explains the choice. The economy was strong enough to bear a higher rate. When prices are high and growth is weak, the decision is far harder, because the cure for one makes the other worse.",
    ],
    source: { name: "TaxGuru", url: "https://taxguru.in/rbi/rbi-raises-repo-rate-6-percent-december-2026-mpc-meeting.html" },
  },
  watch: [
    "When rates fall, check whether your bank has passed the cut on.",
    "When rates rise, banks often lengthen the loan instead of raising the EMI.",
    "The RBI never calls or messages people about prizes or account checks.",
  ],
  faqs: [
    { question: "Who decides the repo rate?", answer: "The Monetary Policy Committee has six members, three from the RBI and three named by the government. Each has one vote, and the Governor has a second vote in a tie." },
    { question: "Why do deposit rates fall more quickly than loan rates sometimes?", answer: "New deposits get the new rate at once, while old loans change on their reset date. Loans linked to a bank’s own internal rate move slowest." },
    { question: "Does the RBI control the government?", answer: "No. The government owns the RBI and sets the inflation target with it. The RBI then decides how to reach that target." },
  ],
  calculators: ["home-loan-calculator", "home-loan-balance-transfer-calculator"],
} satisfies Note;
