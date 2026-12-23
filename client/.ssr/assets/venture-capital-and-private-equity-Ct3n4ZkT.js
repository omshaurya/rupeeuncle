// src/data/blogPosts/notes/venture-capital-and-private-equity.ts
var venture_capital_and_private_equity_default = {
	title: "What are venture capital and private equity?",
	definition: "Both buy stakes in companies that are not listed. Venture capital backs young companies that may grow fast. Private equity usually buys larger, established ones.",
	analogy: "Venture capital plants a hundred seeds, hoping one becomes a banyan. Private equity buys a tired orchard, fixes the watering and sells it for more.",
	how: "A firm raises money from large investors, buys stakes, and sells them after some years through an IPO or to another buyer. It keeps a yearly fee and a share of the profit. Founders give up part of the ownership in return for the money.",
	types: [
		{
			name: "Angel and seed",
			text: "First money, often from individuals."
		},
		{
			name: "Series A, B and later",
			text: "Bigger rounds as the company proves itself."
		},
		{
			name: "Growth equity",
			text: "Money for a company that already earns, to expand."
		},
		{
			name: "Buyout",
			text: "Buying the whole company, often with borrowed money."
		}
	],
	example: "Investors put ₹2 crore into a startup valued at ₹8 crore before the money arrives. It is then worth ₹10 crore, and they own 20%. A founder who had 100% now has 80% of a better-funded company.",
	sections: [
		{
			title: "The life of a startup in rounds",
			body: [{ table: [
				[
					"Round",
					"Typical amount in India",
					"What it must show"
				],
				[
					"Friends and family",
					"₹5 lakh to ₹50 lakh",
					"An idea and people who believe in you"
				],
				[
					"Angel or seed",
					"₹50 lakh to ₹10 crore",
					"A product and first users"
				],
				[
					"Series A",
					"₹20 crore to ₹100 crore",
					"Customers who pay and come back"
				],
				[
					"Series B and C",
					"₹100 crore to ₹700 crore",
					"Fast growth at a sensible cost"
				],
				[
					"Growth, then IPO or sale",
					"More",
					"A path to profit"
				]
			] }]
		},
		{
			title: "What happens to the founders’ share",
			body: [{ table: [
				[
					"After",
					"Founders",
					"Investors",
					"Staff options"
				],
				[
					"Start",
					"90%",
					"Nil",
					"10%"
				],
				[
					"Seed, sells 15%",
					"76.5%",
					"15%",
					"8.5%"
				],
				[
					"Series A, sells 20%",
					"61.2%",
					"32%",
					"6.8%"
				],
				[
					"Series B, sells 15%",
					"52.0%",
					"42.2%",
					"5.8%"
				]
			] }, "The founders’ part has shrunk from 90% to 52%, but of something that may be a hundred times larger. Dilution is fine if the value grows faster than the share shrinks."]
		},
		{
			title: "Terms that matter more than valuation",
			body: [{ list: [
				"Liquidation preference: investors get their money back first. With ₹20 crore invested and a sale at ₹25 crore, only ₹5 crore remains for the rest.",
				"Anti-dilution: if the next round is cheaper, the early investor gets extra shares.",
				"Board seats and vetoes: who can say no to a sale or a new hire?",
				"Vesting: founders earn their own shares over four years or so, in case one leaves."
			] }]
		},
		{
			title: "How a private equity buyout earns money",
			body: ["A fund buys a company for ₹1,000 crore with ₹400 crore of its own and ₹600 crore borrowed. Over five years the company’s cash pays the loan down to ₹300 crore, and better management lifts the value to ₹1,500 crore. The fund sells and keeps ₹1,200 crore. Its ₹400 crore has tripled, about 24.6% a year.", "If the value had fallen to ₹700 crore, the fund would get back ₹400 crore after paying ₹300 crore of debt: no gain in five years. At ₹300 crore it would lose everything. The debt works in both directions."]
		},
		{
			title: "The power law",
			body: ["A venture fund may put money in 30 companies. Perhaps 15 fail, 10 return the money or a little more, 4 do well, and one returns 50 times. That one pays for all the rest. This is why such investors look only for ideas that could become huge, and say no to many solid small businesses. Being refused by them does not mean that yours is bad."]
		}
	],
	story: {
		title: "Flipkart: from two rooms to $16 billion",
		body: [
			"Sachin and Binny Bansal began Flipkart in Bengaluru in 2007 as an online bookshop, with about ₹4 lakh of savings. In 2009 the venture firm Accel put in around $1 million. Others followed, among them Tiger Global and SoftBank, and the company lost money for years while it built warehouses and let people pay in cash at the door.",
			"In May 2018 Walmart agreed to pay about $16 billion for roughly 77% of the company. Accel’s early stake was worth a fortune, although it had been diluted many times.",
			"For each Flipkart there are hundreds of online shops from those years whose names nobody remembers. Snapdeal, once valued in the billions as well, was almost sold to Flipkart for less than a sixth of that in 2017."
		],
		source: {
			name: "Walmart’s filing with the US regulator",
			url: "https://www.sec.gov/Archives/edgar/data/0000104169/000010416918000038/exhibit991-592018.htm"
		}
	},
	watch: [
		"Most startups fail, so most of these bets lose money.",
		"The money can be locked up for many years.",
		"Founders should read the terms on control and payouts, not only the valuation."
	],
	faqs: [
		{
			question: "Can I invest in startups?",
			answer: "Through angel funds and AIFs, if you meet the wealth conditions. Treat the money as gone for ten years, and spread it over many companies."
		},
		{
			question: "What is a unicorn?",
			answer: "A private company valued at $1 billion or more. It is a price from the last round, and not money in the bank."
		},
		{
			question: "What is bootstrapping?",
			answer: "Growing with your own money and income from customers. Zerodha and Zoho became large without venture capital."
		}
	],
	calculators: ["business-valuation-calculator", "break-even-calculator"]
};
export { venture_capital_and_private_equity_default as default };
