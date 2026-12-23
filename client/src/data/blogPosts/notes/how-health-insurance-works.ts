import type { Note } from "../../../types/blog";

export default {
  title: "How does health insurance work?",
  definition: "Health insurance pays hospital costs up to a yearly limit, so an illness does not empty your savings.",
  analogy: "It is an umbrella you buy on a sunny day. Once it is pouring, nobody will sell you one.",
  how: "At a network hospital, the insurer can pay the bill directly. That is a cashless claim. Elsewhere you pay first and are paid back. The cover refreshes each policy year.",
  types: [
    { name: "Individual plan", text: "A separate limit for each person." },
    { name: "Family floater", text: "One limit shared by the whole family." },
    { name: "Top-up plan", text: "Pays only above a set amount. A cheap way to add cover." },
    { name: "Critical illness plan", text: "Pays a fixed sum if you are diagnosed with a listed illness." },
  ],
  example: "Your cover is ₹5 lakh with a 10% co-payment, and the approved bill is ₹3 lakh. The insurer pays ₹2.7 lakh and you pay ₹30,000. You have ₹2.3 lakh of cover left for the year.",
  sections: [
    {
      title: "How a room limit shrinks the whole bill",
      body: [
        "Your policy allows a room at ₹5,000 a day. You take one at ₹10,000. Many hospitals charge doctors’ fees and surgery by the type of room, so the insurer pays only in proportion: 5,000 ÷ 10,000, or half.",
        {
          table: [
            ["", "Bill", "Insurer pays"],
            ["Room, 4 days", "₹40,000", "₹20,000"],
            ["Surgery and doctors", "₹2,00,000", "₹1,00,000"],
            ["Medicines and implants", "₹60,000", "₹60,000"],
            ["Total", "₹3,00,000", "₹1,80,000"],
          ],
        },
        "You lose ₹1.2 lakh because of a better room. Look for a policy with no room limit, or stay inside it.",
      ],
    },
    {
      title: "Waiting periods",
      body: [
        {
          list: [
            "The first 30 days: only accidents are covered.",
            "Up to two or three years: listed conditions such as cataract, hernia and joint replacement.",
            "Up to three years: illnesses you had before you bought the policy.",
            "Maternity: often nine months to four years, if it is covered at all.",
          ],
        },
        "After five years without a break, the insurer cannot refuse a claim because of something you did not disclose, unless it proves fraud. This is the moratorium rule, and it is a good reason never to miss a renewal.",
      ],
    },
    {
      title: "Top-up and super top-up",
      body: [
        "Both pay only above a limit called the deductible. With a deductible of ₹5 lakh, a plain top-up looks at each hospital stay separately. Two stays of ₹4 lakh get nothing. A super top-up adds up the year: ₹8 lakh in total, so it pays ₹3 lakh. Choose the super top-up.",
      ],
    },
    {
      title: "How much for a family?",
      body: [
        "In a large city, ₹10 lakh of base cover is a sensible start for a couple with children, with a super top-up to ₹25 lakh or ₹50 lakh. Medical costs rise faster than other prices, so what is enough today may be half of what you need in eight years.",
        "Buy for parents separately. Also check Ayushman Bharat: every citizen aged 70 or above can get ₹5 lakh of cover a year through it, whatever their income.",
      ],
    },
  ],
  story: {
    title: "Average claim, unusual claim",
    body: [
      "Insurers in India settled health claims of about ₹28,910 on average in 2024–25. If every illness cost that much, nobody would need insurance.",
      "But averages are made of thousands of short stays for fever and a few long ones for cancer, stroke or a newborn in intensive care. In a large private hospital such a stay can cost ₹10 lakh to ₹25 lakh. When you decide on the amount of cover, picture the second kind. The small bills are what your emergency fund is for.",
    ],
    source: { name: "Ditto, on IRDAI’s annual report", url: "https://www.joinditto.in/articles/general/irdai-annual-report/" },
  },
  watch: [
    "Illnesses you already have can be excluded for up to three years.",
    "A limit on room rent can shrink the whole claim, not only the room charge.",
    "Cover from an employer usually ends when the job does.",
  ],
  faqs: [
    { question: "Is my company’s policy enough?", answer: "It is a good addition. It usually ends with the job, the amount is set by the employer, and you may be older or ill when you try to buy your own." },
    { question: "Can I change my insurer without losing benefits?", answer: "Yes. This is called portability. Apply at least 45 days before renewal. Your completed waiting time comes with you, up to your old cover." },
    { question: "Can an insurer refuse to renew because I claimed?", answer: "No. A health policy can be renewed for life unless there was fraud or you did not pay." },
  ],
  calculators: ["health-insurance-calculator", "emergency-fund-calculator"],
} satisfies Note;
