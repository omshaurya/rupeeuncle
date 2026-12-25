import type { Note } from "../../../types/blog";

export default {
  title: "What is GDP?",
  definition: "Gross domestic product, or GDP, is the value of all the finished goods and services a country produces in a year. It is the usual measure of the size of an economy.",
  analogy: "Imagine that a whole country has one giant cash register that rings each time something new is made and sold to its final user. GDP is the total on the receipt at the end of the year.",
  how: "It can be counted in three ways: by adding up what everyone produced, what everyone spent, or what everyone earned. All three should give about the same answer. In India the National Statistics Office publishes it every quarter.",
  types: [
    { name: "Nominal GDP", text: "Measured at today’s prices. It rises with inflation too." },
    { name: "Real GDP", text: "Measured at the prices of a fixed base year. Growth figures in the news use this." },
    { name: "GDP per person", text: "GDP divided by the population. A better guide to living standards." },
    { name: "GDP at purchasing power parity", text: "Adjusted for the fact that things cost less in some countries." },
  ],
  example: "A farmer sells wheat to a miller for ₹20, the miller sells flour to a baker for ₹30, and the baker sells bread for ₹50. GDP rises by ₹50 and not by ₹100, because the wheat and the flour are already inside the bread.",
  sections: [
    {
      title: "The spending formula",
      body: [
        "GDP = C + I + G + (X − M).",
        {
          list: [
            "C is what households spend. In India it is more than half of the total.",
            "I is investment: factories, machines, homes and unsold stock.",
            "G is what the government buys and pays in wages. Pensions and subsidies are not counted, because nothing is produced in exchange.",
            "X − M is exports minus imports. India imports more than it exports, so this part is negative.",
          ],
        },
      ],
    },
    {
      title: "Real and nominal",
      body: [
        "Suppose a country makes only 100 bicycles at ₹5,000 each. Its GDP is ₹5 lakh. Next year it makes 104 at ₹5,300. Nominal GDP is ₹5.51 lakh, up 10.2%. But it made only 4% more bicycles, and that is real growth. The rest is price.",
        "Your salary works in the same way. A 10% raise with 6% inflation is about a 4% raise.",
      ],
    },
    {
      title: "What GDP leaves out",
      body: [
        {
          list: [
            "Cooking, cleaning and care at home, mostly done by women.",
            "Much of the cash economy, which can only be estimated.",
            "Damage to air, water and forests. Cleaning up pollution even adds to GDP.",
            "Health, safety, free time and happiness.",
            "How the income is shared.",
          ],
        },
        "It measures activity, not well-being. It is still useful, because countries with a higher GDP per person usually have better health and schools.",
      ],
    },
    {
      title: "Why an investor should care",
      body: [
        "Over decades, company profits grow roughly in line with nominal GDP. If the economy grows 6% to 7% in real terms and prices rise 4%, sales across the country grow by 10% to 11%. A forecast that company profits will grow 25% a year for 20 years is therefore very unlikely for the whole market.",
        "From one quarter to the next, though, GDP and share prices often go in opposite directions, because share prices look ahead.",
      ],
    },
  ],
  story: {
    title: "India’s economy in mid-2026",
    body: [
      "In July to September 2026, India’s real GDP was 7.9% higher than a year before, at ₹81.39 lakh crore. At current prices it was ₹89.84 lakh crore, up 12.5%. The difference between the two growth rates tells you that prices across the economy had risen by about 4%.",
      "Look inside and the picture is uneven. Manufacturing, construction and services grew quickly. Farming grew only 2.1% and mining shrank by 5.2%, yet more than four in ten Indian workers depend on farming. That is how a country can grow at nearly 8% while many of its people feel little change.",
    ],
    source: { name: "Business Today", url: "https://www.businesstoday.in/india/story/indias-real-gdp-rises-7-9-to-rs81-39-lakh-crore-in-q2-fy27-as-capital-formation-jumps-10-4-570307-2026-11-30" },
  },
  watch: [
    "A high growth rate from a small base can still mean a small increase.",
    "GDP does not show who gets the money.",
    "First estimates are revised, sometimes by a lot.",
  ],
  faqs: [
    { question: "What is the difference between GDP and GNP?", answer: "GDP counts what is produced inside the country, whoever owns it. Gross national product adds what citizens earn abroad and takes away what foreigners earn here." },
    { question: "What is a base year?", answer: "The year whose prices are used to work out real GDP. India moved to 2022–23 in 2026, so that new products and habits are counted properly." },
    { question: "Does a bigger GDP make people richer?", answer: "Only if it grows faster than the population and the gains are shared. India has one of the largest economies in the world and still ranks low by income per person." },
  ],
  calculators: ["cagr-calculator", "inflation-calculator"],
} satisfies Note;
