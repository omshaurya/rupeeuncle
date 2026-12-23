// src/data/blogPosts/notes/what-is-an-nbfc.ts
var what_is_an_nbfc_default = {
	title: "What is an NBFC?",
	definition: "A non-banking financial company, or NBFC, lends money or finances purchases but is not a bank. It cannot offer savings accounts, and most NBFCs cannot take deposits from the public.",
	analogy: "A bank is a hospital with every department. An NBFC is a clinic that does a few things, often faster and closer to home, and sends you elsewhere for the rest.",
	how: "An NBFC borrows from banks, mutual funds and bond investors, and lends at a higher rate. Because it pays more for its money than a bank does, its loans usually cost more. In return it often serves people whom banks turn away.",
	types: [
		{
			name: "Vehicle and equipment finance",
			text: "Loans for trucks, tractors and two-wheelers."
		},
		{
			name: "Gold loan company",
			text: "Lends against jewellery, often within an hour."
		},
		{
			name: "Housing finance company",
			text: "Specialises in home loans."
		},
		{
			name: "Microfinance and digital lenders",
			text: "Small loans to groups or through apps."
		}
	],
	example: "An NBFC borrows ₹100 crore at 9% and lends it at 16%. It earns a gap of 7%, or ₹7 crore. Running costs take ₹3 crore, and 2% of loans are never repaid, which costs ₹2 crore. ₹2 crore is left. If bad loans rise to 5%, it makes a loss of ₹1 crore.",
	sections: [
		{
			title: "Bank or NBFC?",
			body: [{ table: [
				[
					"",
					"Bank",
					"NBFC"
				],
				[
					"Savings account",
					"Yes",
					"No"
				],
				[
					"Deposit insurance",
					"Up to ₹5 lakh",
					"None"
				],
				[
					"Source of money",
					"Mostly deposits, cheap",
					"Mostly borrowing, costlier"
				],
				[
					"Typical loan rate",
					"Lower",
					"Higher"
				],
				[
					"Paperwork and speed",
					"Slower, stricter",
					"Faster, more flexible"
				],
				[
					"Regulator",
					"RBI",
					"RBI"
				]
			] }]
		},
		{
			title: "Who should borrow from one?",
			body: ["If you have a steady salary and a good credit score, a bank will nearly always be cheaper. An NBFC makes sense if you have no formal income proof, need a used vehicle or a small shop loan, or need money today against gold.", "Ask three things: the APR with all fees, the charge for repaying early, and what happens if one EMI is late. Lenders regulated by the RBI must give you a key facts statement that shows the APR on one page."]
		},
		{
			title: "Gold loans in brief",
			body: ["You hand over jewellery and get a part of its value. The lender must test the gold in front of you and give a certificate. If you do not repay, it is auctioned after notice, and any surplus belongs to you.", "Many borrowers pay only interest for years and in the end lose the gold. Set a date by which you will repay, or sell a part of the jewellery and stay free of debt."]
		}
	],
	story: {
		title: "IL&FS: the day a AAA lender stopped paying",
		body: [
			"Infrastructure Leasing and Financial Services, or IL&FS, financed roads, tunnels and power plants. It had the top credit rating and about ₹91,000 crore of debt. In August and September 2018 it missed several repayments. In a matter of days its rating fell from the highest grade to default.",
			"It had borrowed for short periods and lent for twenty-year projects. When it could not renew the short loans, there was no cash. Mutual funds that held its paper lost money, and lenders became afraid of every NBFC. Car and truck sales suffered because buyers could not get loans.",
			"The trouble was a mismatch in time, the same one that brings down banks. A rating is an opinion that can change in a week."
		],
		source: {
			name: "Business Standard",
			url: "https://www.business-standard.com/amp/article/companies/how-il-fs-tripped-118092501323_1.html"
		}
	},
	watch: [
		"Check the lender’s name on the RBI’s list before you take a loan through an app.",
		"Deposits with an NBFC are not insured.",
		"Compare the APR with a bank’s offer. “0.9% a week” is about 47% a year."
	],
	faqs: [
		{
			question: "Is it safe to take a loan from an NBFC?",
			answer: "Yes, if it is registered with the RBI and you understand the cost. You owe them and not the other way round, so their failure is less of a danger to you."
		},
		{
			question: "Do NBFC loans affect my credit score?",
			answer: "Yes. They report to the same credit bureaus as banks."
		},
		{
			question: "Can recovery agents threaten me?",
			answer: "No. They may not abuse you, call at odd hours or contact your friends. Keep records, and complain to the lender and then to the RBI Ombudsman."
		}
	],
	calculators: [
		"gold-loan-calculator",
		"personal-loan-calculator",
		"flat-vs-reducing-rate-calculator"
	]
};
export { what_is_an_nbfc_default as default };
