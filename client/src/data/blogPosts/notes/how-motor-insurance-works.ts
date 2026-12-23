import type { Note } from "../../../types/blog";

export default {
  title: "How does motor insurance work?",
  definition: "Motor insurance pays for harm that your vehicle causes to other people, and, if you choose, for damage to your own vehicle. The first part is required by law in India.",
  analogy: "Third-party cover is the fence around your dog, which protects the neighbours. Own-damage cover is the vet’s bill, which protects the dog. The law insists on the fence.",
  how: "The third-party price is set by the government according to engine size. The own-damage price depends on the car’s value, age and city. If you make no claim, you get a growing discount called the no-claim bonus.",
  types: [
    { name: "Third-party liability", text: "Injury, death or damage to others. Compulsory." },
    { name: "Liability to passengers", text: "People in your car or behind you on the bike. Optional, and easy to miss." },
    { name: "Personal accident cover", text: "For the owner. Compulsory, with some exemptions. You can add passengers." },
    { name: "Own-damage cover", text: "Accident, fire, theft and flood damage to your vehicle. Optional." },
  ],
  example: "A car bought for ₹10 lakh has an insured value (IDV) of ₹8 lakh in its second year. It is stolen. The insurer pays ₹8 lakh minus the compulsory deductible of ₹1,000 or ₹2,000. With return-to-invoice cover it would pay close to the original ₹10 lakh.",
  sections: [
    {
      title: "New since 15 December 2026: four parts and a form",
      body: [
        "Every new policy for a private car or two-wheeler is now sold in the four parts listed above, each with its own price. You tick the parts you want on an option form, and the form becomes part of the policy.",
        "Look closely at the second part. If you carry family or friends, and above all if someone rides behind you on a two-wheeler, tick it. If you have an older policy, you can add this cover for an extra premium without cancelling the policy.",
      ],
    },
    {
      title: "What the insured value is based on",
      body: [
        {
          table: [
            ["Age of vehicle", "Taken off the listed price"],
            ["Up to 6 months", "5%"],
            ["6 months to 1 year", "15%"],
            ["1 to 2 years", "20%"],
            ["2 to 3 years", "30%"],
            ["3 to 4 years", "40%"],
            ["4 to 5 years", "50%"],
            ["Over 5 years", "Agreed with the insurer"],
          ],
        },
      ],
    },
    {
      title: "No-claim bonus",
      body: [
        "The discount on the own-damage part is 20% after one year without a claim, then 25%, 35%, 45% and 50% after five years. It belongs to you, so take a certificate when you sell the car and use it for the next one. It is lost if you let the policy lapse for more than 90 days.",
        "Say your own-damage premium is ₹12,000 and your discount is 50%, so you pay ₹6,000. A scratch costs ₹4,000 to repair. If you claim, you save perhaps ₹3,000 now and lose up to ₹6,000 a year for the next years. Pay for it yourself.",
      ],
    },
    {
      title: "Add-ons that matter",
      body: [
        {
          list: [
            "Zero depreciation: without it, you pay a large part of plastic and rubber parts yourself. Good for the first five years.",
            "Return to invoice: pays the price you paid, and not the reduced value.",
            "Engine protection: useful in cities that flood.",
            "Roadside assistance: cheap, and often already included with a new car.",
            "No-claim bonus protection: keeps the discount after one claim.",
          ],
        },
      ],
    },
    {
      title: "At what point should you drop own-damage cover?",
      body: [
        "When the car is worth less than about ten times the yearly own-damage premium, or when you could easily replace it. Third-party cover you must always keep. New cars need three years of it at purchase and new two-wheelers five years, and there has been a push in the courts to make this longer, so check when you buy.",
      ],
    },
    {
      title: "Electric vehicles and pay-as-you-drive",
      body: [
        "Electric cars get a small discount on the third-party part. Ask if the battery is covered for water and electrical damage, because it is the most expensive part. If you drive little, some insurers offer a policy priced by kilometres.",
      ],
    },
  ],
  story: {
    title: "One second on the highway (an illustration)",
    body: [
      "Rohit’s insurance had run out four days before. On a wet road the car hit a motorcycle and the rider, a 34-year-old with two children, died. The accident tribunal worked out what the rider would have earned until retirement and ordered ₹62 lakh to be paid.",
      "With third-party cover at a few thousand rupees, the insurer would have paid all of it, because there is no upper limit for death or injury. Without it, the court can go after the owner’s home and salary.",
      "The fine for driving without insurance is ₹2,000. It is the smallest part of the danger.",
    ],
  },
  watch: [
    "The IDV is the most you can get for theft or total loss. Do not lower it just to cut the premium.",
    "Drunk driving, or driving without a valid licence, cancels the own-damage claim.",
    "If you start the engine in flood water, the damage is often not covered without engine cover.",
  ],
  faqs: [
    { question: "Who is a “third party”?", answer: "People outside the contract between you and the insurer, such as pedestrians and those in other vehicles. Your own passengers have a separate, optional part of the policy, and you as the owner have the personal accident part." },
    { question: "Can I renew a policy that has expired?", answer: "Yes, but the insurer may want to inspect the car, and you are not covered until the new policy starts. Do not drive to the inspection." },
    { question: "Does the policy cover a friend who drives my car?", answer: "Usually yes, if your friend has a valid licence and has not been drinking." },
  ],
  calculators: ["car-loan-calculator", "budget-calculator"],
} satisfies Note;
