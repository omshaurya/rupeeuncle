// src/data/blogPosts/notes/what-is-equity.ts
var what_is_equity_default = {
	title: "What is equity?",
	definition: "Equity is the part of something you own after taking away what is owed on it. In a company, it is the owners’ share.",
	analogy: "Think of a pizza bought partly with a friend’s loan. Your equity is the slices left for you once the friend has been paid back.",
	how: "Assets minus debts equals equity. When a company earns profit and keeps it, equity grows. When it makes losses, equity shrinks. Lenders are paid first, and owners get whatever remains, which could be a lot or nothing.",
	types: [
		{
			name: "Shareholders’ equity",
			text: "What a company’s owners have left after all its debts."
		},
		{
			name: "Home equity",
			text: "The value of a home minus the loan still due on it."
		},
		{
			name: "Private equity",
			text: "Stakes in companies that are not listed on a stock exchange."
		},
		{
			name: "Sweat equity",
			text: "Ownership earned through work instead of cash."
		}
	],
	example: "A shop owns stock and equipment worth ₹20 lakh and owes the bank ₹8 lakh. Its equity is ₹12 lakh. If you own a quarter of the shop, your equity is ₹3 lakh.",
	sections: [
		{
			title: "Where the number comes from",
			body: [
				"Every business keeps a balance sheet. One side lists what it owns: cash, stock, machines, buildings and money customers have yet to pay. The other side lists where the money for all that came from. Some of it was borrowed. The rest belongs to the owners, and that part is equity.",
				"This is why equity is called a residual claim. It is not a pile of cash in a locker. It is whatever is left after everyone else has been paid, so it changes every time the business earns, spends, borrows or loses money.",
				{ table: [
					[
						"What happens",
						"Assets",
						"Debt",
						"Equity"
					],
					[
						"Owner puts in ₹5 lakh",
						"₹5 lakh",
						"Nil",
						"₹5 lakh"
					],
					[
						"Shop borrows ₹3 lakh for stock",
						"₹8 lakh",
						"₹3 lakh",
						"₹5 lakh"
					],
					[
						"Shop earns and keeps ₹1 lakh",
						"₹9 lakh",
						"₹3 lakh",
						"₹6 lakh"
					],
					[
						"Stock worth ₹2 lakh is spoiled",
						"₹7 lakh",
						"₹3 lakh",
						"₹4 lakh"
					]
				] },
				"Look at the last row. The loan did not shrink when the stock was spoiled. The whole loss fell on the owner."
			]
		},
		{
			title: "Book value and market value",
			body: ["The equity on the balance sheet is called book value. It is based mostly on what things cost in the past. Market value is what investors will pay today for the whole company, which is the share price multiplied by the number of shares.", "The two are rarely equal. A software company owns few machines, so its book value is small, but investors may pay many times that for its future profits. A struggling steel plant may trade below book value, because investors doubt that its old machines will earn much."]
		},
		{
			title: "Why debt makes equity swing",
			body: ["Suppose you buy a ₹50 lakh flat with ₹10 lakh of your own and a ₹40 lakh loan. If the price rises 10% to ₹55 lakh, your equity goes from ₹10 lakh to ₹15 lakh, a gain of 50%. If the price falls 10%, your equity drops to ₹5 lakh, a loss of 50%.", "The flat moved by 10% either way. Borrowing turned that into 50% on your own money. Companies work in the same way, which is why investors look at the debt-to-equity ratio before they buy."]
		}
	],
	story: {
		title: "Vodafone Idea: when a debt becomes equity",
		body: ["Vodafone Idea owed the Indian government large sums for spectrum and licence fees and struggled to pay. In 2023 part of what it owed was turned into shares, and the government became its largest shareholder with about a third of the company. A further conversion in 2025 raised that to about 49%.", "The company’s debt went down, which helped it survive. But new shares were created, so every existing shareholder now owned a smaller slice. This is called dilution. It shows both sides of equity: it does not have to be repaid, and it is paid for by the owners."]
	},
	watch: [
		"Equity has no guaranteed return.",
		"If a company closes, equity holders are paid last.",
		"High debt can wipe out equity quickly when business slows."
	],
	faqs: [
		{
			question: "Is equity the same as shares?",
			answer: "Shares are the units that a company’s equity is divided into. If a company has equity of ₹10 crore and 10 lakh shares, each share stands for ₹100 of book value. The market price can be higher or lower."
		},
		{
			question: "Can equity be negative?",
			answer: "Yes. If a company owes more than its assets are worth, its equity is below zero. Shareholders of a limited company do not have to pay the difference, but their shares may become worthless."
		},
		{
			question: "Why do people say equity gives higher returns than deposits?",
			answer: "Owners take the risk of being paid last, so over long periods they have usually been rewarded with more. It is a tendency, not a promise. Individual companies, and whole markets for years at a time, have done worse than deposits."
		}
	],
	calculators: ["net-worth-calculator", "roi-calculator"]
};
export { what_is_equity_default as default };
