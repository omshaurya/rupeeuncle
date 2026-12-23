import type { Note } from "../../../types/blog";

export default {
  title: "How do you make an insurance claim without trouble?",
  definition: "A claim is your request to the insurer to pay what the policy promised. It goes smoothly when you inform them early, keep every paper and never guess on a form.",
  analogy: "A claim is like an exam where you may bring your notes. Those who prepared the folder in advance finish quickly. Those who start looking for papers on the day panic.",
  how: "Tell the insurer at once, note the claim number, collect the documents on their list, and submit copies. Keep the originals or scans. The insurer must decide within fixed time limits, and must give any refusal in writing with the clause it relies on.",
  types: [
    { name: "Cashless claim", text: "The network hospital sends the bill to the insurer." },
    { name: "Reimbursement claim", text: "You pay first and send in the bills." },
    { name: "Death claim", text: "The nominee applies with the policy and death certificate." },
    { name: "Motor claim", text: "A surveyor inspects the damage before the repair." },
  ],
  example: "A hospital bill is ₹2,40,000. The insurer leaves out ₹12,000 for gloves, registration and other items that the policy does not cover. A 10% co-payment on the remaining ₹2,28,000 is ₹22,800. It pays ₹2,05,200, and you pay ₹34,800.",
  sections: [
    {
      title: "A hospital claim, step by step",
      body: [
        {
          steps: [
            "Planned treatment: contact the insurer or its administrator two to three days before. Emergency: within 24 hours of admission.",
            "Show the health card and photo ID at the insurance desk of a network hospital.",
            "The hospital sends a pre-authorisation request. The insurer should answer within about an hour.",
            "At discharge, final approval should come within about three hours. Check the bill line by line while you wait.",
            "Pay for what is not covered, and take copies of everything.",
            "Claim costs from before and after the stay separately. Many policies cover 30 to 60 days before and 60 to 180 days after.",
          ],
        },
      ],
    },
    {
      title: "If you pay first",
      body: [
        "Send the claim within the time in your policy, often 15 to 30 days after discharge. You need the claim form, discharge summary, all bills with receipts, prescriptions, test reports, and a cancelled cheque. Take scans before you post anything.",
      ],
    },
    {
      title: "A death claim",
      body: [
        "The nominee needs the claim form, the policy document, the original death certificate, ID and bank details. For an accident, add the police report and post-mortem report. If the death came within three years of buying the policy, the insurer may look into it more closely.",
        "After three years, a life insurance policy cannot be questioned for false statements. This is a legal protection under Section 45 of the Insurance Act.",
      ],
    },
    {
      title: "A motor claim",
      body: [
        {
          steps: [
            "Make sure everyone is safe. Call an ambulance if needed. Do not move the vehicles in a serious accident.",
            "Take photos of the damage, the road and the other number plate.",
            "File a police report for injury, theft or damage to others.",
            "Inform the insurer the same day.",
            "Use a network garage and wait for the survey.",
          ],
        },
      ],
    },
    {
      title: "If the claim is refused",
      body: [
        {
          steps: [
            "Ask for the reason in writing, with the clause number.",
            "Write to the insurer’s grievance officer with your documents. They have about two weeks to answer.",
            "If you are not satisfied, use IRDAI’s Bima Bharosa portal.",
            "Then go to the Insurance Ombudsman. It is free, needs no lawyer, and covers claims up to ₹50 lakh.",
            "A consumer court is the last step.",
          ],
        },
      ],
    },
  ],
  story: {
    title: "Two families, one illness (an illustration)",
    body: [
      "Two people have the same heart operation in the same city. Neha told her insurer about her diabetes when she bought the policy, paid a slightly higher premium, and had finished the waiting period. The bill was settled without her paying first.",
      "Arun had left the question blank because the agent said it did not matter. The hospital’s notes mentioned eight years of diabetes. The insurer refused the claim for hiding a fact and cancelled the policy. The bill was ₹4.5 lakh. The higher premium Arun had avoided was a few thousand rupees a year.",
    ],
  },
  watch: [
    "Do not repair the car or throw anything away before the survey.",
    "A discharge paper that says an illness has existed “for ten years” can sink a claim. Read it before you leave, and ask the doctor to correct mistakes.",
    "Never submit a changed or false bill. The whole policy can be cancelled.",
  ],
  faqs: [
    { question: "How long can an insurer take?", answer: "For health claims, a decision is normally due within 15 to 30 days of the last document. If it is late without good reason, it owes you interest." },
    { question: "Can I claim from two health policies?", answer: "Yes. If the first does not cover the whole bill, send the rest to the second with certified copies and the first insurer’s settlement letter. You cannot receive more than the bill in total." },
    { question: "Does a claim raise my premium?", answer: "For motor insurance you lose the no-claim bonus. Health insurance premiums generally rise with age and for everyone in the product, and not because of one person’s claim." },
  ],
  calculators: ["health-insurance-calculator", "term-insurance-calculator"],
} satisfies Note;
