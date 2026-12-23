import type { Note } from "../../../types/blog";

export default {
  title: "How does a SIP work?",
  definition: "A systematic investment plan, or SIP, puts a fixed amount into a mutual fund on a fixed day, usually every month. It is a way of investing, and not a product or a guarantee.",
  analogy: "Think of a family that spends ₹500 on vegetables every Sunday. When prices are low the bag is full, and when they are high it is lighter. Over a year the family pays a fair average without ever having to guess the right Sunday.",
  how: "You choose a fund, an amount and a date, and approve an automatic payment. Each month the money buys units at that day’s NAV. The same amount buys more units when prices are low and fewer when they are high. This is called rupee cost averaging.",
  types: [
    { name: "Regular SIP", text: "The same amount each month." },
    { name: "Step-up SIP", text: "The amount rises every year, for example by 10%." },
    { name: "Flexible SIP", text: "You can change or skip an amount." },
    { name: "SWP", text: "The reverse: a fixed sum is taken out each month, for income." },
  ],
  example: "You invest ₹5,000 a month for four months at NAVs of ₹100, ₹80, ₹90 and ₹110. You get 50, 62.5, 55.56 and 45.45 units, which is 213.51 units for ₹20,000. Your average cost is ₹93.67, although the average NAV was ₹95. At ₹110 the units are worth ₹23,486.",
  sections: [
    {
      title: "What a SIP does, and what it does not",
      body: [
        {
          list: [
            "It builds a habit and removes the question “Is today a good day?”",
            "It lowers the regret of putting everything in just before a fall.",
            "It does not promise a profit.",
            "It does not beat a lump sum every time. When markets rise steadily, investing everything at the start gives more.",
          ],
        },
        "Most people have no lump sum. They earn monthly, so they invest monthly. For them the comparison hardly matters.",
      ],
    },
    {
      title: "How much could it become?",
      body: [
        {
          table: [
            ["₹10,000 a month at 12%", "You put in", "Value"],
            ["10 years", "₹12 lakh", "₹23.2 lakh"],
            ["20 years", "₹24 lakh", "₹99.9 lakh"],
            ["30 years", "₹36 lakh", "₹3.53 crore"],
          ],
        },
        "In the last ten years the value grows by more than ₹2.5 crore, against only ₹12 lakh of new payments. The 12% is an assumption. Try 9% as well, and plan so that you would be fine with that.",
      ],
    },
    {
      title: "Setting one up well",
      body: [
        {
          steps: [
            "Choose the goal and its date before the fund.",
            "Set the date two or three days after your salary arrives.",
            "Choose the direct plan.",
            "Turn on a yearly step-up. A 10% increase each year nearly doubles the result over 20 years.",
            "Look at it once a year. Do not look at it once a day.",
          ],
        },
      ],
    },
    {
      title: "When to stop",
      body: [
        "Stop, or move the money, when the goal is near. Two to three years before you need it, begin to shift it into safer funds or deposits, so that a fall in the last year cannot spoil 15 years of work.",
        "Other good reasons are losing your job, or a fund that has changed its style or lagged its index for several years. A bad month is not a reason.",
      ],
    },
  ],
  story: {
    title: "Every ten-year SIP since 2005",
    body: [
      "A study covered monthly SIPs from April 2005 to October 2026. For the Nifty 100 index, not one ten-year SIP lost money, whichever month it began. The worst one earned 2.8% a year.",
      "Shorter ones were less kind. About 1% of five-year SIPs in the Nifty 100 lost money, and so did 10.5% of those in small companies. The lesson has two halves: give it ten years, and do not expect small companies to be as forgiving.",
    ],
    source: { name: "5paisa, on a Motilal Oswal study", url: "https://www.5paisa.com/blog/10-year-sip-observations-no-negative-returns-motilal-oswal-study" },
  },
  watch: [
    "A SIP can show a loss, even after several years.",
    "Stopping when the market falls removes the main benefit.",
    "If a payment fails for lack of balance, your bank may charge you.",
  ],
  faqs: [
    { question: "Which date is best for a SIP?", answer: "It makes almost no difference over years. Choose a date when the money is in your account." },
    { question: "Can I take my money out at any time?", answer: "Yes, except in funds with a lock-in such as ELSS, where each payment is locked for three years. Watch for exit load and tax on recent units." },
    { question: "Is a weekly or daily SIP better?", answer: "Studies show hardly any difference. Monthly is simpler and gives you fewer entries to track for tax." },
  ],
  calculators: ["sip-calculator", "step-up-sip-calculator", "swp-calculator"],
} satisfies Note;
