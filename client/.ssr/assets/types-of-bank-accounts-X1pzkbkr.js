// src/data/blogPosts/notes/types-of-bank-accounts.ts
var types_of_bank_accounts_default = {
	title: "What are the types of bank accounts?",
	definition: "A bank account is a safe place for money with a record of everything that goes in and out. Different accounts suit daily spending, business payments and long-term saving.",
	analogy: "Accounts are like the containers in a kitchen. The jar by the stove is opened ten times a day, the tin on the shelf once a week, and the sealed box only at harvest.",
	how: "You open an account with KYC, usually PAN and Aadhaar. The bank gives you an account number and an IFSC code that identifies the branch. Savings accounts earn interest on the daily balance. Current accounts earn none but allow unlimited business use.",
	types: [
		{
			name: "Savings account",
			text: "For individuals. Earns modest interest, with limits on free cash use."
		},
		{
			name: "Current account",
			text: "For businesses. No interest, and many transactions."
		},
		{
			name: "Fixed and recurring deposits",
			text: "Money locked for a set time at a higher rate."
		},
		{
			name: "Salary account",
			text: "A savings account with no minimum balance while your salary arrives in it."
		}
	],
	example: "You keep ₹1,00,000 in a savings account at 2.5% and earn ₹2,500 in a year. If you keep ₹30,000 there and move ₹70,000 to a one-year FD at 6.5%, you earn about ₹750 + ₹4,662 = ₹5,412.",
	sections: [
		{
			title: "Which one do you need?",
			body: [{ table: [
				[
					"Your need",
					"Account",
					"Watch"
				],
				[
					"Daily spending",
					"Savings",
					"Minimum balance and fees"
				],
				[
					"Shop or company",
					"Current",
					"Monthly charges"
				],
				[
					"Emergency fund",
					"Savings plus sweep-in FD",
					"Interest lost on early withdrawal"
				],
				[
					"Goal in 1 to 5 years",
					"FD or RD",
					"Tax on interest"
				],
				[
					"No money for a minimum balance",
					"Basic savings account (BSBDA)",
					"Limits on withdrawals"
				],
				[
					"Money earned abroad",
					"NRE account",
					"For non-residents only"
				]
			] }]
		},
		{
			title: "Three accounts, one system",
			body: ["Many people find it easier to keep money apart. One account receives the salary and pays the fixed bills. A second, linked to UPI, gets a set amount every week for spending. If that one is ever misused, the loss is limited. A third, without a debit card, holds the emergency fund."]
		},
		{
			title: "NRE, NRO and FCNR",
			body: ["A person who moves abroad must convert a resident account. NRO holds income earned in India, such as rent. NRE holds money sent from abroad in rupees, and its interest is free of tax in India. FCNR holds foreign currency as a fixed deposit, so there is no exchange risk."]
		},
		{
			title: "Nominee and joint holders",
			body: ["A nominee receives the money when you die, and passes it to the legal heirs if they are different people. Without one, a family may need court papers. You can now name up to four nominees for a deposit account.", "For a joint account, “either or survivor” is the most practical choice for couples. Each can use it, and it continues if one dies."]
		}
	],
	story: {
		title: "Jan Dhan: an account for everyone",
		body: ["In August 2014 the government launched the Pradhan Mantri Jan Dhan Yojana to give every household a bank account without a minimum balance. More than 50 crore accounts have been opened since, over half of them by women.", "The accounts matter for a simple reason. Subsidies, pensions and wages can now go straight to a person, with nobody in the middle to take a share. During the 2020 lockdown the government sent money directly to about 20 crore women through these accounts. A bank account is the door to everything else: transfers, credit and insurance."]
	},
	watch: [
		"If your salary stops for a few months, a salary account can become an ordinary one with a minimum balance and charges.",
		"An account with no activity for two years becomes inoperative. After ten years the money moves to an RBI fund, and you can still claim it.",
		"Never lend your account to anyone. “Mule accounts” used by fraudsters can lead to police action against you."
	],
	faqs: [
		{
			question: "How many savings accounts should I have?",
			answer: "Two or three are enough for most people. More accounts mean more minimum balances, more passwords and more forgotten money."
		},
		{
			question: "Is interest on savings taxed?",
			answer: "Yes, at your slab rate. In the old regime up to ₹10,000 can be deducted, or ₹50,000 for people of 60 and above, including deposit interest."
		},
		{
			question: "How do I find an old account of a parent?",
			answer: "Use the RBI’s UDGAM website, which searches unclaimed deposits at many banks. Then visit the bank with proof of identity and relationship."
		}
	],
	calculators: [
		"savings-interest-calculator",
		"fd-calculator",
		"rd-calculator"
	]
};
export { types_of_bank_accounts_default as default };
