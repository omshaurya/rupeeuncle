import type { Note } from "../../../types/blog";

export default {
  title: "How do UPI, IMPS, NEFT and RTGS work?",
  definition: "These are the systems that move money from one bank account to another in India. UPI and IMPS are instant, NEFT works in half-hourly batches, and RTGS is for large sums.",
  analogy: "NEFT is a bus that leaves every half hour. RTGS is a private car for heavy cargo. IMPS is a bike courier. UPI is the same courier, called by typing a name instead of a full address.",
  how: "Your bank takes money from your account and sends a message through a central system. The receiver’s bank adds the money to their account. The banks settle with each other later, or at once with RTGS. UPI hides the account number behind an ID such as name@bank.",
  types: [
    { name: "UPI", text: "Instant, day and night, with a phone. Usually up to ₹1 lakh a day, and more for some uses." },
    { name: "IMPS", text: "Instant, up to ₹5 lakh, with account number and IFSC." },
    { name: "NEFT", text: "Settled every half hour, all day. No upper limit set by the RBI." },
    { name: "RTGS", text: "Settled one by one in real time. The minimum is ₹2 lakh." },
  ],
  example: "You pay ₹250 at a tea shop by UPI. Your bank deducts ₹250, the shop’s bank adds ₹250, and the shop hears a confirmation in seconds. Neither of you pays a fee. A card payment would have cost the shop a small percentage.",
  sections: [
    {
      title: "What happens in three seconds",
      body: [
        {
          steps: [
            "You scan a QR code. It contains the shop’s UPI ID.",
            "Your app asks the central system, run by NPCI, who that is, and shows the name.",
            "You enter your PIN. It goes to your bank in encrypted form, and the app cannot read it.",
            "Your bank checks the PIN and balance, and deducts the money.",
            "NPCI tells the shop’s bank to add it.",
            "Both of you get a message.",
          ],
        },
        "The app you use, such as PhonePe, Google Pay or BHIM, never holds your money. It is only the remote control.",
      ],
    },
    {
      title: "Which one should you use?",
      body: [
        {
          table: [
            ["Situation", "Best choice"],
            ["Paying a shop or a friend", "UPI"],
            ["₹3 lakh to a relative tonight", "IMPS, or NEFT"],
            ["₹15 lakh for a car", "RTGS"],
            ["Rent every month", "UPI AutoPay or a standing instruction"],
            ["Very small payments", "UPI Lite, which needs no PIN"],
          ],
        },
      ],
    },
    {
      title: "If a payment goes wrong",
      body: [
        "If money left your account and did not arrive, wait. It normally comes back by itself within a day or so. If it does not, raise a complaint in the app, then with your bank. For a UPI transfer to another person that fails, the bank owes you ₹100 for each day of delay after the deadline.",
        "If you sent it to the wrong person, call your bank at once. It can ask the other bank to contact the receiver, but it cannot take the money without their agreement. If the bank does not solve your problem in 30 days, you can complain free of charge to the RBI Ombudsman.",
      ],
    },
  ],
  story: {
    title: "24.72 billion payments in a month",
    body: [
      "In November 2026, UPI handled 24.72 billion payments worth about ₹31.13 lakh crore. That is an average of 824 million a day. The system started in 2016.",
      "The average payment was about ₹1,260, and huge numbers are for much less: a bus ticket, a coconut, a phone recharge. Two choices made this possible. Any app works with any bank, so nobody is locked in. And it is free for ordinary users, so there is no reason to prefer cash for ₹10.",
    ],
    source: { name: "Zee Business, on NPCI data", url: "https://www.zeebiz.com/india/news-upi-transactions-november-2026-24-72-billion-transactions-406248" },
  },
  watch: [
    "Enter your UPI PIN only to send money. You never need it to receive.",
    "Check the name that appears before you confirm. A wrong transfer is hard to reverse.",
    "A screenshot is no proof of payment. If you run a shop, check your own account.",
  ],
  faqs: [
    { question: "Is UPI free?", answer: "Yes, for payments from your bank account. Some merchants pay a charge when a customer pays from a wallet or a credit card through UPI." },
    { question: "Can someone take money with only my UPI ID?", answer: "No. They can send you a request, and it works only if you enter your PIN. Decline requests you do not recognise." },
    { question: "What if I lose my phone?", answer: "Call your mobile company to block the SIM, then your bank to block UPI. Most payments need your phone lock and PIN, but small ones through UPI Lite or tap and pay may not ask for the PIN, so do not wait." },
  ],
  calculators: ["budget-calculator", "gst-calculator"],
} satisfies Note;
