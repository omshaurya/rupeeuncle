import type { Note } from "../../../types/blog";

export default {
  title: "How do you spot a financial fraud?",
  definition: "A financial fraud is a trick to make you hand over money or information. Most of them use the same three tools: greed, fear and hurry.",
  analogy: "A fraudster is like an angler. The bait changes with the season, and the hook underneath is always the same. Learn to look for the hook.",
  how: "Someone contacts you with a wonderful offer or a frightening problem, and gives you a reason to act now and tell nobody. Then you are asked to pay, share an OTP, install an app or scan a code. Stop at that point, and check by calling a number you find yourself.",
  types: [
    { name: "Investment fraud", text: "Fake trading apps, chat groups with “sure” tips, and Ponzi schemes." },
    { name: "Digital arrest", text: "A caller posing as police or customs keeps you on video and demands money. No such arrest exists in law." },
    { name: "Phishing", text: "A false link or caller collects your password, PIN or OTP." },
    { name: "Loan app fraud", text: "Quick loans with huge charges, followed by threats using your contacts." },
  ],
  example: "A scheme promises 5% a month. That is 79.6% a year with compounding. ₹1 lakh would become about ₹18.7 lakh in five years. No honest business can pay this to everyone, so the money must be coming from newer victims.",
  sections: [
    {
      title: "How a Ponzi scheme works",
      body: [
        "The operator pays early investors with money from later ones. The first people really do get their returns, and they tell their friends. That is the advertisement. It needs an ever-growing number of new people, so it always collapses.",
        {
          table: [
            ["Month", "New money", "Promised payouts", "Left with the operator"],
            ["1", "₹10 lakh", "Nil", "₹10 lakh"],
            ["2", "₹20 lakh", "₹0.5 lakh", "₹29.5 lakh"],
            ["3", "₹40 lakh", "₹1.5 lakh", "₹68 lakh"],
            ["4", "₹5 lakh", "₹3.5 lakh", "₹69.5 lakh, and the operator disappears"],
          ],
        },
      ],
    },
    {
      title: "The seven-question test",
      body: [
        {
          steps: [
            "Did they contact me first?",
            "Is the return much higher than a bank deposit, and called safe?",
            "Am I being hurried?",
            "Am I told to keep it secret from family or the bank?",
            "Is the seller missing from the SEBI, RBI or IRDAI register?",
            "Must I pay a fee or tax before I can withdraw my own money?",
            "Is the money going to a person’s account or to several changing accounts?",
          ],
        },
        "One “yes” means slow down. Two mean walk away.",
      ],
    },
    {
      title: "If you have been cheated",
      body: [
        {
          steps: [
            "Call 1930, the national cyber fraud helpline, at once. In the first hours the money can sometimes be frozen.",
            "Report it at cybercrime.gov.in and to your bank, and note the complaint numbers.",
            "Block your card, change passwords and remove any app you were told to install.",
            "Save messages, numbers and receipts.",
            "Ignore anyone who offers to recover the money for a fee. That is a second fraud.",
          ],
        },
      ],
    },
    {
      title: "What the bank must do",
      body: [
        "If the bank was at fault, you owe nothing. If a third party broke in and you did not share anything, report quickly, because your protection depends on it. From 1 January 2027 new RBI rules give you five calendar days to report such a fraud with no loss to you. They also add a one-time payment for small-value frauds of up to ₹50,000: 85% of the loss, up to ₹25,000.",
      ],
    },
  ],
  story: {
    title: "₹22,495 crore in one year",
    body: [
      "Indians reported losing about ₹22,495 crore to cyber fraud in 2025, in roughly 28 lakh complaints. Investment frauds took about three-quarters of the money. The so-called digital arrest, which gets the most attention, took around 9%.",
      "Many victims were educated and careful people. A common pattern is a chat group in which strangers post their profits for weeks. A fake app then shows your own balance growing. The trouble starts only when you try to withdraw, and are asked to pay “tax” first. If you cannot take out a small sum on the first day, there is no money there.",
    ],
    source: { name: "ThePrint", url: "https://theprint.in/india/cybercrime-saw-24-spike-in-2025-indians-lost-rs-22495-crore-mainly-in-investment-scams/2859930" },
  },
  watch: [
    "You never need a UPI PIN or a QR code to receive money.",
    "No bank, the RBI or the police will ask for an OTP or ask you to move money to a “safe account”.",
    "Never install a screen-sharing app because a caller tells you to.",
  ],
  faqs: [
    { question: "How do I check whether an adviser or broker is genuine?", answer: "Search for the name on SEBI’s website under registered intermediaries. Then contact them through the details shown there, and not through the link you were sent." },
    { question: "Someone sent me money by mistake on UPI. Should I send it back?", answer: "Do not send it yourself. Ask them to raise it with their bank. This is sometimes a trick that uses stolen money." },
    { question: "Are chit funds illegal?", answer: "Registered chit funds are legal and governed by law. Unregistered ones offer no protection. Check the registration with the state’s Registrar of Chits." },
  ],
  calculators: ["compound-interest-calculator", "cagr-calculator"],
} satisfies Note;
