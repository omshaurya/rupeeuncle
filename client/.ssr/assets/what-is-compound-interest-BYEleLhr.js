// src/data/blogPosts/notes/what-is-compound-interest.ts
var what_is_compound_interest_default = {
	title: "What is compound interest?",
	definition: "Compound interest is interest on your money and on the interest it has already earned.",
	analogy: "A snowball rolling downhill picks up snow, and the bigger it gets the more it picks up with each turn. A long hill matters more than a big first snowball.",
	how: "Each time interest is added, the next round is worked out on the larger amount. The growth looks slow at first and steep later. Divide 72 by the yearly rate to estimate how many years money takes to double.",
	types: [
		{
			name: "Simple interest",
			text: "Only on the original amount. It grows in a straight line."
		},
		{
			name: "Compound interest",
			text: "On the total so far. It grows in a curve."
		},
		{
			name: "Compounding frequency",
			text: "How often interest is added. More often is slightly better for savers."
		},
		{
			name: "Compounding against you",
			text: "Unpaid card balances grow in the same way."
		}
	],
	example: "₹1,00,000 at 10% a year becomes ₹2,59,374 after 10 years and ₹6,72,750 after 20. The second ten years add ₹4,13,376, against ₹1,59,374 in the first ten.",
	sections: [
		{
			title: "The formula in plain words",
			body: [
				"Final amount = starting amount × (1 + rate)^years. The important part is the small number at the top. Rate and amount sit at the bottom. Time sits in the power, and that is why it matters most.",
				{ table: [
					[
						"₹1 lakh at",
						"10 years",
						"20 years",
						"30 years"
					],
					[
						"6%",
						"₹1.79 lakh",
						"₹3.21 lakh",
						"₹5.74 lakh"
					],
					[
						"9%",
						"₹2.37 lakh",
						"₹5.60 lakh",
						"₹13.27 lakh"
					],
					[
						"12%",
						"₹3.11 lakh",
						"₹9.65 lakh",
						"₹29.96 lakh"
					]
				] },
				"Going from 6% to 12% doubles the rate. After 30 years it does not double the money. It gives more than five times as much."
			]
		},
		{
			title: "The rule of 72",
			body: ["Divide 72 by the rate to get the years to double. At 6%, money doubles in about 12 years. At 12%, in about 6. It also works for inflation: at 6%, prices double in 12 years.", "Use it to check claims in your head. “Your money will double in 4 years” means 18% a year. Ask who is paying that, and why."]
		},
		{
			title: "Early beats large",
			body: ["Asha invests ₹5,000 a month from age 25 to 35 and then stops, leaving the money alone. Bharat starts at 35 and invests ₹5,000 a month until 60. At an assumed 10% a year, Asha puts in ₹6 lakh and has about ₹1.2 crore at 60. Bharat puts in ₹15 lakh and has about ₹67 lakh.", "Asha paid in less than half as much and ends with nearly twice the money. The first ten years did the work."]
		}
	],
	story: {
		title: "Warren Buffett’s quiet advantage",
		body: ["Warren Buffett bought his first share at the age of 11 and was still running his company in his nineties. He is among the richest people in the world, and more than nine-tenths of his fortune arrived after his 65th birthday.", "His yearly returns were excellent. Other investors have had better years, though. What nobody else did was to earn good returns for about eight decades without stopping and without being wiped out. Had he retired at 60, few people would know his name. His skill was the rate, and his secret was the time."]
	},
	watch: [
		"Starting early usually beats investing more later.",
		"Taking the interest out stops the compounding.",
		"Fees and tax compound too, against you."
	],
	faqs: [
		{
			question: "Does monthly compounding make a big difference?",
			answer: "A small one. ₹1 lakh at 8% for ten years becomes ₹2,15,892 with yearly compounding and ₹2,21,964 with monthly compounding."
		},
		{
			question: "Do shares have compound interest?",
			answer: "Not interest, but the same effect. Companies reinvest profit to earn more profit, and your gains stay invested. The rate changes every year and can be negative."
		},
		{
			question: "What breaks compounding?",
			answer: "Withdrawing early, high fees, tax paid every year, large losses and debt. A 50% loss undoes about seven years of growth at 10%."
		}
	],
	calculators: [
		"compound-interest-calculator",
		"sip-calculator",
		"simple-interest-calculator"
	]
};
export { what_is_compound_interest_default as default };
