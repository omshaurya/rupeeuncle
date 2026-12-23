import type { Note } from "../../../types/blog";

export default {
  title: "20 insurance tips before you buy or renew",
  definition: "Buy insurance for losses you could not survive financially, buy enough of it, tell the truth on the form, and keep it separate from investing. These 20 tips cover life, health, motor and home.",
  analogy: "Insurance is a seat belt. You choose it for the crash and not for the comfort, and you do not complain at the end of a safe trip that it was wasted.",
  how: "Decide what could ruin your family: an early death, a long illness, an accident, a legal claim or a fire. Cover these first with simple policies. Then compare what is excluded, not only the premium, and review everything once a year.",
  typesTitle: "The tips in brief",
  types: [
    { name: "Life", text: "A term plan of 10 to 15 times your yearly income, until your duties end." },
    { name: "Health", text: "At least ₹10 lakh for a family in a city, plus a large top-up." },
    { name: "Motor", text: "Third-party is compulsory. Own-damage is worth it while the vehicle is valuable." },
    { name: "Home and accident", text: "Cheap, useful and often forgotten." },
  ],
  example: "A family wants ₹25 lakh of health cover. One policy might cost ₹32,000 a year. A ₹5 lakh policy for ₹18,000 with a ₹20 lakh super top-up for ₹4,500 costs ₹22,500 and gives the same total. The prices are only an illustration. Compare both ways when you ask for quotes.",
  sections: [
    {
      title: "Life insurance (1 to 7)",
      body: [
        {
          steps: [
            "Buy it only if someone depends on your income. A single person with no dependents may not need it yet.",
            "Choose a pure term plan. It gives the largest cover for the lowest price.",
            "Add up the need: 10 to 15 years of income, plus loans, plus children’s education, minus what you already have.",
            "Cover the years until your children earn or your loans end, usually to age 60 or 65. Cover to 85 costs much more, and you will rarely need it.",
            "Buy early. The premium is fixed for the whole term, and illness can make cover costly or impossible later.",
            "Tell them about smoking, drinking, illnesses and other policies. A small extra premium is far better than a rejected claim.",
            "Pay yearly, for as long as the cover lasts. Think twice about plans that “return the premium”, because the extra cost usually earns you a poor return.",
          ],
        },
      ],
    },
    {
      title: "Health insurance (8 to 14)",
      body: [
        {
          steps: [
            "Have your own policy, even with cover from work. If you lose the job through illness, that is when you will need it.",
            "Avoid limits on room rent. If your limit is ₹5,000 and you take a ₹10,000 room, the insurer may cut the whole bill in half.",
            "Look at waiting periods: usually 30 days for any illness, up to two or three years for listed diseases and for ones you already have.",
            "Prefer a policy with no co-payment, a restore benefit and cover for day-care treatment.",
            "Buy a separate policy for parents above 60, because one claim can use up a shared family limit.",
            "Use a super top-up to raise the total cheaply.",
            "Renew before the due date. If you want to change insurer, apply to port at least 45 days before renewal, so that you keep credit for the waiting time you have served.",
          ],
        },
      ],
    },
    {
      title: "Motor insurance (15 to 17)",
      body: [
        {
          steps: [
            "Do not drive uninsured for even a day. A serious accident can bring a claim for crores.",
            "For a new car, add zero depreciation and return-to-invoice cover for the first years.",
            "Do not claim for small scratches. Five years without a claim cut the own-damage premium by half, and that bonus belongs to you and not to the car.",
          ],
        },
      ],
    },
    {
      title: "Everything else (18 to 20)",
      body: [
        {
          steps: [
            "Insure the building at the cost of rebuilding, and not at its market price with land. Home insurance is often cheaper than a yearly phone plan.",
            "Add personal accident cover with disability benefit. A disability can cost a family more than a death.",
            "Keep one folder with all policies, agent and helpline numbers, and tell two people where it is.",
          ],
        },
      ],
    },
    {
      title: "Compare insurers with these four numbers",
      body: [
        {
          list: [
            "Claim settlement ratio: the share of claims paid. Compare several years.",
            "Incurred claim ratio: claims paid as a share of premiums. For health insurance, very low can mean stingy and above 100% can mean that premiums will rise.",
            "Complaints per 10,000 policies, published by the regulator, IRDAI.",
            "Number of network hospitals near your home.",
          ],
        },
      ],
    },
  ],
  story: {
    title: "What claims look like in India",
    body: [
      "In 2024–25 insurers handled about 3.26 crore health claims. The average amount paid was about ₹28,910, and roughly 58% of claims were settled without the patient paying first.",
      "The average hides what matters. Most claims are small, and a family could have paid them somehow. Insurance earns its price in the rare case of a ₹15 lakh cancer treatment or a month in intensive care. Choose your cover for that case, and not for the average one.",
    ],
    source: { name: "Ditto, on IRDAI’s annual report", url: "https://www.joinditto.in/articles/general/irdai-annual-report/" },
  },
  watch: [
    "A premium that is much lower than all the others usually has a reason. Look for co-payment and room limits.",
    "A policy sold as “investment plus insurance” usually does both badly.",
    "Never sign a blank or half-filled form.",
  ],
  faqs: [
    { question: "How much insurance is too much?", answer: "If premiums for pure cover pass about 5% to 7% of your income, check whether you are paying for savings plans or for duplicate policies." },
    { question: "Is it better to buy online or from an agent?", answer: "Online is often cheaper. A good agent helps at claim time. The policy and the insurer’s duty to you are the same." },
    { question: "I already have an endowment plan. Should I stop it?", answer: "Compare three options: continue, stop paying and keep a smaller cover, or surrender. Buy term cover first. If you have paid for only a year or two, leaving often costs less than staying." },
  ],
  calculators: ["term-insurance-calculator", "health-insurance-calculator", "premium-payment-comparison-calculator"],
} satisfies Note;
