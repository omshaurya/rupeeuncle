import type { Note } from "../../../types/blog";

export default {
  title: "What happens if a bank fails?",
  definition: "When a bank cannot meet its promises, the RBI steps in. It may limit withdrawals, replace the management, or merge the bank with a stronger one. Deposit insurance pays you up to ₹5 lakh.",
  analogy: "Think of a crowded cinema. If one person shouts “fire” and everyone runs, people are hurt even if there was no fire. Regulators keep the exits wide and the crowd calm.",
  how: "The RBI watches every bank’s capital and bad loans, and can restrict a weak one early. If it gets worse, a moratorium limits how much you can take out. If withdrawals are frozen, the insurer, DICGC, must pay insured deposits within 90 days.",
  types: [
    { name: "Prompt corrective action", text: "The RBI limits a weak bank’s lending and expansion until it recovers." },
    { name: "Moratorium", text: "Withdrawals are capped for a period." },
    { name: "Merger", text: "A stronger bank takes over. Your account continues there." },
    { name: "Liquidation", text: "The licence is cancelled and assets are sold. You get the insured sum first." },
  ],
  example: "You have ₹3 lakh in savings, a ₹4 lakh FD and ₹20,000 of interest due, all in one bank in your name. That is ₹7.2 lakh. The insurance pays ₹5 lakh. The other ₹2.2 lakh depends on the rescue. With ₹3.6 lakh in each of two banks, all of it would be insured.",
  sections: [
    {
      title: "Why banks fail",
      body: [
        {
          list: [
            "Too many loans to a few borrowers who stop paying.",
            "Fraud, or bad loans hidden for years.",
            "Long-term assets that lose value when rates rise.",
            "A run: everyone wants money on the same day. Even a healthy bank cannot survive that alone.",
          ],
        },
      ],
    },
    {
      title: "How the ₹5 lakh is counted",
      body: [
        "The limit is per person, per bank, and in the same capacity. An account in your own name and a joint account in which your spouse is the first holder are counted separately. Your own savings, FD and RD at different branches of one bank are added together.",
        {
          table: [
            ["Accounts in one bank", "Insured"],
            ["You alone: ₹4 lakh", "₹4 lakh"],
            ["You alone: ₹9 lakh in two FDs", "₹5 lakh"],
            ["You alone ₹5 lakh, and joint with spouse as first holder ₹5 lakh", "₹10 lakh"],
          ],
        },
        "The bank pays for the insurance, and you do not have to apply for it. Almost all commercial banks, small finance banks and co-operative banks are covered.",
      ],
    },
    {
      title: "Early signs of trouble",
      body: [
        {
          list: [
            "Deposit rates well above those of other banks.",
            "Gross NPAs that keep rising, or an auditor who resigns.",
            "The RBI announces restrictions or a penalty for hiding bad loans.",
            "The bank delays publishing its results.",
          ],
        },
      ],
    },
    {
      title: "How to protect yourself",
      body: [
        {
          steps: [
            "Keep money for daily life in a large, strong bank.",
            "Keep no more than ₹5 lakh, including interest, in a small or co-operative bank.",
            "Have an account at a second bank, so that you can pay bills if one is frozen.",
            "Add nominees everywhere.",
          ],
        },
      ],
    },
  ],
  story: {
    title: "PMC Bank: from ₹1,000 to a ten-year wait",
    body: [
      "On 23 September 2019 the RBI put limits on Punjab and Maharashtra Co-operative Bank. Customers could take out only ₹1,000. The bank had lent more than ₹6,000 crore of its roughly ₹8,300 crore to one property group, HDIL, and had hidden it with thousands of false accounts.",
      "The limit was raised step by step to ₹1 lakh. In January 2022 the bank was merged into the new Unity Small Finance Bank. About 8.5 lakh depositors were paid up to ₹5 lakh each. Those with more were told to wait, with the last part due after ten years.",
      "Yes Bank had a gentler end. In March 2020 withdrawals were capped at ₹50,000, SBI and others put in money, and within two weeks accounts worked normally again. The difference was size and speed. Regulators act fastest when a large bank is in trouble.",
    ],
    source: { name: "Business Standard", url: "https://www.business-standard.com/article/companies/unity-small-finance-bank-pays-rs-3-800-cr-to-850-000-pmc-bank-depositors-122040100581_1.html" },
  },
  watch: [
    "The limit counts all your accounts in one bank together, and not each account.",
    "Cooperative societies and company deposits are not insured by DICGC, even if they use words like “bank”.",
    "Lockers are not covered by deposit insurance.",
  ],
  faqs: [
    { question: "Has a large Indian bank ever failed completely?", answer: "In recent decades troubled commercial banks were merged or rescued before depositors lost money. Small co-operative banks have been closed almost every year." },
    { question: "What happens to my loan if my bank fails?", answer: "You still owe it. The loan passes to whoever takes over, on the same terms. Keep paying, and keep your receipts." },
    { question: "Are government banks safer?", answer: "The government owns them and has always supported them. The insurance limit is nevertheless the same ₹5 lakh." },
  ],
  calculators: ["fd-calculator", "emergency-fund-calculator"],
} satisfies Note;
