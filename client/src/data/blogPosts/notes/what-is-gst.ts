import type { Note } from "../../../types/blog";

export default {
  title: "What is GST?",
  definition: "The goods and services tax, or GST, is a tax included in the price of most things you buy. Shops collect it and pass it to the government.",
  analogy: "It is a relay race. Each business in the chain hands over tax only on the value it added, and the customer at the finish line carries the whole cost.",
  how: "A business charges GST on its sales and subtracts the GST it paid on its purchases. That credit stops tax being charged on tax. Within a state the amount is split into CGST and SGST. Between states it is IGST.",
  types: [
    { name: "Nil", text: "Many basic foods, and individual life and health insurance." },
    { name: "5%", text: "Everyday essentials." },
    { name: "18%", text: "Most other goods and services." },
    { name: "40%", text: "Luxury and harmful goods." },
  ],
  example: "A price of ₹1,000 with 18% GST becomes ₹1,180. To find the tax inside a price of ₹1,180, divide by 1.18 to get ₹1,000. Taking 18% off ₹1,180 gives the wrong answer.",
  sections: [
    {
      title: "Follow a shirt through the chain",
      body: [
        {
          table: [
            ["Step", "Price before tax", "GST at 5%", "Credit for tax paid", "Pays the government"],
            ["Cloth maker", "₹400", "₹20", "Nil", "₹20"],
            ["Shirt maker", "₹700", "₹35", "₹20", "₹15"],
            ["Shop", "₹1,000", "₹50", "₹35", "₹15"],
            ["Total", "", "", "", "₹50"],
          ],
        },
        "The government gets ₹50, exactly 5% of what you paid before tax. Each business paid only for the value it added. If the shirt maker had bought cloth without a bill, there would be no credit of ₹20. So everybody in the chain wants a proper invoice, and that is how GST pushes trade out of the cash economy.",
      ],
    },
    {
      title: "CGST, SGST and IGST",
      body: [
        "If you buy in your own state, 18% shows as 9% for the centre and 9% for the state. If the seller is in another state, the bill shows 18% IGST. The centre collects it and passes a part to the state where you live. GST is a tax on where goods are used, and not on where they are made.",
      ],
    },
    {
      title: "Who has to register?",
      body: [
        {
          list: [
            "Sellers of goods with a yearly turnover above ₹40 lakh in most states, or ₹20 lakh in some.",
            "Service providers above ₹20 lakh, or ₹10 lakh in some special states.",
            "Many who sell to other states or through online marketplaces, whatever their size.",
          ],
        },
        "Small businesses can choose the composition scheme: a low flat rate on turnover, simple returns, no credits, and no GST charged to customers.",
      ],
    },
    {
      title: "Reading a restaurant bill",
      body: [
        "The food costs ₹1,000. GST in most restaurants is 5%, or ₹50. A service charge of 10% is not a tax. It goes to the restaurant, it is voluntary, and you may ask to have it taken off. Alcohol is outside GST and has its own state tax.",
      ],
    },
    {
      title: "Checking a bill",
      body: [
        {
          steps: [
            "Look for a 15-character GSTIN. Its first two digits are the state.",
            "Search for it on gst.gov.in. The name should match the shop.",
            "A shop in the composition scheme must write this on the bill and may not add GST.",
            "MRP includes GST. Nothing may be added.",
          ],
        },
      ],
    },
  ],
  story: {
    title: "September 2025: cheaper soap, cheaper cars",
    body: [
      "When GST began in July 2017 it replaced about 17 taxes. Lorries that had waited for hours at state borders could drive through. But it had four main rates, and people argued about whether a paratha is bread.",
      "On 22 September 2025 most goods moved to just two rates, 5% and 18%, with 40% for luxury and harmful goods. Soap, shampoo, toothpaste and packed snacks came down to 5%. Small cars dropped from 28% to 18%, and individual life and health insurance to nil.",
      "On a small car with a price of ₹5 lakh before tax, this change alone saved ₹50,000. Car showrooms had one of their best festive seasons, and many families had waited weeks for the date. A tax rate can move millions of decisions at once.",
    ],
  },
  watch: [
    "A shop registered for GST must print its GSTIN on the bill.",
    "A shop cannot add GST on top of the MRP, which already includes it.",
    "Small businesses in the composition scheme cannot charge GST separately.",
  ],
  faqs: [
    { question: "Are petrol and electricity under GST?", answer: "No. Petrol, diesel, alcohol for drinking and electricity are taxed separately, mostly by the states. That is why their prices differ so much between states." },
    { question: "Can I claim GST back as a customer?", answer: "No. Only registered businesses get credit, and only for business purchases." },
    { question: "What is an HSN code?", answer: "A number that classifies goods, so that everyone uses the same rate for the same thing. Services have SAC codes." },
  ],
  calculators: ["gst-calculator", "profit-margin-calculator"],
} satisfies Note;
