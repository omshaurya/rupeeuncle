import type { Note } from "../../../types/blog";

export default {
  title: "What are stocks and shares?",
  definition: "A share is one small unit of ownership in a company. “Stocks” is the everyday word for shares in general.",
  analogy: "A company is like a mango orchard split into equal plots. Own a plot and you get your share of each harvest, and the plot itself can become more valuable.",
  how: "Shares of listed companies are bought and sold on the NSE and BSE through a broker, and held in a demat account. In India a trade normally settles one working day later. The price moves with what buyers and sellers think the company will earn.",
  types: [
    { name: "Common shares", text: "Give you a vote and a share of any dividends." },
    { name: "Preference shares", text: "Get dividends first, but usually have no vote." },
    { name: "Large, mid and small cap", text: "Groups by company size. Smaller companies tend to swing more." },
    { name: "Growth and value", text: "Growth companies are priced for fast expansion. Value companies look cheap against what they earn." },
  ],
  example: "A company is split into 1,00,000 shares and you hold 100, so you own 0.1% of it. You paid ₹500 a share. If the price rises to ₹575, your ₹50,000 becomes ₹57,500, a gain of 15%.",
  sections: [
    {
      title: "What you get when you own a share",
      body: [
        "A share gives you a set of rights. You can vote on major decisions, receive any dividend that is declared, be offered new shares in a rights issue, and get your part of whatever is left if the company is closed and its debts are paid.",
        "You do not get a say in daily decisions, and you do not owe the company’s debts. The most you can lose is what you paid. That limit is what “limited” means in a company’s name.",
      ],
    },
    {
      title: "The two ways a share makes money",
      body: [
        "The first is a rise in price. Over many years this follows profit. If a company earns ₹20 a share today and ₹60 a share in ten years, and investors still pay the same multiple of profit, the price will have tripled.",
        "The second is dividends. A mature company that cannot use all its cash pays some to shareholders. When these are reinvested they buy more shares, which then earn dividends of their own.",
        "In the short run, price moves for a third reason: mood. Investors may pay 30 times profit in a cheerful year and 15 times in a gloomy one, even though the business has hardly changed.",
      ],
    },
    {
      title: "What moves the price from day to day",
      body: [
        {
          list: [
            "Results that are better or worse than people expected. Good results can still push a price down if people hoped for more.",
            "Interest rates. When deposits pay more, investors want a lower price for taking risk.",
            "News about the industry, such as a new tax, a ban or a cheaper rival.",
            "Large investors buying or selling, including foreign funds and mutual funds.",
            "Rumours. These fade, but they can cause sharp moves first.",
          ],
        },
      ],
    },
  ],
  story: {
    title: "Infosys: one share became 512",
    body: [
      "Infosys listed in June 1993 and opened at ₹145 a share. Over the next 25 years it gave bonus shares and split its shares several times. Someone who bought one share and never sold had 512 of them by June 2018.",
      "It is a famous result, and it needs a warning. Dozens of technology companies listed in the same decade, and many no longer exist. We hear about Infosys because it survived. Nobody could be sure in 1993 which one it would be, and that is the best argument for owning many companies instead of one.",
    ],
    source: { name: "Deccan Herald", url: "https://www.deccanherald.com/business/investors-make-merry-infy-completes-25-years-listing-674950.html" },
  },
  watch: [
    "One company can fail. Spread your money across several.",
    "A low price per share does not mean a share is cheap.",
    "Ignore tips from chat groups. Check whether an adviser is registered with SEBI.",
  ],
  faqs: [
    { question: "How much money do I need to start?", answer: "The price of one share and an account with a broker. Many good companies trade below ₹1,000 a share. An index fund lets you begin with even less and owns dozens of companies at once." },
    { question: "Is a ₹50 share cheaper than a ₹5,000 share?", answer: "Not in any useful sense. A company can be split into a few expensive shares or many cheap ones. Compare the price with the profit per share instead." },
    { question: "What happens to my shares if my broker closes?", answer: "Your shares are held in your own demat account at a depository, CDSL or NSDL, and not by the broker. You can move them to another broker. Check your depository statements now and then." },
  ],
  calculators: ["stock-average-calculator", "brokerage-calculator", "cagr-calculator"],
} satisfies Note;
