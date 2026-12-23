// src/data/blogPosts/notes/what-is-market-capitalisation.ts
var what_is_market_capitalisation_default = {
	title: "What is market capitalisation?",
	definition: "Market capitalisation, or market cap, is what the stock market says a whole company is worth. It is the share price multiplied by the number of shares.",
	analogy: "The price of one slice tells you nothing about the size of the pizza. Market cap is the price of a slice multiplied by the number of slices.",
	how: "Because prices change all day, so does market cap. In India, the industry body AMFI ranks companies twice a year. The largest 100 are large-cap, the next 150 are mid-cap, and all the others are small-cap.",
	types: [
		{
			name: "Large-cap",
			text: "The top 100 companies. Well known, widely studied and steadier."
		},
		{
			name: "Mid-cap",
			text: "Ranks 101 to 250. More room to grow, with bigger swings."
		},
		{
			name: "Small-cap",
			text: "Rank 251 and below. Large gains and large losses, and harder to sell quickly."
		},
		{
			name: "Free-float market cap",
			text: "Counts only shares the public can trade, leaving out what promoters hold."
		}
	],
	example: "Company A has 10 crore shares at ₹2,000, so its market cap is ₹20,000 crore. Company B has 200 crore shares at ₹250, so its market cap is ₹50,000 crore. B is the larger company although its share price is one-eighth of A’s.",
	sections: [
		{
			title: "Why size changes the risk",
			body: ["A large company usually sells many products to many customers, can borrow cheaply, and is followed by dozens of analysts. Bad news is quickly known and is rarely fatal.", "A small company may depend on one factory or two customers. Few people study it, so its price may be badly wrong in either direction. If you want to sell ₹5 lakh of a share that trades only ₹10 lakh a day, your own order will push the price down."]
		},
		{
			title: "From market cap to enterprise value",
			body: [
				"If you bought a whole company you would also take on its debt, and you would get its cash. Enterprise value counts both: market cap, plus debt, minus cash.",
				{ table: [
					[
						"",
						"Company X",
						"Company Y"
					],
					[
						"Market cap",
						"₹1,000 crore",
						"₹1,000 crore"
					],
					[
						"Debt",
						"₹600 crore",
						"₹50 crore"
					],
					[
						"Cash",
						"₹100 crore",
						"₹250 crore"
					],
					[
						"Enterprise value",
						"₹1,500 crore",
						"₹800 crore"
					]
				] },
				"The market gives both the same market cap, but X really costs nearly twice as much as Y. If both earn the same operating profit, Y is much cheaper."
			]
		},
		{
			title: "How to use it in your own plan",
			body: ["There is no perfect mix. A cautious investor might hold mostly large companies through an index fund. Someone with 15 years ahead might add mid and small companies, perhaps up to a third of their shares.", "What hurts people is timing. Small-cap funds attract the most money after they have already risen a lot. Choose your mix once, and bring it back to that mix once a year."]
		}
	],
	story: {
		title: "Reliance crosses ₹20 lakh crore",
		body: ["In February 2024 Reliance Industries became the first Indian company with a market cap above ₹20 lakh crore. It had about 676 crore shares, so it needed a price of roughly ₹2,957 a share to reach that mark.", "Later that year it gave a 1:1 bonus. The number of shares doubled and the price halved, and the market cap stayed where it was. Anyone who thought the share had “crashed” by half had looked at the slice and not at the pizza."]
	},
	watch: [
		"A company’s market cap is not cash in its bank. It is an opinion about its future.",
		"Small companies can fall 50% or more in a bad year and take years to recover.",
		"Market cap ignores debt. Two companies with the same market cap can owe very different amounts."
	],
	faqs: [
		{
			question: "Is a large-cap share always safe?",
			answer: "No. Several companies that were once among India’s largest have collapsed or been overtaken. Large means steadier on average, not safe."
		},
		{
			question: "What is a mega-cap or a micro-cap?",
			answer: "These are informal words for the very largest and the very smallest companies. SEBI’s fund rules use only large, mid and small."
		},
		{
			question: "Why did a company move from mid-cap to large-cap?",
			answer: "The list is redrawn every six months by average market cap. A company moves up when its value grows faster than others near the line."
		}
	],
	calculators: ["cagr-calculator", "business-valuation-calculator"]
};
export { what_is_market_capitalisation_default as default };
