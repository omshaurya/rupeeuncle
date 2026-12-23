// src/data/blogPosts/notes/ways-to-invest-in-gold.ts
var ways_to_invest_in_gold_default = {
	title: "What are the ways to invest in gold?",
	definition: "Gold is a metal people use to store value. You can hold it as jewellery and coins, or on paper through funds that track its price.",
	analogy: "Gold is the family’s fire extinguisher. It does nothing most days, but people are glad to have some when other things go wrong.",
	how: "Its price in India depends on the world price in dollars, the rupee and import duty. Gold earns nothing while you hold it. It often holds up when shares fall, though not always.",
	types: [
		{
			name: "Jewellery",
			text: "You pay making charges that you do not get back when you sell."
		},
		{
			name: "Coins and bars",
			text: "Lower charges. You have to store them safely."
		},
		{
			name: "Gold ETFs and funds",
			text: "Track the price with no storage. Easy to buy and sell."
		},
		{
			name: "Sovereign Gold Bonds",
			text: "Government bonds linked to gold. No new ones are being sold, but older ones trade on the exchange."
		}
	],
	example: "A chain contains gold worth ₹1,00,000. With 12% making charges and 3% GST on the total, you pay ₹1,15,360. Gold has to rise by more than 15% before you break even.",
	sections: [
		{
			title: "Compare the choices",
			body: [{ table: [
				[
					"",
					"Extra cost to buy",
					"Yearly cost",
					"Easy to sell?",
					"Best for"
				],
				[
					"Jewellery",
					"8% to 25% and GST",
					"Locker",
					"Yes, at a loss",
					"Wearing"
				],
				[
					"Coins and bars",
					"2% to 5% and GST",
					"Locker",
					"Fairly",
					"Gifts"
				],
				[
					"Gold ETF",
					"Small brokerage",
					"0.4% to 0.8%",
					"Any trading day",
					"Investing"
				],
				[
					"Gold fund",
					"None",
					"Slightly more than an ETF",
					"A few days",
					"A monthly SIP"
				],
				[
					"Sovereign Gold Bond",
					"Market price on the exchange",
					"None, and pays 2.5%",
					"Thin trading",
					"Holding to maturity"
				]
			] }]
		},
		{
			title: "What moves the price in India",
			body: ["The price in rupees has three parts: the world price in dollars, the dollar-rupee rate and import duty. If gold stays at the same price in dollars and the rupee weakens by 5%, gold in India costs 5% more.", "World prices tend to rise when interest rates after inflation are low, when central banks buy, and when people are afraid. They fall when safe bonds pay well, because gold pays nothing."]
		},
		{
			title: "Purity, hallmark and what you get back",
			body: [{ list: [
				"24 carat is almost pure and too soft for most jewellery. 22 carat is 91.6% gold and is marked 916. 18 carat is 75% and is marked 750.",
				"Each hallmarked piece has a six-character HUID code. You can check it in the BIS Care app.",
				"When you sell, you are paid for the gold content at that day’s buying price. Stones are usually left out.",
				"Keep the bill. It proves the purity, the cost and the date for tax."
			] }]
		},
		{
			title: "Tax when you sell",
			body: ["For jewellery, coins and gold funds, a gain after more than 24 months is long-term and taxed at 12.5%. For gold ETFs, which are listed, 12 months are enough. Before that, the gain is added to your income. Sovereign Gold Bonds are free of capital gains tax at maturity for those who bought them in the original issue. Since April 2026, those who bought them on the exchange, or who leave before the eight years are over, pay tax: 12.5% after 12 months, and the slab rate before."]
		}
	],
	story: {
		title: "The gold bond that returned 338%",
		body: [
			"In October 2017 the government sold Sovereign Gold Bonds at ₹2,866 a gram. Eight years later, on 16 October 2025, it repaid them at ₹12,567. That is a gain of about 338%, or 20.3% a year, plus 2.5% interest every year on the issue price.",
			"The buyers did very well. The government, which had not covered itself against a rise in gold, paid dearly and has stopped selling new bonds.",
			"Before you conclude that gold always does this, look at another period. From late 2012 to late 2018 the price of gold in rupees went almost nowhere. Six years with no income and no gain is also part of owning gold."
		],
		source: {
			name: "Business Standard",
			url: "https://www.business-standard.com/amp/finance/personal-finance/sgb-2017-18-series-iii-matures-with-338-returns-for-investors-125101700741_1.html"
		}
	},
	watch: [
		"Buy jewellery with the BIS hallmark and its six-character code.",
		"Digital gold sold in apps is not regulated by SEBI or the RBI.",
		"Many planners suggest keeping gold to a small part of your savings."
	],
	faqs: [
		{
			question: "How much gold should I have?",
			answer: "Many planners suggest 5% to 10% of your investments. Count the jewellery you would really be willing to sell."
		},
		{
			question: "Is digital gold safe?",
			answer: "The gold may be real and stored in a vault, but neither SEBI nor the RBI regulates the product. SEBI warned investors about this in 2025. A gold ETF gives you the same exposure under proper rules."
		},
		{
			question: "Is silver a better choice?",
			answer: "Silver is used in industry as well, for example in solar panels, so it swings more than gold. It can do better and worse. It is not a safer replacement."
		}
	],
	calculators: ["gold-loan-calculator", "gold-capital-gains-calculator"]
};
export { ways_to_invest_in_gold_default as default };
