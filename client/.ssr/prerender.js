import { Link, NavLink, Outlet, Route, Routes, StaticRouter, useLocation, useNavigate } from "react-router-dom";
import { Suspense, createContext, lazy, useCallback, useContext, useEffect, useId, useMemo, useRef, useState } from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { ArrowRight, ChevronDown, Menu, Moon, Search, Sun, X } from "lucide-react";
// src/components/brand/Logo.tsx
/** The uncle on a coin: spectacles and a moustache. */
function UncleMark({ className }) {
	return /* @__PURE__ */ jsxs("svg", {
		viewBox: "0 0 64 64",
		className,
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ jsx("circle", {
				cx: "32",
				cy: "32",
				r: "31",
				fill: "#f9b417"
			}),
			/* @__PURE__ */ jsxs("g", {
				fill: "none",
				stroke: "#261310",
				strokeWidth: "4",
				strokeLinecap: "round",
				children: [
					/* @__PURE__ */ jsx("circle", {
						cx: "20.5",
						cy: "25",
						r: "8.5"
					}),
					/* @__PURE__ */ jsx("circle", {
						cx: "43.5",
						cy: "25",
						r: "8.5"
					}),
					/* @__PURE__ */ jsx("path", { d: "M29 24q3-2.6 6 0" })
				]
			}),
			/* @__PURE__ */ jsx("path", {
				fill: "#261310",
				d: "M32 41.5c-3.2-4.6-9.4-5-13-1.4-2.4 2.4-5.4 3-8.6 1.2 2 6.600 7.800 9.700 13.300 8.500 3.700-.8 6.600-2.800 8.300-5.600 1.700 2.800 4.600 4.800 8.300 5.600 5.500 1.200 11.300-1.900 13.300-8.500-3.200 1.800-6.200 1.200-8.600-1.200-3.600-3.600-9.800-3.200-13 1.400Z"
			})
		]
	});
}
function Logo() {
	return /* @__PURE__ */ jsxs("span", {
		className: "flex items-center gap-2.5",
		children: [/* @__PURE__ */ jsx(UncleMark, { className: "logo-mark size-9" }), /* @__PURE__ */ jsx("span", {
			className: "text-xl font-extrabold tracking-[-0.035em]",
			children: "RupeeUncle"
		})]
	});
}
// src/utils/analytics.ts
function track(event, item) {
	window.gtag?.("event", event, {
		item_id: item,
		page_location: location.origin + location.pathname
	});
}
// src/components/search/IntelligentSearchBar.tsx
function IntelligentSearchBar({ shortcut = false, placeholder = "Search calculators and blog", autoFocus = false, onSelect }) {
	const [query, setQuery] = useState("");
	const [search, setSearch] = useState(null);
	const loadSearch = () => {
		if (!search) import("./assets/search-Deh-k1Qz.js").then((module) => setSearch({ run: module.searchSite })).catch(() => {});
	};
	const results = search?.run(query) ?? [];
	const listId = useId();
	const [isOpen, setIsOpen] = useState(false);
	const [activeIndex, setActiveIndex] = useState(-1);
	const containerRef = useRef(null);
	const navigate = useNavigate();
	useEffect(() => {
		if (!shortcut) return;
		function focusSearch(event) {
			if (event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey && !(event.target instanceof HTMLElement && event.target.closest("input,textarea,select,[contenteditable]"))) {
				event.preventDefault();
				containerRef.current?.querySelector("input")?.focus();
			}
		}
		document.addEventListener("keydown", focusSearch);
		return () => document.removeEventListener("keydown", focusSearch);
	}, [shortcut]);
	useEffect(() => {
		if (activeIndex >= 0) document.getElementById(listId + activeIndex)?.scrollIntoView({ block: "nearest" });
	}, [activeIndex, listId]);
	useEffect(() => {
		function handleClickOutside(e) {
			if (containerRef.current && !containerRef.current.contains(e.target)) setIsOpen(false);
		}
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);
	function goTo(href) {
		setIsOpen(false);
		setQuery("");
		track("search_result_selected", href);
		onSelect?.();
		navigate(href);
	}
	function handleKeyDown(e) {
		if (e.key === "Escape") setIsOpen(false);
		if (!isOpen || results.length === 0) return;
		if (e.key === "ArrowDown") {
			e.preventDefault();
			setActiveIndex((i) => Math.min(i + 1, results.length - 1));
		} else if (e.key === "ArrowUp") {
			e.preventDefault();
			setActiveIndex((i) => Math.max(i - 1, 0));
		} else if (e.key === "Enter") {
			e.preventDefault();
			goTo(results[Math.max(0, activeIndex)].href);
		}
	}
	return /* @__PURE__ */ jsxs("div", {
		ref: containerRef,
		className: "relative w-full",
		onBlur: (e) => {
			if (!e.currentTarget.contains(e.relatedTarget)) setIsOpen(false);
		},
		children: [
			/* @__PURE__ */ jsx(Search, {
				size: 18,
				className: "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
			}),
			/* @__PURE__ */ jsx("input", {
				type: "text",
				value: query,
				autoFocus,
				onChange: (e) => {
					setQuery(e.target.value);
					setActiveIndex(-1);
					setIsOpen(!!e.target.value.trim());
				},
				onFocus: () => {
					loadSearch();
					if (query.trim()) setIsOpen(true);
				},
				onKeyDown: handleKeyDown,
				placeholder,
				className: "h-11 w-full rounded border border-muted bg-sheet pl-10 pr-3 text-base placeholder:text-muted",
				"aria-label": "Search calculators and articles",
				"aria-expanded": isOpen,
				role: "combobox",
				"aria-autocomplete": "list",
				"aria-controls": isOpen && results.length ? listId : void 0,
				"aria-activedescendant": isOpen && activeIndex >= 0 ? listId + activeIndex : void 0
			}),
			isOpen && search && /* @__PURE__ */ jsx("div", {
				className: "absolute right-0 top-full z-50 mt-2 w-full overflow-hidden rounded border border-ink bg-sheet lg:w-[26rem]",
				children: results.length === 0 ? /* @__PURE__ */ jsxs("p", {
					className: "px-4 py-5 text-muted",
					children: [
						"Nothing matches “",
						query,
						"”. Try a shorter word, such as “loan”."
					]
				}) : /* @__PURE__ */ jsx("ul", {
					role: "listbox",
					id: listId,
					"aria-label": "Search results",
					className: "max-h-[60vh] overflow-y-auto",
					children: results.map((r, i) => /* @__PURE__ */ jsx("li", {
						role: "presentation",
						className: "border-b border-rule last:border-0",
						children: /* @__PURE__ */ jsxs("button", {
							id: listId + i,
							role: "option",
							tabIndex: -1,
							"aria-selected": activeIndex === i,
							onClick: () => goTo(r.href),
							onMouseEnter: () => setActiveIndex(i),
							className: `block w-full px-4 py-3 text-left ${activeIndex === i ? "bg-brand text-on-brand" : ""}`,
							children: [/* @__PURE__ */ jsx("span", {
								className: "block font-semibold",
								children: r.title
							}), /* @__PURE__ */ jsx("span", {
								className: `block text-sm ${activeIndex === i ? "" : "text-muted"}`,
								children: r.type === "calculator" ? r.categoryName : "Blog"
							})]
						})
					}, r.href))
				})
			})
		]
	});
}
// src/data/calculatorConfigs/moreConfigs.ts
/** Later additions to the calculators in sampleConfigs.ts, which merges them in. */
var moreConfigs = [
	{
		slug: "inflation-calculator",
		name: "Inflation Calculator",
		shortDescription: "See what today’s prices could become, and what your cash will still buy.",
		longDescription: "Prices rise a little each year, and the rises compound. This calculator shows the future cost of something you pay for today, and how much buying power the same amount of cash loses if it earns nothing.",
		formulaKey: "inflation",
		inputs: [
			{
				key: "amountToday",
				label: "Cost today",
				type: "currency",
				defaultValue: 5e4,
				min: 100,
				max: 1e8,
				step: 500,
				unit: "₹"
			},
			{
				key: "inflationRate",
				label: "Yearly inflation",
				type: "percent",
				defaultValue: 6,
				min: .5,
				max: 20,
				step: .1,
				unit: "%",
				helpText: "Your own costs can rise faster than the official figure. School fees and medical bills often do."
			},
			{
				key: "years",
				label: "Years from now",
				type: "years",
				defaultValue: 15,
				min: 1,
				max: 50,
				step: 1,
				unit: "yrs"
			}
		],
		outputs: [
			{
				key: "futureCost",
				label: "Future cost",
				unit: "₹",
				highlight: true
			},
			{
				key: "extraCost",
				label: "Added by inflation",
				unit: "₹"
			},
			{
				key: "buyingPower",
				label: "What this amount of cash will buy",
				unit: "₹"
			}
		],
		chartTypes: [
			"line",
			"pie",
			"bar"
		],
		generatesYearlyTable: true,
		icon: "trending-up",
		faqs: [{
			question: "What inflation rate should I use?",
			answer: "The RBI aims for 4% consumer price inflation, within a band of 2% to 6%. Many people plan with 5% to 7% to leave some room."
		}, {
			question: "How do I beat inflation?",
			answer: "Your savings need to earn more than inflation after tax. If prices rise 6% and a deposit pays 5% after tax, you lose about 1% of buying power a year."
		}],
		category: {
			name: "Personal Finance",
			slug: "personal-finance"
		}
	},
	{
		slug: "retirement-calculator",
		name: "Retirement Calculator",
		shortDescription: "Find the savings you need to retire, and the monthly investment that gets you there.",
		longDescription: "This calculator raises your current monthly expenses with inflation up to retirement, works out the savings that can pay for the years after it, and then finds the monthly investment needed. It takes into account what you have already saved.",
		formulaKey: "retirement",
		inputs: [
			{
				key: "currentAge",
				label: "Your age",
				type: "years",
				defaultValue: 30,
				min: 18,
				max: 64,
				step: 1,
				unit: "yrs"
			},
			{
				key: "retirementAge",
				label: "Retirement age",
				type: "years",
				defaultValue: 60,
				min: 40,
				max: 75,
				step: 1,
				unit: "yrs"
			},
			{
				key: "lifeExpectancy",
				label: "Plan until age",
				type: "years",
				defaultValue: 85,
				min: 65,
				max: 100,
				step: 1,
				unit: "yrs",
				helpText: "Planning for a longer life is safer than running out."
			},
			{
				key: "monthlyExpenses",
				label: "Monthly expenses today",
				type: "currency",
				defaultValue: 5e4,
				min: 5e3,
				max: 1e6,
				step: 1e3,
				unit: "₹",
				helpText: "Leave out costs that will have ended by then, such as a home loan EMI."
			},
			{
				key: "inflationRate",
				label: "Yearly inflation",
				type: "percent",
				defaultValue: 6,
				min: 1,
				max: 12,
				step: .5,
				unit: "%"
			},
			{
				key: "currentSavings",
				label: "Already saved for retirement",
				type: "currency",
				defaultValue: 5e5,
				min: 0,
				max: 1e8,
				step: 1e4,
				unit: "₹",
				helpText: "Include EPF, PPF and NPS."
			},
			{
				key: "returnBefore",
				label: "Return before retirement",
				type: "percent",
				defaultValue: 11,
				min: 1,
				max: 15,
				step: .5,
				unit: "%"
			},
			{
				key: "returnAfter",
				label: "Return after retirement",
				type: "percent",
				defaultValue: 7,
				min: 1,
				max: 12,
				step: .5,
				unit: "%"
			}
		],
		outputs: [
			{
				key: "corpusNeeded",
				label: "Savings needed at retirement",
				unit: "₹",
				highlight: true
			},
			{
				key: "monthlyInvestment",
				label: "Invest every month",
				unit: "₹"
			},
			{
				key: "monthlyExpensesAtRetirement",
				label: "Monthly expenses at retirement",
				unit: "₹"
			},
			{
				key: "savingsAtRetirement",
				label: "What today’s savings become",
				unit: "₹"
			}
		],
		chartTypes: [
			"line",
			"pie",
			"bar"
		],
		generatesYearlyTable: true,
		icon: "target",
		faqs: [{
			question: "How is this different from the FIRE calculator?",
			answer: "The FIRE calculator uses a multiple of your yearly expenses. This one plans for a set number of years and lets you use different returns before and after you retire."
		}, {
			question: "What return should I assume after retirement?",
			answer: "Most people hold safer investments once they stop earning, so use a lower figure than before. A return close to inflation is a cautious choice."
		}],
		category: {
			name: "Personal Finance",
			slug: "personal-finance"
		}
	},
	{
		slug: "rent-vs-buy-calculator",
		name: "Rent vs Buy Calculator",
		shortDescription: "Compare owning a home with renting one and investing the difference.",
		longDescription: "Both sides start with the same cash and spend the same each month. The buyer pays the EMI and upkeep. The renter pays rent and invests the down payment and whatever is left over. The result is what each would own at the end.",
		formulaKey: "rentVsBuy",
		inputs: [
			{
				key: "homePrice",
				label: "Home price",
				type: "currency",
				defaultValue: 75e5,
				min: 5e5,
				max: 2e8,
				step: 1e5,
				unit: "₹"
			},
			{
				key: "downPaymentPercent",
				label: "Down payment",
				type: "percent",
				defaultValue: 20,
				min: 10,
				max: 90,
				step: 5,
				unit: "%"
			},
			{
				key: "purchaseCostPercent",
				label: "Stamp duty, registration and fees",
				type: "percent",
				defaultValue: 7,
				min: 0,
				max: 15,
				step: .5,
				unit: "%",
				helpText: "This varies by state and by buyer. Check your state’s current rate."
			},
			{
				key: "loanRate",
				label: "Home loan rate",
				type: "percent",
				defaultValue: 8.5,
				min: 5,
				max: 15,
				step: .1,
				unit: "%"
			},
			{
				key: "loanYears",
				label: "Loan tenure",
				type: "years",
				defaultValue: 20,
				min: 1,
				max: 30,
				step: 1,
				unit: "yrs"
			},
			{
				key: "monthlyRent",
				label: "Rent for a similar home",
				type: "currency",
				defaultValue: 22e3,
				min: 1e3,
				max: 1e6,
				step: 500,
				unit: "₹"
			},
			{
				key: "rentIncrease",
				label: "Rent increase each year",
				type: "percent",
				defaultValue: 6,
				min: 0,
				max: 15,
				step: .5,
				unit: "%"
			},
			{
				key: "homeGrowth",
				label: "Home price growth each year",
				type: "percent",
				defaultValue: 5,
				min: 0,
				max: 15,
				step: .5,
				unit: "%"
			},
			{
				key: "upkeepPercent",
				label: "Yearly upkeep, as a share of home value",
				type: "percent",
				defaultValue: 1,
				min: 0,
				max: 3,
				step: .1,
				unit: "%",
				helpText: "Repairs, property tax and society charges."
			},
			{
				key: "investmentReturn",
				label: "Return on investments",
				type: "percent",
				defaultValue: 10,
				min: 1,
				max: 15,
				step: .5,
				unit: "%"
			},
			{
				key: "years",
				label: "Compare after",
				type: "years",
				defaultValue: 15,
				min: 1,
				max: 30,
				step: 1,
				unit: "yrs"
			}
		],
		outputs: [
			{
				key: "buyingAhead",
				label: "Buying is ahead by",
				unit: "₹",
				highlight: true
			},
			{
				key: "buyerWealth",
				label: "Buyer owns",
				unit: "₹"
			},
			{
				key: "renterWealth",
				label: "Renter owns",
				unit: "₹"
			},
			{
				key: "breakEvenYear",
				label: "Buying first pulls ahead"
			},
			{
				key: "emi",
				label: "Home loan EMI",
				unit: "₹"
			},
			{
				key: "upfrontCash",
				label: "Cash needed to buy",
				unit: "₹"
			}
		],
		chartTypes: ["line"],
		generatesYearlyTable: true,
		icon: "home",
		faqs: [
			{
				question: "What does a negative result mean?",
				answer: "Renting and investing the difference leaves you with more money than buying over the period you chose."
			},
			{
				question: "Why does the renter have to invest?",
				answer: "The renter keeps the down payment and usually pays less each month. If that money is spent rather than invested, buying will look much better than it does here."
			},
			{
				question: "What does this leave out?",
				answer: "Income tax benefits, capital gains tax, selling costs, and the value you place on owning your home or being free to move."
			}
		],
		category: {
			name: "Personal Finance",
			slug: "personal-finance"
		}
	},
	{
		slug: "compound-interest-calculator",
		name: "Compound Interest Calculator",
		shortDescription: "See how money grows when interest is added yearly, quarterly, monthly or daily.",
		longDescription: "Compound interest is interest on your money and on the interest it has already earned. The more often it is added, the faster the balance grows. The result also shows how much more you get than with simple interest.",
		formulaKey: "compoundInterest",
		inputs: [
			{
				key: "principal",
				label: "Amount",
				type: "currency",
				defaultValue: 1e5,
				min: 1e3,
				max: 1e8,
				step: 1e3,
				unit: "₹"
			},
			{
				key: "annualInterestRate",
				label: "Yearly interest rate",
				type: "percent",
				defaultValue: 8,
				min: .5,
				max: 30,
				step: .1,
				unit: "%"
			},
			{
				key: "years",
				label: "Time",
				type: "years",
				defaultValue: 10,
				min: 1,
				max: 40,
				step: 1,
				unit: "yrs"
			},
			{
				key: "frequency",
				label: "Interest is added",
				type: "select",
				defaultValue: 4,
				options: [
					{
						label: "Once a year",
						value: 1
					},
					{
						label: "Twice a year",
						value: 2
					},
					{
						label: "Every quarter",
						value: 4
					},
					{
						label: "Every month",
						value: 12
					},
					{
						label: "Every day",
						value: 365
					}
				]
			}
		],
		outputs: [
			{
				key: "totalAmount",
				label: "Final amount",
				unit: "₹",
				highlight: true
			},
			{
				key: "totalInterest",
				label: "Interest earned",
				unit: "₹"
			},
			{
				key: "extraOverSimple",
				label: "More than simple interest",
				unit: "₹"
			},
			{
				key: "effectiveRate",
				label: "Effective yearly rate",
				unit: "%"
			}
		],
		chartTypes: [
			"line",
			"pie",
			"bar"
		],
		generatesYearlyTable: true,
		icon: "trending-up",
		faqs: [{
			question: "What is the Rule of 72?",
			answer: "Divide 72 by the yearly rate to estimate how many years money takes to double. At 8%, that is about nine years."
		}, {
			question: "Does it matter how often interest is added?",
			answer: "A little. At 8%, adding interest every day instead of once a year raises the effective rate from 8% to about 8.33%."
		}],
		category: {
			name: "Investment",
			slug: "investment"
		}
	},
	{
		slug: "stock-average-calculator",
		name: "Stock Average Calculator",
		shortDescription: "Find your average price after buying the same share more than once.",
		longDescription: "Enter up to three purchases of the same share to find the average price you paid. Add the current price to see your profit or loss. Set the shares to 0 for any purchase you don’t need.",
		formulaKey: "stockAverage",
		inputs: [
			{
				key: "shares1",
				label: "First purchase: shares",
				type: "number",
				defaultValue: 100,
				min: 0,
				max: 1e6,
				step: 1
			},
			{
				key: "price1",
				label: "First purchase: price",
				type: "currency",
				defaultValue: 500,
				min: 0,
				max: 2e5,
				step: 1,
				unit: "₹"
			},
			{
				key: "shares2",
				label: "Second purchase: shares",
				type: "number",
				defaultValue: 100,
				min: 0,
				max: 1e6,
				step: 1
			},
			{
				key: "price2",
				label: "Second purchase: price",
				type: "currency",
				defaultValue: 400,
				min: 0,
				max: 2e5,
				step: 1,
				unit: "₹"
			},
			{
				key: "shares3",
				label: "Third purchase: shares",
				type: "number",
				defaultValue: 0,
				min: 0,
				max: 1e6,
				step: 1
			},
			{
				key: "price3",
				label: "Third purchase: price",
				type: "currency",
				defaultValue: 0,
				min: 0,
				max: 2e5,
				step: 1,
				unit: "₹"
			},
			{
				key: "currentPrice",
				label: "Price now",
				type: "currency",
				defaultValue: 460,
				min: 0,
				max: 2e5,
				step: 1,
				unit: "₹"
			}
		],
		outputs: [
			{
				key: "averagePrice",
				label: "Average price per share",
				unit: "₹",
				highlight: true
			},
			{
				key: "totalShares",
				label: "Total shares"
			},
			{
				key: "totalInvested",
				label: "Total paid",
				unit: "₹"
			},
			{
				key: "profit",
				label: "Profit or loss",
				unit: "₹"
			},
			{
				key: "profitPercent",
				label: "Profit or loss",
				unit: "%"
			}
		],
		chartTypes: ["pie"],
		generatesYearlyTable: false,
		icon: "bar-chart-2",
		faqs: [{
			question: "Is it a good idea to buy more when a share falls?",
			answer: "It lowers your average price, but it also puts more money into one company. A falling price is only a bargain if the business is still sound."
		}, {
			question: "Is this how my tax is worked out?",
			answer: "No. For shares in a demat account, capital gains use the first-in, first-out method, so the oldest shares count as sold first."
		}],
		category: {
			name: "Investment",
			slug: "investment"
		}
	},
	{
		slug: "simple-interest-calculator",
		name: "Simple Interest Calculator",
		shortDescription: "Work out simple interest on a loan or deposit.",
		longDescription: "Simple interest is charged only on the original amount, never on earlier interest. It is common in short loans between people and in some gold and vehicle loans.",
		formulaKey: "simpleInterest",
		inputs: [
			{
				key: "principal",
				label: "Amount",
				type: "currency",
				defaultValue: 1e5,
				min: 1e3,
				max: 1e8,
				step: 1e3,
				unit: "₹"
			},
			{
				key: "annualInterestRate",
				label: "Yearly interest rate",
				type: "percent",
				defaultValue: 10,
				min: .5,
				max: 36,
				step: .1,
				unit: "%"
			},
			{
				key: "years",
				label: "Time",
				type: "years",
				defaultValue: 3,
				min: .5,
				max: 30,
				step: .5,
				unit: "yrs"
			}
		],
		outputs: [
			{
				key: "totalInterest",
				label: "Interest",
				unit: "₹",
				highlight: true
			},
			{
				key: "monthlyInterest",
				label: "Interest per month",
				unit: "₹"
			},
			{
				key: "totalAmount",
				label: "Total amount",
				unit: "₹"
			}
		],
		chartTypes: [
			"line",
			"pie",
			"bar"
		],
		generatesYearlyTable: true,
		icon: "percent",
		faqs: [{
			question: "How do I convert a monthly rate?",
			answer: "Multiply it by 12. A loan at 2% a month costs 24% a year in simple interest."
		}, {
			question: "What is the difference from compound interest?",
			answer: "With compound interest, unpaid interest is added to the amount and earns interest too. Over several years the gap becomes large."
		}],
		category: {
			name: "Banking",
			slug: "banking"
		}
	},
	{
		slug: "nsc-calculator",
		name: "NSC Calculator",
		shortDescription: "Find the maturity value of a National Savings Certificate.",
		longDescription: "The National Savings Certificate is a five-year post office deposit backed by the government. Interest is added once a year and paid with your deposit at maturity.",
		formulaKey: "nsc",
		inputs: [{
			key: "principal",
			label: "Deposit",
			type: "currency",
			defaultValue: 1e5,
			min: 1e3,
			max: 1e8,
			step: 1e3,
			unit: "₹"
		}, {
			key: "annualInterestRate",
			label: "Interest rate",
			type: "percent",
			defaultValue: 7.7,
			min: 5,
			max: 10,
			step: .1,
			unit: "%",
			helpText: "The rate shown is for October to December 2026. The government reviews it every quarter."
		}],
		outputs: [
			{
				key: "maturityAmount",
				label: "Value after 5 years",
				unit: "₹",
				highlight: true
			},
			{
				key: "totalInterest",
				label: "Interest earned",
				unit: "₹"
			},
			{
				key: "principalAmount",
				label: "Deposit",
				unit: "₹"
			}
		],
		chartTypes: [
			"line",
			"pie",
			"bar"
		],
		generatesYearlyTable: true,
		icon: "landmark",
		faqs: [{
			question: "Can I close an NSC early?",
			answer: "Generally no. The exceptions are the holder’s death and a court order. Banks do accept certificates as security for a loan."
		}, {
			question: "Does it save tax?",
			answer: "Deposits count towards the ₹1.5 lakh Section 80C limit under the old tax regime. The new regime has no such deduction. The interest is taxable."
		}],
		category: {
			name: "Banking",
			slug: "banking"
		}
	},
	{
		slug: "kvp-calculator",
		name: "Kisan Vikas Patra Calculator",
		shortDescription: "See when a Kisan Vikas Patra deposit doubles, and its value along the way.",
		longDescription: "Kisan Vikas Patra is a post office certificate that pays exactly double your deposit after a fixed number of months. The number of months is set by the government and depends on the rate when you buy.",
		formulaKey: "kvp",
		inputs: [{
			key: "principal",
			label: "Deposit",
			type: "currency",
			defaultValue: 1e5,
			min: 1e3,
			max: 1e8,
			step: 1e3,
			unit: "₹"
		}, {
			key: "doublingMonths",
			label: "Months to double",
			type: "number",
			defaultValue: 115,
			min: 90,
			max: 150,
			step: 1,
			unit: "months",
			helpText: "115 months for certificates bought from October to December 2026."
		}],
		outputs: [
			{
				key: "maturityAmount",
				label: "Value at maturity",
				unit: "₹",
				highlight: true
			},
			{
				key: "totalInterest",
				label: "Interest earned",
				unit: "₹"
			},
			{
				key: "impliedRate",
				label: "Equal to a yearly rate of",
				unit: "%"
			}
		],
		chartTypes: [
			"line",
			"pie",
			"bar"
		],
		generatesYearlyTable: true,
		icon: "landmark",
		faqs: [{
			question: "Can I take the money out early?",
			answer: "Yes, after two years and six months. You then receive the value set in the scheme’s table, not double."
		}, {
			question: "Is the interest tax-free?",
			answer: "No. The interest is taxable, and the deposit does not qualify for Section 80C."
		}],
		category: {
			name: "Banking",
			slug: "banking"
		}
	},
	{
		slug: "scss-calculator",
		name: "Senior Citizens Savings Scheme Calculator",
		shortDescription: "Work out the quarterly income from the Senior Citizens Savings Scheme.",
		longDescription: "The Senior Citizens Savings Scheme (SCSS) is a five-year government deposit for people aged 60 and over, and for some retired employees from 55. It pays interest every quarter and returns the deposit at the end.",
		formulaKey: "scss",
		inputs: [{
			key: "deposit",
			label: "Deposit",
			type: "currency",
			defaultValue: 15e5,
			min: 1e3,
			max: 3e6,
			step: 1e3,
			unit: "₹",
			helpText: "The limit is ₹30 lakh per person across all SCSS accounts."
		}, {
			key: "annualInterestRate",
			label: "Interest rate",
			type: "percent",
			defaultValue: 8.2,
			min: 5,
			max: 10,
			step: .1,
			unit: "%",
			helpText: "The rate shown is for October to December 2026. The government reviews it every quarter."
		}],
		outputs: [
			{
				key: "quarterlyIncome",
				label: "Income every quarter",
				unit: "₹",
				highlight: true
			},
			{
				key: "yearlyIncome",
				label: "Income every year",
				unit: "₹"
			},
			{
				key: "totalInterest",
				label: "Interest over 5 years",
				unit: "₹"
			},
			{
				key: "depositReturned",
				label: "Deposit returned at the end",
				unit: "₹"
			}
		],
		chartTypes: [
			"line",
			"pie",
			"bar"
		],
		generatesYearlyTable: true,
		icon: "shield-check",
		faqs: [
			{
				question: "What if I close the account early?",
				answer: "Closing in the first year means giving back the interest paid. After that, 1.5% of the deposit is deducted before two years, and 1% from two years on."
			},
			{
				question: "Is tax deducted from the interest?",
				answer: "Yes, if the interest is over ₹1 lakh in a financial year. If your total income is below the taxable limit, you can submit Form 15H to avoid it."
			},
			{
				question: "Can I extend it?",
				answer: "Yes. You can extend for three years at a time."
			}
		],
		category: {
			name: "Banking",
			slug: "banking"
		}
	},
	{
		slug: "post-office-mis-calculator",
		name: "Post Office Monthly Income Scheme Calculator",
		shortDescription: "Work out the monthly income from a post office MIS account.",
		longDescription: "The Post Office Monthly Income Scheme (MIS) takes one deposit for five years, pays interest every month and then returns the deposit. A single account holds up to ₹9 lakh and a joint account up to ₹15 lakh.",
		formulaKey: "postOfficeMis",
		inputs: [
			{
				key: "accountType",
				label: "Account",
				type: "select",
				defaultValue: 1,
				options: [{
					label: "Single, up to ₹9 lakh",
					value: 1
				}, {
					label: "Joint, up to ₹15 lakh",
					value: 2
				}]
			},
			{
				key: "amount",
				label: "Deposit",
				type: "currency",
				defaultValue: 9e5,
				min: 1e3,
				max: 15e5,
				step: 1e3,
				unit: "₹"
			},
			{
				key: "annualInterestRate",
				label: "Interest rate",
				type: "percent",
				defaultValue: 7.4,
				min: 5,
				max: 10,
				step: .1,
				unit: "%",
				helpText: "The rate shown is for October to December 2026. The government reviews it every quarter."
			}
		],
		outputs: [
			{
				key: "monthlyIncome",
				label: "Income every month",
				unit: "₹",
				highlight: true
			},
			{
				key: "yearlyIncome",
				label: "Income every year",
				unit: "₹"
			},
			{
				key: "totalInterest",
				label: "Interest over 5 years",
				unit: "₹"
			},
			{
				key: "depositReturned",
				label: "Deposit returned at the end",
				unit: "₹"
			}
		],
		chartTypes: [
			"line",
			"pie",
			"bar"
		],
		generatesYearlyTable: true,
		icon: "calendar",
		faqs: [{
			question: "Can I close the account early?",
			answer: "Yes, after one year. 2% of the deposit is deducted before three years, and 1% after that."
		}, {
			question: "Is the monthly income taxed?",
			answer: "Yes. It is added to your income and taxed at your slab rate, and the deposit does not qualify for Section 80C."
		}],
		category: {
			name: "Banking",
			slug: "banking"
		}
	},
	{
		slug: "flat-vs-reducing-rate-calculator",
		name: "Flat vs Reducing Rate Calculator",
		shortDescription: "Turn a flat interest rate into the reducing rate it really costs.",
		longDescription: "Some lenders quote a flat rate, which charges interest on the full loan even as you pay it back. This calculator finds the reducing-balance rate with the same EMI, so you can compare the quote with other loans.",
		formulaKey: "flatVsReducing",
		inputs: [
			{
				key: "loanAmount",
				label: "Loan amount",
				type: "currency",
				defaultValue: 5e5,
				min: 1e4,
				max: 5e7,
				step: 1e4,
				unit: "₹"
			},
			{
				key: "flatRate",
				label: "Flat rate quoted",
				type: "percent",
				defaultValue: 8,
				min: 1,
				max: 30,
				step: .1,
				unit: "%"
			},
			{
				key: "tenureYears",
				label: "Loan tenure",
				type: "years",
				defaultValue: 4,
				min: 1,
				max: 10,
				step: 1,
				unit: "yrs"
			}
		],
		outputs: [
			{
				key: "effectiveRate",
				label: "Real reducing rate",
				unit: "%",
				highlight: true
			},
			{
				key: "emi",
				label: "EMI at the flat rate",
				unit: "₹"
			},
			{
				key: "totalInterest",
				label: "Interest at the flat rate",
				unit: "₹"
			},
			{
				key: "reducingInterest",
				label: "Interest if the rate were reducing",
				unit: "₹"
			},
			{
				key: "extraInterest",
				label: "Difference in interest",
				unit: "₹"
			}
		],
		chartTypes: [
			"pie",
			"line",
			"bar"
		],
		generatesYearlyTable: true,
		icon: "percent",
		faqs: [{
			question: "Is there a quick way to estimate it?",
			answer: "For loans of a few years, the reducing rate is a little under double the flat rate."
		}, {
			question: "What should I ask the lender for?",
			answer: "Ask for the annual percentage rate (APR) in the Key Facts Statement. It includes fees, so it is the fairest figure to compare."
		}],
		category: {
			name: "Loans",
			slug: "loans"
		}
	},
	{
		slug: "credit-card-payoff-calculator",
		name: "Credit Card Payoff Calculator",
		shortDescription: "See how long a card balance takes to clear, and what it costs.",
		longDescription: "Paying only the minimum due keeps a card balance alive for years. Compare it with a fixed monthly payment. The calculation assumes you stop using the card.",
		formulaKey: "creditCardPayoff",
		inputs: [
			{
				key: "cardBalance",
				label: "Card balance",
				type: "currency",
				defaultValue: 5e4,
				min: 1e3,
				max: 2e6,
				step: 1e3,
				unit: "₹"
			},
			{
				key: "monthlyRate",
				label: "Interest per month",
				type: "percent",
				defaultValue: 3.5,
				min: .5,
				max: 4,
				step: .05,
				unit: "%",
				helpText: "Your statement shows this. 3.5% a month is about 42% a year."
			},
			{
				key: "gstOnInterest",
				label: "GST on interest",
				type: "percent",
				defaultValue: 18,
				min: 0,
				max: 28,
				step: 1,
				unit: "%"
			},
			{
				key: "paymentMode",
				label: "You pay",
				type: "select",
				defaultValue: 0,
				options: [{
					label: "A fixed amount",
					value: 0
				}, {
					label: "Only the minimum due",
					value: 1
				}]
			},
			{
				key: "monthlyPayment",
				label: "Fixed payment each month",
				type: "currency",
				defaultValue: 5e3,
				min: 500,
				max: 2e6,
				step: 500,
				unit: "₹",
				showIf: {
					key: "paymentMode",
					equals: [0]
				}
			},
			{
				key: "minimumDuePercent",
				label: "Minimum due, as a share of the balance",
				type: "percent",
				defaultValue: 5,
				min: 5,
				max: 20,
				step: 1,
				unit: "%",
				helpText: "The calculation uses a minimum of at least ₹500. Your bank’s rule may differ.",
				showIf: {
					key: "paymentMode",
					equals: [1]
				}
			}
		],
		outputs: [
			{
				key: "totalMonths",
				label: "Time to clear",
				unit: "months",
				highlight: true
			},
			{
				key: "totalInterestPaid",
				label: "Interest and GST",
				unit: "₹"
			},
			{
				key: "totalPaid",
				label: "Total paid",
				unit: "₹"
			},
			{
				key: "firstPayment",
				label: "First payment",
				unit: "₹"
			}
		],
		chartTypes: [
			"line",
			"pie",
			"bar"
		],
		generatesYearlyTable: true,
		icon: "wallet",
		faqs: [{
			question: "What is the cheapest way to clear a card?",
			answer: "Pay as much as you can each month. If you cannot clear it soon, a personal loan or a balance transfer usually charges far less interest."
		}, {
			question: "Do new purchases get an interest-free period?",
			answer: "Usually not while you carry a balance. Interest starts on the day you buy."
		}],
		category: {
			name: "Loans",
			slug: "loans"
		}
	},
	{
		slug: "home-loan-balance-transfer-calculator",
		name: "Home Loan Balance Transfer Calculator",
		shortDescription: "Check whether moving your home loan to a lower rate is worth the cost.",
		longDescription: "Moving a home loan to another lender lowers the interest rate but adds fees. This calculator compares both options for the same balance and remaining time, and shows when the lower EMI has paid back the fees.",
		formulaKey: "balanceTransfer",
		inputs: [
			{
				key: "outstanding",
				label: "Loan balance",
				type: "currency",
				defaultValue: 4e6,
				min: 1e5,
				max: 2e8,
				step: 5e4,
				unit: "₹"
			},
			{
				key: "currentRate",
				label: "Current rate",
				type: "percent",
				defaultValue: 9.2,
				min: 5,
				max: 18,
				step: .05,
				unit: "%"
			},
			{
				key: "newRate",
				label: "New rate",
				type: "percent",
				defaultValue: 8.4,
				min: 5,
				max: 18,
				step: .05,
				unit: "%"
			},
			{
				key: "remainingYears",
				label: "Years left",
				type: "years",
				defaultValue: 15,
				min: 1,
				max: 30,
				step: 1,
				unit: "yrs"
			},
			{
				key: "transferCost",
				label: "Cost of moving",
				type: "currency",
				defaultValue: 3e4,
				min: 0,
				max: 1e6,
				step: 1e3,
				unit: "₹",
				helpText: "Processing fee, legal and valuation charges, and stamp duty on the new mortgage."
			}
		],
		outputs: [
			{
				key: "netSaving",
				label: "Saving after costs",
				unit: "₹",
				highlight: true
			},
			{
				key: "monthlySaving",
				label: "Lower EMI by",
				unit: "₹"
			},
			{
				key: "currentEmi",
				label: "Current EMI",
				unit: "₹"
			},
			{
				key: "newEmi",
				label: "New EMI",
				unit: "₹"
			},
			{
				key: "breakEvenMonths",
				label: "Months to recover the cost",
				unit: "months"
			}
		],
		chartTypes: ["line"],
		generatesYearlyTable: true,
		icon: "home",
		faqs: [{
			question: "When does moving make the most sense?",
			answer: "Early in the loan, when the balance is large and most of each EMI is interest."
		}, {
			question: "Should I ask for a longer tenure?",
			answer: "A longer tenure lowers the EMI but can cancel the saving. Keep the number of years left the same if you can."
		}],
		category: {
			name: "Loans",
			slug: "loans"
		}
	},
	{
		slug: "old-vs-new-tax-regime-calculator",
		name: "Old vs New Tax Regime Calculator",
		shortDescription: "Compare your tax under both regimes and see which one costs less.",
		longDescription: "The new tax regime has lower rates but almost no deductions. The old one has higher rates and lets you claim them. Enter your salary and deductions to see the tax under each, and how much you would need to claim for the old regime to win.",
		formulaKey: "oldVsNewRegime",
		inputs: [
			{
				key: "grossSalary",
				label: "Yearly salary before tax",
				type: "currency",
				defaultValue: 18e5,
				min: 0,
				max: 5e6,
				step: 1e4,
				unit: "₹"
			},
			{
				key: "ageGroup",
				label: "Your age",
				type: "select",
				defaultValue: 0,
				options: [
					{
						label: "Under 60",
						value: 0
					},
					{
						label: "60 to 79",
						value: 1
					},
					{
						label: "80 or over",
						value: 2
					}
				]
			},
			{
				key: "section80C",
				label: "Section 80C investments",
				type: "currency",
				defaultValue: 15e4,
				min: 0,
				max: 15e4,
				step: 5e3,
				unit: "₹",
				helpText: "EPF, PPF, ELSS, life insurance, home loan principal. The limit is ₹1.5 lakh."
			},
			{
				key: "section80D",
				label: "Health insurance (80D)",
				type: "currency",
				defaultValue: 25e3,
				min: 0,
				max: 1e5,
				step: 1e3,
				unit: "₹"
			},
			{
				key: "hraExemption",
				label: "HRA exemption",
				type: "currency",
				defaultValue: 0,
				min: 0,
				max: 2e6,
				step: 5e3,
				unit: "₹",
				helpText: "Use the HRA calculator to find the exempt part."
			},
			{
				key: "homeLoanInterest",
				label: "Home loan interest",
				type: "currency",
				defaultValue: 0,
				min: 0,
				max: 2e5,
				step: 5e3,
				unit: "₹",
				helpText: "Up to ₹2 lakh for a home you live in."
			},
			{
				key: "otherDeductions",
				label: "Other old-regime deductions",
				type: "currency",
				defaultValue: 0,
				min: 0,
				max: 1e6,
				step: 5e3,
				unit: "₹",
				helpText: "For example, ₹50,000 for your own NPS contribution."
			}
		],
		outputs: [
			{
				key: "cheaperRegime",
				label: "You pay less under the",
				highlight: true
			},
			{
				key: "taxSaving",
				label: "Difference in tax",
				unit: "₹"
			},
			{
				key: "newRegimeTax",
				label: "Tax in the new regime",
				unit: "₹"
			},
			{
				key: "oldRegimeTax",
				label: "Tax in the old regime",
				unit: "₹"
			},
			{
				key: "deductionsNeeded",
				label: "Deductions needed to match",
				unit: "₹"
			}
		],
		chartTypes: ["pie"],
		generatesYearlyTable: false,
		icon: "receipt",
		faqs: [
			{
				question: "Can I change regime every year?",
				answer: "Yes, if you have no business income. You choose when you file your return. People with business income can go back to the new regime only once after leaving it."
			},
			{
				question: "Is the standard deduction included?",
				answer: "Yes. The calculator takes off ₹75,000 in the new regime and ₹50,000 in the old one, so don’t enter it."
			},
			{
				question: "Which regime applies if I do nothing?",
				answer: "The new regime is the default."
			}
		],
		category: {
			name: "Tax",
			slug: "tax"
		}
	}
];
// src/data/formulaText.ts
var FORMULA_TEXT = {
	"sip-calculator": {
		explanation: "Future Value = P × [((1 + i)^n − 1) / i] × (1 + i), where P is your monthly investment, i is the monthly rate of return (annual rate ÷ 12), and n is the total number of months. This is the standard SIP annuity-due formula — each month's contribution starts compounding immediately.",
		example: "Investing ₹10,000/month at an assumed 12% annual return for 10 years (120 months) grows to approximately ₹23,23,391 — of which ₹12,00,000 is your own contribution and ₹11,23,391 is investment growth."
	},
	"emi-calculator": {
		explanation: "EMI = P × r × (1 + r)^n / [(1 + r)^n − 1], where P is the loan principal, r is the monthly interest rate (annual rate ÷ 12 ÷ 100), and n is the tenure in months. This standard amortization formula keeps your EMI constant while the interest/principal split shifts over time.",
		example: "A ₹10,00,000 loan at 8.5% annual interest over 20 years (240 months) gives an EMI of approximately ₹8,678/month, with total interest of about ₹10,82,776 over the loan's life."
	},
	"fd-calculator": {
		explanation: "Maturity Amount = P × (1 + r/n)^(n×t), where P is the principal, r is the annual interest rate, n is the compounding frequency per year (4 for the standard quarterly compounding most Indian banks use), and t is the tenure in years.",
		example: "₹1,00,000 deposited at 7% annual interest, compounded quarterly, for 5 years grows to approximately ₹1,41,478 at maturity."
	},
	"income-tax-calculator-new-regime": {
		explanation: "Tax is computed using FY 2025-26 New Regime slab rates (0% up to ₹4L, then 5/10/15/20/25% across intermediate bands, rising to 30% above ₹24L) applied to income after the ₹75,000 standard deduction. A full rebate under Section 87A brings tax to zero for taxable income up to ₹12L, plus a 4% health & education cess on the remaining tax.",
		example: "A gross salary of ₹15,00,000 results in taxable income of ₹14,25,000 after the standard deduction, giving a total tax liability (including cess) of approximately ₹97,500."
	},
	"ppf-calculator": {
		explanation: "PPF compounds annually at the government-notified rate (7.1% in this example), with deposits made at the start of each year per the annuity-due convention. This is an approximation of real PPF, where interest actually accrues monthly on the lowest balance between the 5th and end of each month — disclosed directly since exact month-by-month tracking would require knowing your specific deposit dates.",
		example: "Depositing ₹1,50,000 at the start of each year for 15 years at 7.1% grows to approximately ₹40,68,209 at maturity, of which ₹22,50,000 is your own contribution."
	},
	"rd-calculator": {
		explanation: "Each month's deposit compounds at the bank's quarterly-compounded rate for the remaining time until maturity — RD interest is calculated as if every monthly installment were its own mini fixed deposit, summed together. Matched against three independent published reference calculations.",
		example: "Depositing ₹5,000/month for 12 months at 7% annual interest (compounded quarterly) matures to approximately ₹62,311, of which ₹60,000 is your own contribution."
	},
	"hra-exemption-calculator": {
		explanation: "HRA exemption is the LEAST of: (1) actual HRA received, (2) rent paid minus 10% of basic salary, or (3) 50% of basic salary (metro cities) or 40% (non-metro cities). Whichever of these three is smallest becomes your tax-exempt HRA amount.",
		example: "On a basic salary of ₹50,000/month, HRA received of ₹25,000/month, and rent paid of ₹20,000/month in a metro city: exemption is the least of ₹3,00,000 (actual HRA), ₹1,80,000 (rent − 10% of basic), and ₹3,00,000 (50% of basic) — giving an exempt amount of ₹1,80,000 per year."
	},
	"lumpsum-calculator": {
		explanation: "Future Value = P × (1 + r)^t, where P is your one-time investment, r is the annual rate of return, and t is the number of years. This is the simplest compound-growth formula — your entire amount starts compounding from day one with no further contributions.",
		example: "₹1,00,000 invested as a lumpsum at 12% annual return for 10 years grows to approximately ₹3,10,585 — roughly 3.1 times your original investment."
	},
	"cagr-calculator": {
		explanation: "CAGR = (Final Value / Initial Value)^(1/years) − 1. Unlike most calculators on this site, this solves for the RATE given a known start and end value, rather than solving for a future value given an assumed rate — it's the reverse direction.",
		example: "An investment that grew from ₹10,000 to ₹15,000 over 3 years has a CAGR of approximately 14.47% — verified to match exactly across four independent reference sources."
	},
	"step-up-sip-calculator": {
		explanation: "A SIP where the monthly contribution increases periodically — either by a percentage (e.g. 10% more every year) or a fixed rupee amount (e.g. ₹1,000 more every year). There's no closed-form formula for this, so it's simulated month-by-month: each month compounds the existing balance plus that month's contribution, with the contribution itself stepping up every 12 months.",
		example: "Starting at ₹10,000/month, increasing by 10% every year, at 12% annual return for 15 years grows to approximately ₹86,83,849 — matched exactly against an independently published worked example."
	},
	"xirr-calculator": {
		explanation: "XIRR solves for the annualized rate r such that the sum of all cash flows, each discounted by (1+r) raised to the power of (days since the first cash flow ÷ 365), equals zero. There's no algebraic solution — this uses Newton-Raphson iteration, the same method Excel's XIRR() function uses, to numerically converge on the rate.",
		example: "An investment of ₹1,00,000 today that grows to ₹1,10,000 after exactly 1 year has an XIRR of exactly 10% — confirmed by checking that this rate drives the underlying equation to zero."
	},
	"home-loan-calculator": {
		explanation: "Uses the same EMI formula as every loan calculator on this site: EMI = P × r × (1 + r)^n / [(1 + r)^n − 1]. Home loans typically offer the lowest rates among unsecured/secured retail loans since the property itself serves as collateral.",
		example: "A ₹50,00,000 home loan at 8.5% annual interest over 20 years gives an EMI of approximately ₹43,391/month, with total interest of about ₹54,13,840 over the full tenure."
	},
	"car-loan-calculator": {
		explanation: "Uses the standard EMI formula: EMI = P × r × (1 + r)^n / [(1 + r)^n − 1]. Car loans typically carry shorter maximum tenures (5-8 years) and slightly higher rates than home loans, since vehicles depreciate faster than property.",
		example: "A ₹7,00,000 car loan at 9% annual interest over 5 years gives an EMI of approximately ₹14,540/month, with total interest of about ₹1,72,400 over the loan term."
	},
	"personal-loan-calculator": {
		explanation: "Uses the standard EMI formula: EMI = P × r × (1 + r)^n / [(1 + r)^n − 1]. Personal loans are unsecured, so rates run higher than home or car loans to compensate the lender for the added risk of no collateral.",
		example: "A ₹3,00,000 personal loan at 12% annual interest over 3 years gives an EMI of approximately ₹9,964/month, with total interest of about ₹58,704 over the loan term."
	},
	"education-loan-calculator": {
		explanation: "Uses the standard EMI formula, applied to the repayment period after your moratorium (study period plus grace period) ends. Most education loans don't require payments while you're studying, though interest typically still accrues during that time.",
		example: "A ₹10,00,000 education loan at 10.5% annual interest over a 10-year repayment period gives an EMI of approximately ₹13,493/month once repayment begins."
	},
	"loan-eligibility-calculator": {
		explanation: "Step 1: Max Eligible EMI = (Net Monthly Income × FOIR%) − Existing EMIs, where FOIR (Fixed Obligation to Income Ratio) is the share of income banks allow toward all loan payments combined (typically 40-60%). Step 2: that eligible EMI is converted to a maximum loan amount using the inverse of the standard EMI formula.",
		example: "On a net monthly income of ₹75,000, existing EMIs of ₹10,000, and a 50% FOIR, your eligible EMI is ₹27,500/month — which translates to a maximum loan amount depending on the interest rate and tenure you select."
	},
	"epf-calculator": {
		explanation: "Employee contributes 12% of basic salary + DA monthly; of the employer's matching 12%, only 3.67% goes into your EPF account (the remaining 8.33% funds the separate EPS pension scheme). Interest (8.25% for FY 2025-26) compounds monthly on the running balance.",
		example: "On a basic salary of ₹30,000/month with 5% annual increments, contributing from age 28 to 60 at 8.25% interest, your EPF corpus at retirement is estimated in the crores — verified contribution-rate math against two independent published examples."
	},
	"nps-calculator": {
		explanation: "Uses the same SIP annuity-due formula for the accumulation phase. At retirement, the corpus splits per PFRDA rules: up to 60% can be withdrawn tax-free as a lump sum, while at least 40% must purchase an annuity for a monthly pension (which is taxable).",
		example: "₹5,000/month invested from age 30 to 60 at an assumed 10% return builds a total corpus, of which 60% (₹within the lump-sum limit) can be withdrawn tax-free, with the remaining 40% converted to an annuity-based monthly pension."
	},
	"sukanya-samriddhi-yojana-calculator": {
		explanation: "Deposits compound annually (currently at 8.2%) for the first 15 years; after that, no further deposits are allowed but the balance continues compounding until the account matures 21 years after opening.",
		example: "Depositing ₹1,00,000/year for 15 years at 8.2% interest, then letting the balance grow untouched for 6 more years, matures to approximately ₹47,88,079 — matched exactly against a published worked example."
	},
	"savings-interest-calculator": {
		explanation: "Uses quarterly compounding on a constant average balance — a simplification of how banks actually calculate interest daily on your real closing balance each day. The first ₹10,000 of interest (₹50,000 for senior citizens) is tax-exempt under Section 80TTA/80TTB.",
		example: "An average balance of ₹1,00,000 at 3.5% annual interest for 1 year earns approximately ₹3,553 in interest, all of which falls within the ₹10,000 80TTA exemption and is therefore fully tax-free."
	},
	"gratuity-calculator": {
		explanation: "Gratuity = (Last Drawn Basic + DA) × 15 × Years of Service / 26 for employers covered under the Payment of Gratuity Act (divisor is 30 for uncovered employers). Up to ₹20 lakh of gratuity is tax-exempt under Section 10(10); government employees receive their full gratuity tax-free.",
		example: "A last drawn salary of ₹50,000/month after 10 years of service gives a gratuity of approximately ₹2,88,462 — fully tax-exempt since it falls well under the ₹20 lakh limit."
	},
	"tds-calculator": {
		explanation: "TDS on salary isn't a separate tax — it's your estimated annual income tax (using the same New Regime slab logic as the Income Tax Calculator) divided across the remaining months of the financial year and deducted monthly by your employer under Section 192.",
		example: "An estimated annual gross salary of ₹15,00,000 gives an annual tax liability of approximately ₹97,500, which works out to roughly ₹8,125/month in TDS if deducted evenly across all 12 months."
	},
	"gst-calculator": {
		explanation: "Add GST: GST Amount = Taxable Value × GST Rate. Remove GST (reverse calculation): Taxable Value = Gross Amount ÷ (1 + Rate). Reflects the GST 2.0 rate structure effective 22 September 2025 — primarily 0%, 5%, and 18%, with a 40% slab for luxury/sin goods.",
		example: "A taxable value of ₹10,000 at 18% GST gives a total payable amount of ₹11,800 — split as CGST ₹900 + SGST ₹900 for an intra-state sale."
	},
	"capital-gains-calculator": {
		explanation: "For listed equity shares and equity mutual funds: gains from holdings over 12 months (LTCG) are taxed at 12.5% on amounts exceeding ₹1.25 lakh per financial year. Gains from holdings of 12 months or less (STCG) are taxed at a flat 20% with no exemption.",
		example: "Buying for ₹1,00,000 and selling for ₹3,00,000 after 18 months gives a gain of ₹2,00,000, of which ₹1,25,000 is tax-exempt and ₹75,000 is taxed at 12.5%, giving a tax of ₹9,375."
	},
	"fire-calculator": {
		explanation: "FIRE Number = (Current Annual Expenses inflated to your target year) × Multiplier (25x is standard, based on a 4% safe withdrawal rate). The required monthly SIP is then solved using the inverse of the standard SIP future-value formula.",
		example: "Monthly expenses of ₹50,000 today, inflated at 6% over 25 years to retirement, then multiplied by 25x, gives a FIRE number in the crores — verified by confirming the inflation math matches a published example exactly."
	},
	"emergency-fund-calculator": {
		explanation: "Target Amount = Monthly Essential Expenses × Coverage Months, where coverage months follows standard guidance (6 months for salaried employees, 9 for self-employed, 12 for freelancers). Months-to-build is then simulated using the same compounding logic already verified in the FD/RD calculators.",
		example: "Monthly essential expenses of ₹40,000 with a 6-month coverage target gives an emergency fund goal of ₹2,40,000."
	},
	"net-worth-calculator": {
		explanation: "Net Worth = Total Assets − Total Liabilities. This is pure arithmetic — a snapshot of your overall financial position at a single point in time, with no compounding or projection involved.",
		example: "₹8,00,000 in total assets (cash, investments, real estate, other) minus ₹2,00,000 in total liabilities (loans, credit card dues) gives a net worth of ₹6,00,000."
	},
	"budget-calculator": {
		explanation: "Based on the 50/30/20 rule: 50% of take-home income for needs, 30% for wants, 20% for savings and debt repayment. This calculator compares your actual spending across these three categories against the recommended split.",
		example: "On a monthly income of ₹80,000, the recommended split is ₹40,000 for needs, ₹24,000 for wants, and ₹16,000 for savings — compared directly against what you actually spend in each category."
	},
	"debt-payoff-calculator": {
		explanation: "Snowball method targets the smallest balance first; Avalanche method targets the highest interest rate first. Both make minimum payments on every debt and direct all extra payment budget toward one target debt at a time, simulated month-by-month with standard interest accrual.",
		example: "Across multiple debts with an extra ₹5,000/month payment budget, the Avalanche method (highest rate first) will always produce equal or lower total interest than Snowball (smallest balance first) for the same extra payment — verified as a mathematical property that must hold."
	},
	"future-value-calculator": {
		explanation: "Future Value = PV × (1 + r/n)^(n×t), with an optional periodic contribution added as an annuity. This is the foundational time-value-of-money calculation behind most other investment calculators on this site.",
		example: "₹5,000 invested today at 7% annual interest, compounded annually, grows to approximately ₹6,553.98 after 4 years — matched exactly against a published textbook example."
	},
	"present-value-calculator": {
		explanation: "Present Value = Future Value ÷ (1 + r/n)^(n×t). This answers the reverse question from Future Value: how much do you need to invest today, at a given rate, to reach a specific future amount?",
		example: "To have ₹10,00,000 in 1 year at an 8% discount rate, you would need to invest approximately ₹9,25,926 today — matched exactly against a published textbook example."
	},
	"goal-planning-calculator": {
		explanation: "Works backward from a target amount using the inverse of the standard SIP future-value formula, accounting for any existing savings already earmarked for the goal and an optional inflation adjustment on the goal itself.",
		example: "A goal of ₹20,00,000 in 5 years at an assumed 12% return, with ₹2,00,000 already saved, requires a monthly SIP of approximately ₹28,174 — verified by confirming the solver's output reproduces the exact target when run forward through the standard SIP formula."
	},
	"child-education-calculator": {
		explanation: "Uses the same goal-planning formula as the general Goal Planning Calculator, with a higher default inflation assumption (8%) to reflect education costs in India historically rising faster than general inflation.",
		example: "An estimated education cost of ₹25,00,000 today, 15 years away, inflated at 8% education inflation, gives a much larger inflation-adjusted target — with the required monthly SIP calculated against that inflated figure."
	},
	"wealth-calculator": {
		explanation: "Combines a one-time lumpsum investment (compounding via P × (1+r)^t) with an ongoing monthly SIP (via the standard annuity-due SIP formula), added together — for investors who do both simultaneously.",
		example: "A ₹2,00,000 lumpsum plus a ₹10,000/month SIP at 12% annual return for 15 years builds combined total wealth — verified by confirming the combined result exactly equals the sum of each component calculated independently."
	},
	"human-life-value-calculator": {
		explanation: "Simple method: HLV = (Annual Income − Personal Expenses) × Remaining Working Years. Present-value method (more accurate): the same net income is discounted as an annuity over your remaining working years, accounting for the time value of money.",
		example: "At age 35 with ₹10,00,000 annual income and retirement at 60, the simple method gives a Human Life Value of exactly ₹2.5 crore — matched against a published insurer example."
	},
	"break-even-calculator": {
		explanation: "Break-Even Units = Fixed Costs ÷ (Selling Price per Unit − Variable Cost per Unit). The denominator is your contribution margin — how much each unit sold contributes toward covering fixed costs before you start making a profit.",
		example: "With ₹50,000 in monthly fixed costs, a ₹500 selling price, and ₹200 variable cost per unit, you need to sell 167 units per month to break even — matched against multiple independent worked examples."
	},
	"roi-calculator": {
		explanation: "ROI (%) = (Net Profit ÷ Investment Cost) × 100. Annualized ROI = (Final Value ÷ Cost)^(1/years) − 1, using the same annualization formula already verified in the CAGR calculator, to make returns over different time periods comparable.",
		example: "A ₹5,00,000 investment that grows to ₹7,50,000 over 3 years gives a total ROI of 50%, or an annualized ROI of approximately 14.47% per year."
	},
	"profit-margin-calculator": {
		explanation: "Gross Margin = (Revenue − COGS) ÷ Revenue. Operating Margin = (Revenue − COGS − Operating Expenses) ÷ Revenue. Net Margin = Net Profit ÷ Revenue. Standard accounting ratios, pure arithmetic with no compounding involved.",
		example: "On revenue of ₹10,00,000 with ₹4,00,000 COGS, ₹2,50,000 operating expenses, and ₹50,000 in taxes/interest, gross margin is 60%, operating margin is 35%, and net margin is 30%."
	},
	"term-insurance-calculator": {
		explanation: "Recommended Cover = (Annual Income × Income Multiplier) + Outstanding Liabilities − Existing Cover. This estimates how much COVERAGE to buy using the industry-standard 10-20x income multiplier rule of thumb — it does NOT estimate your premium, since no public formula for that exists; premiums are set by each insurer's own actuarial models.",
		example: "On an annual income of ₹10,00,000 with a 15x multiplier and no outstanding liabilities, the recommended sum assured is ₹1,50,00,000."
	},
	"health-insurance-calculator": {
		explanation: "Recommended cover is based on city-tier benchmarks (metro/tier-2/tier-3), scaled for family size, with an income-based minimum check (3x annual income) and a 50% uplift for chronic conditions. This estimates coverage NEED — it does not estimate premiums, since those vary 20-40% between insurers for identical coverage with no universal public formula.",
		example: "A metro-city family of 4 with ₹12,00,000 annual income and no chronic conditions gets a recommended base sum insured reflecting both the city-tier benchmark and the income-based minimum, whichever is higher."
	},
	"swp-calculator": {
		explanation: "Each month: interest accrues on the opening balance, then your fixed withdrawal is deducted — the reverse of SIP's deposit-then-grow convention, matching how mutual fund SWPs actually work.",
		example: "₹10,00,000 invested at 8% annual return with a ₹10,000/month withdrawal: Month 1 earns ₹6,667 in interest before the withdrawal, leaving a closing balance of ₹9,96,667 — matched exactly against a published month-by-month trace."
	},
	"gold-loan-calculator": {
		explanation: "Loan Amount = Gold Value × LTV%, where LTV follows RBI's tiered structure effective April 2026 (85% for loans up to ₹2.5L, 80% for ₹2.5-5L, 75% above ₹5L). The resulting loan's EMI uses the same standard EMI formula as every other loan calculator.",
		example: "50 grams of 22-karat gold at ₹9,500/gram (24K reference rate) is valued at approximately ₹1,74,167, qualifying for an 85% LTV tier and an eligible loan amount of roughly ₹1,48,000."
	},
	"business-loan-calculator": {
		explanation: "Uses the standard EMI formula: EMI = P × r × (1 + r)^n / [(1 + r)^n − 1], with rate ranges and tenure caps appropriate for business financing.",
		example: "A ₹10,00,000 business loan at 14% annual interest over 5 years gives an EMI of approximately ₹23,268/month."
	},
	"loan-prepayment-calculator": {
		explanation: "Simulates standard EMI amortization with an additional one-time or recurring prepayment applied directly to principal, then compares total interest and tenure against the no-prepayment baseline — your EMI stays the same, but the loan finishes earlier.",
		example: "On a ₹30,00,000 loan at 8.5% over 20 years, a ₹5,00,000 one-time prepayment in month 24 can save over ₹3,50,000 in total interest and shorten the loan by several years."
	},
	"advance-tax-calculator": {
		explanation: "For net tax liability after TDS of at least ₹10,000, this calculator uses four cumulative instalments of 15% by 15 June, 45% cumulative by 15 September, 75% cumulative by 15 December, and 100% by 15 March.",
		example: "A net tax liability of ₹20,000 splits into installments of ₹3,000 (June), ₹6,000 (September), ₹6,000 (December), and ₹5,000 (March) — matched exactly against a published worked example."
	},
	"mutual-fund-comparison-calculator": {
		explanation: "Runs the standard SIP annuity-due formula twice — once per fund — using each fund's net return (gross return minus expense ratio), to show how two funds' projected outcomes diverge over time.",
		example: "A ₹10,000/month SIP compared between a fund returning 12% with a 1% expense ratio (11% net) versus one returning 10% with a 0.5% expense ratio (9.5% net) over 10 years shows the real-world impact of both return and cost assumptions."
	},
	"savings-goal-calculator": {
		explanation: "Uses the same goal-planning formula as the general Goal Planning Calculator, with lower default return-rate assumptions appropriate for short-term goals where capital safety matters more than growth.",
		example: "A ₹2,00,000 goal in 2 years at a conservative 6% return requires a monthly savings amount calculated by working backward from the target using the verified inverse-SIP solver."
	},
	"real-estate-capital-gains-calculator": {
		explanation: "For property held over 24 months, purchased before 23 July 2024: choose between 12.5% tax with no indexation, or 20% tax with indexation (Indexed Cost = Purchase Price × CII at sale ÷ CII at purchase) — whichever gives lower tax. Properties purchased after that date only get the 12.5% flat rate.",
		example: "A property bought for ₹40,00,000 (CII 167) and sold for ₹1,20,00,000 (CII 363): the 12.5% flat method gives ₹10,00,000 tax, while the 20%-with-indexation method gives approximately ₹6,61,000 tax — matched exactly against a published example, with the calculator correctly selecting the lower-tax option."
	},
	"debt-fund-capital-gains-calculator": {
		explanation: "Units purchased on or after 1 April 2023 are ALWAYS taxed at your income slab rate, regardless of holding period — there's no long-term benefit at all for these units. Units purchased before that date still follow the old rule: 20% with indexation if held over 36 months.",
		example: "Debt fund units bought in March 2023 (pre-cutoff) and held for 48 months qualify for the old 20%-with-indexation treatment, while economically identical units bought in April 2023 or later are taxed at full slab rate even after the same 48 months — verified as a key distinction this calculator correctly enforces."
	},
	"gold-capital-gains-calculator": {
		explanation: "Uses the identical dual-method comparison as Real Estate Capital Gains (12.5% flat vs. 20% with indexation, based on the same 23 July 2024 purchase-date cutoff) — applies to physical gold, coins, and jewelry, not Sovereign Gold Bonds or Gold ETFs/Mutual Funds.",
		example: "Gold bought for ₹5,00,000 and sold for ₹12,00,000 after 5 years (purchased before the cutoff) lets you choose whichever of the two tax methods gives the lower liability."
	},
	"business-valuation-calculator": {
		explanation: "There is no single universal formula for business valuation. This calculator shows a RANGE using three common rule-of-thumb methods — Revenue × Multiple, EBITDA × Multiple, and Net Profit × Multiple — rather than presenting one number as a precise, defensible valuation.",
		example: "A business with ₹1,00,00,000 revenue, ₹20,00,000 EBITDA, and ₹15,00,000 net profit, using typical small-business multiples, gives a valuation range spanning the low, mid, and high estimates from all three methods."
	},
	"brokerage-calculator": {
		explanation: "Computes every component of an equity trade's cost: STT, exchange transaction charges, SEBI charges, stamp duty, GST on brokerage/transaction charges, and DP charges — with different STT and stamp duty rates for delivery versus intraday trades.",
		example: "Buying 100 shares at ₹500 and selling at ₹520 (delivery trade, zero-brokerage broker) incurs STT, transaction charges, stamp duty, GST, and DP charges totaling a small percentage of the ₹1,02,000 turnover — verified component-by-component against a published example, after correctly identifying it as an intraday rather than delivery trade."
	},
	"dividend-yield-calculator": {
		explanation: "Dividend Yield (%) = (Annual Dividend per Share ÷ Current Share Price) × 100. Dividends are fully taxable at your income slab rate with no exemption threshold, since Dividend Distribution Tax was abolished in 2020.",
		example: "A stock priced at ₹500 paying an annual dividend of ₹10 per share has a dividend yield of 2% — on a holding of 100 shares, that's ₹1,000 in annual dividend income before tax."
	},
	"fno-margin-estimator": {
		explanation: "Estimates only the EXPOSURE MARGIN component (2% of contract value for index derivatives, 3.5% for stock derivatives) — real SPAN margin requires NSE's live, proprietary risk-scenario engine and cannot be reproduced with a simple formula, so this tool deliberately doesn't claim to compute it.",
		example: "One lot of a Nifty future at a spot price of ₹22,000 with a lot size of 25 has a contract value of ₹5,50,000, giving an estimated exposure margin of approximately ₹11,000 (2%) — your broker's live margin calculator will show the actual total margin including SPAN."
	},
	"expense-ratio-impact-calculator": {
		explanation: "Runs the standard SIP formula twice — once at the gross return, once at the net return (gross minus expense ratio) — and shows the difference as the rupee cost of the expense ratio, compounding the same way investment returns do.",
		example: "A ₹10,000/month SIP for 20 years at a 12% gross return costs approximately the difference between the 12% and 11% (after a 1% expense ratio) outcomes — often several lakhs of rupees over a long horizon."
	},
	"premium-payment-comparison-calculator": {
		explanation: "Takes premium quotes you already have (single-pay vs. regular-pay, for the same coverage) and compares their true cost using present-value discounting — the same time-value-of-money math verified in the Present Value calculator, applied to a stream of payments instead of one future sum. This does NOT estimate what your premium should be.",
		example: "A single premium of ₹2,50,000 compared against ₹20,000/year for 20 years: in nominal terms regular-pay totals ₹4,00,000, but discounted at 7% its present value is significantly lower, which can change which option is actually cheaper once time value of money is accounted for."
	},
	"inflation-calculator": {
		explanation: "Future cost = cost today × (1 + inflation rate)^years. Buying power of cash = amount ÷ (1 + inflation rate)^years.",
		example: "At 6% inflation, monthly expenses of ₹50,000 become ₹1,19,828 in 15 years. ₹50,000 kept as cash would then buy what ₹20,863 buys today."
	},
	"retirement-calculator": {
		explanation: "Expenses at retirement = expenses today × (1 + inflation)^years to go. The savings needed are the sum of each retired year’s expenses, discounted at the return after retirement. The monthly investment fills the gap that today’s savings will not cover, using the same start-of-month method as the SIP calculator.",
		example: "Someone aged 30 who spends ₹50,000 a month and plans for retirement from 60 to 85 with 6% inflation will need ₹2,87,175 a month at 60."
	},
	"rent-vs-buy-calculator": {
		explanation: "Buyer’s wealth = home value − loan balance + any monthly savings invested. Renter’s wealth = down payment and purchase costs, plus monthly savings, invested at the chosen return. Whoever pays less in a month invests the difference.",
		example: "A ₹75 lakh home with 20% down and 7% in costs needs ₹20.25 lakh in cash. The EMI on the ₹60 lakh loan at 8.5% for 20 years is ₹52,069."
	},
	"compound-interest-calculator": {
		explanation: "Final amount = P × (1 + r ÷ n)^(n × t), where P is the amount, r the yearly rate, n the number of times interest is added a year and t the years. Effective yearly rate = (1 + r ÷ n)^n − 1.",
		example: "₹1,00,000 at 8% for 10 years, with interest added every quarter, grows to ₹2,20,804. Simple interest would give ₹1,80,000."
	},
	"stock-average-calculator": {
		explanation: "Average price = total amount paid ÷ total number of shares. Profit or loss = shares × current price − total amount paid.",
		example: "100 shares at ₹500 and 100 more at ₹400 cost ₹90,000 in total, so the average is ₹450. At a price of ₹460 the profit is ₹2,000, or 2.22%."
	},
	"simple-interest-calculator": {
		explanation: "Interest = amount × yearly rate × years ÷ 100. Total = amount + interest.",
		example: "₹1,00,000 at 10% simple interest for 3 years costs ₹30,000 in interest, which is ₹833 a month."
	},
	"nsc-calculator": {
		explanation: "Maturity value = deposit × (1 + rate)^5, with interest added once a year.",
		example: "₹1,00,000 at 7.7% becomes ₹1,44,903 after five years."
	},
	"kvp-calculator": {
		explanation: "Maturity value = deposit × 2. The yearly rate is the one that doubles money in that time: 2^(12 ÷ months) − 1.",
		example: "₹1,00,000 becomes ₹2,00,000 in 115 months, which is 9 years and 7 months. That equals 7.5% a year."
	},
	"scss-calculator": {
		explanation: "Quarterly income = deposit × yearly rate ÷ 4. The interest is paid out, so it does not compound.",
		example: "₹15,00,000 at 8.2% pays ₹30,750 every quarter. Over five years that is ₹6,15,000 in interest."
	},
	"post-office-mis-calculator": {
		explanation: "Monthly income = deposit × yearly rate ÷ 12. The interest is paid out, so it does not compound.",
		example: "₹9,00,000 at 7.4% pays ₹5,550 a month for five years, and then the ₹9,00,000 is returned."
	},
	"flat-vs-reducing-rate-calculator": {
		explanation: "Flat-rate EMI = (loan + loan × flat rate × years) ÷ months. The real rate is found by testing reducing-balance rates until the EMI matches.",
		example: "₹5,00,000 at a flat 8% for 4 years costs ₹1,60,000 in interest, with an EMI of ₹13,750. That is the same as a reducing rate of about 14.35%."
	},
	"credit-card-payoff-calculator": {
		explanation: "Each month: balance = balance + interest + GST on the interest − payment. This repeats until the balance is zero.",
		example: "₹50,000 at 3.5% a month with 18% GST adds ₹2,065 in the first month. Paying ₹5,000 a month clears it in 14 months."
	},
	"home-loan-balance-transfer-calculator": {
		explanation: "Saving after costs = (current EMI − new EMI) × months left − cost of moving. Months to recover = cost ÷ monthly saving, rounded up.",
		example: "Moving a ₹40 lakh balance with 15 years left from 9.2% to 8.4% lowers the EMI from ₹41,048 to ₹39,155."
	},
	"old-vs-new-tax-regime-calculator": {
		explanation: "Taxable income = salary − standard deduction (₹75,000 new, ₹50,000 old) − deductions (old regime only). Each regime’s slab rates then apply, with the Section 87A rebate, marginal relief in the new regime, and 4% cess.",
		example: "On a salary of ₹18 lakh with ₹1.75 lakh of deductions, tax is ₹1,50,800 in the new regime and ₹2,96,400 in the old one."
	}
};
// src/data/calculatorConfigs/sampleConfigs.ts
/** What each calculator asks for and shows. The site is built from these files. */
var sipConfig = {
	slug: "sip-calculator",
	name: "SIP Calculator",
	shortDescription: "Calculate the future value of your monthly SIP investments with the power of compounding.",
	longDescription: "A Systematic Investment Plan (SIP) lets you invest a fixed amount in mutual funds every month. This calculator shows how your monthly investment can grow over time based on an assumed annual rate of return, using the standard SIP future value formula used by Indian mutual fund houses.",
	formulaKey: "sip",
	inputs: [
		{
			key: "monthlyInvestment",
			label: "Monthly Investment",
			type: "currency",
			defaultValue: 1e4,
			min: 500,
			max: 1e6,
			step: 500,
			unit: "₹"
		},
		{
			key: "annualReturnRate",
			label: "Expected Annual Return",
			type: "percent",
			defaultValue: 12,
			min: 1,
			max: 30,
			step: .5,
			unit: "%",
			helpText: "Try different rates to see how your estimate changes. Returns can vary."
		},
		{
			key: "investmentPeriodYears",
			label: "Investment Period",
			type: "years",
			defaultValue: 10,
			min: 1,
			max: 40,
			step: 1,
			unit: "yrs"
		}
	],
	outputs: [
		{
			key: "totalInvestedAmount",
			label: "Total Invested",
			unit: "₹"
		},
		{
			key: "estimatedReturns",
			label: "Estimated Returns",
			unit: "₹"
		},
		{
			key: "maturityAmount",
			label: "Maturity Amount",
			unit: "₹",
			highlight: true
		}
	],
	chartTypes: [
		"line",
		"pie",
		"bar"
	],
	generatesYearlyTable: true,
	icon: "trending-up",
	faqs: [
		{
			question: "What is a SIP?",
			answer: "A Systematic Investment Plan (SIP) is a method of investing a fixed amount in a mutual fund scheme at regular intervals, typically monthly, rather than investing a lump sum at once."
		},
		{
			question: "Is the SIP calculator result guaranteed?",
			answer: "No. The calculator shows an estimate based on the annual return rate you enter. Actual mutual fund returns are market-linked and not guaranteed."
		},
		{
			question: "Does this calculator account for SIP step-up?",
			answer: "No, this calculator assumes a constant monthly investment. Use the Step-Up SIP Calculator if you plan to increase your SIP amount each year."
		}
	],
	category: {
		name: "Investment",
		slug: "investment"
	}
};
var emiConfig = {
	slug: "emi-calculator",
	name: "EMI Calculator",
	shortDescription: "Calculate your loan EMI, total interest payable, and view the full amortization schedule.",
	longDescription: "An EMI (Equated Monthly Installment) is the fixed payment amount made by a borrower to a lender each month. This calculator works for home loans, personal loans, car loans, and any other amortizing loan, using the standard EMI formula.",
	formulaKey: "emi",
	inputs: [
		{
			key: "loanAmount",
			label: "Loan Amount",
			type: "currency",
			defaultValue: 1e6,
			min: 1e4,
			max: 1e8,
			step: 1e4,
			unit: "₹"
		},
		{
			key: "annualInterestRate",
			label: "Interest Rate (Annual)",
			type: "percent",
			defaultValue: 8.5,
			min: 1,
			max: 25,
			step: .05,
			unit: "%"
		},
		{
			key: "loanTenureYears",
			label: "Loan Tenure",
			type: "years",
			defaultValue: 20,
			min: 1,
			max: 30,
			step: 1,
			unit: "yrs"
		}
	],
	outputs: [
		{
			key: "emi",
			label: "Monthly EMI",
			unit: "₹",
			highlight: true
		},
		{
			key: "totalInterest",
			label: "Total Interest",
			unit: "₹"
		},
		{
			key: "totalPayment",
			label: "Total Payment",
			unit: "₹"
		}
	],
	chartTypes: [
		"line",
		"pie",
		"bar"
	],
	generatesYearlyTable: true,
	icon: "home",
	faqs: [{
		question: "How is EMI calculated?",
		answer: "EMI is calculated using the formula EMI = P × r × (1+r)^n / [(1+r)^n − 1], where P is the loan amount, r is the monthly interest rate, and n is the number of monthly installments."
	}, {
		question: "Does EMI stay the same throughout the loan tenure?",
		answer: "For fixed-rate loans, yes — the EMI amount remains constant, though the split between principal and interest changes each month. For floating-rate loans, EMI can change if the interest rate changes."
	}],
	category: {
		name: "Loans",
		slug: "loans"
	}
};
var fdConfig = {
	slug: "fd-calculator",
	name: "FD Calculator",
	shortDescription: "Calculate the maturity value of your Fixed Deposit with quarterly compounding.",
	longDescription: "A Fixed Deposit (FD) is a financial instrument offered by banks where you deposit a lump sum for a fixed tenure at a fixed interest rate. This calculator uses quarterly compounding, the convention most Indian banks follow.",
	formulaKey: "fd",
	inputs: [
		{
			key: "principal",
			label: "Deposit Amount",
			type: "currency",
			defaultValue: 1e5,
			min: 1e3,
			max: 1e7,
			step: 1e3,
			unit: "₹"
		},
		{
			key: "annualInterestRate",
			label: "Interest Rate (Annual)",
			type: "percent",
			defaultValue: 7,
			min: 1,
			max: 15,
			step: .1,
			unit: "%"
		},
		{
			key: "tenureYears",
			label: "Tenure",
			type: "years",
			defaultValue: 5,
			min: 1,
			max: 10,
			step: 1,
			unit: "yrs"
		}
	],
	outputs: [
		{
			key: "principalAmount",
			label: "Principal Amount",
			unit: "₹"
		},
		{
			key: "totalInterest",
			label: "Interest Earned",
			unit: "₹"
		},
		{
			key: "maturityAmount",
			label: "Maturity Amount",
			unit: "₹",
			highlight: true
		}
	],
	chartTypes: [
		"line",
		"pie",
		"bar"
	],
	generatesYearlyTable: true,
	icon: "landmark",
	faqs: [{
		question: "Is FD interest taxable?",
		answer: "Yes, interest earned on FDs is fully taxable as per your income tax slab. Banks deduct TDS if interest exceeds the threshold specified by the Income Tax Department."
	}, {
		question: "What compounding frequency does this calculator use?",
		answer: "This calculator uses quarterly compounding by default, which is the standard convention used by most Indian banks for fixed deposits."
	}],
	category: {
		name: "Banking",
		slug: "banking"
	}
};
var incomeTaxNewConfig = {
	slug: "income-tax-calculator-new-regime",
	name: "Income Tax Calculator (New Regime)",
	shortDescription: "Calculate your income tax liability under the New Tax Regime for FY 2025-26 (AY 2026-27).",
	longDescription: "This calculator computes your income tax under the New Tax Regime (Section 115BAC) using the slabs applicable for FY 2025-26, including the standard deduction, Section 87A rebate, and 4% health & education cess.",
	formulaKey: "incomeTaxNew",
	inputs: [{
		key: "grossAnnualIncome",
		label: "Gross Annual Income",
		type: "currency",
		defaultValue: 12e5,
		min: 0,
		max: 1e8,
		step: 1e4,
		unit: "₹"
	}, {
		key: "employerNpsContribution",
		label: "Employer NPS Contribution (80CCD(2))",
		type: "currency",
		defaultValue: 0,
		min: 0,
		max: 1e6,
		step: 1e3,
		unit: "₹",
		helpText: "This is the only major deduction allowed under the new regime besides the standard deduction."
	}],
	outputs: [
		{
			key: "taxableIncome",
			label: "Taxable Income",
			unit: "₹"
		},
		{
			key: "totalTaxPayable",
			label: "Total Tax Payable",
			unit: "₹",
			highlight: true
		},
		{
			key: "inHandIncome",
			label: "In-Hand Income",
			unit: "₹"
		}
	],
	chartTypes: ["pie", "bar"],
	generatesYearlyTable: true,
	icon: "receipt",
	faqs: [{
		question: "What is the tax-free income limit under the new regime for FY 2025-26?",
		answer: "Income up to ₹12,00,000 (taxable, after standard deduction) is effectively tax-free due to the Section 87A rebate, which covers tax liability up to ₹60,000. For salaried individuals, this means gross salary up to ₹12,75,000 can be tax-free after the ₹75,000 standard deduction."
	}, {
		question: "Does this calculator include surcharge?",
		answer: "No. Surcharge only applies to incomes above ₹50 lakh and is not modeled in this calculator, which is designed for typical salaried income ranges. Consult a tax professional for high-income surcharge and marginal relief calculations."
	}],
	category: {
		name: "Tax",
		slug: "tax"
	}
};
var ppfConfig = {
	slug: "ppf-calculator",
	name: "PPF Calculator",
	shortDescription: "Estimate the maturity value of your Public Provident Fund (PPF) account with tax-free compounding.",
	longDescription: "The Public Provident Fund (PPF) is a government-backed, long-term savings scheme offering tax-free interest under Section 10 and tax deduction under Section 80C. This calculator estimates your maturity value based on a fixed annual contribution. Note: this is an approximation — real PPF interest is calculated monthly on your lowest balance between the 5th and last day of each month, so your actual maturity value depends on exact deposit dates.",
	formulaKey: "ppf",
	inputs: [
		{
			key: "annualContribution",
			label: "Annual Contribution",
			type: "currency",
			defaultValue: 15e4,
			min: 500,
			max: 15e4,
			step: 500,
			unit: "₹",
			helpText: "Maximum ₹1,50,000 per financial year as per PPF rules."
		},
		{
			key: "interestRate",
			label: "Interest Rate (Annual)",
			type: "percent",
			defaultValue: 7.1,
			min: 5,
			max: 10,
			step: .1,
			unit: "%",
			helpText: "The example uses 7.1%. Enter the rate for your planning period."
		},
		{
			key: "tenureYears",
			label: "Tenure",
			type: "years",
			defaultValue: 15,
			min: 15,
			max: 50,
			step: 5,
			unit: "yrs",
			helpText: "PPF has a mandatory 15-year lock-in, extendable in blocks of 5 years."
		}
	],
	outputs: [
		{
			key: "totalInvestedAmount",
			label: "Total Invested",
			unit: "₹"
		},
		{
			key: "totalInterestEarned",
			label: "Interest Earned",
			unit: "₹"
		},
		{
			key: "maturityAmount",
			label: "Maturity Amount",
			unit: "₹",
			highlight: true
		}
	],
	chartTypes: [
		"line",
		"pie",
		"bar"
	],
	generatesYearlyTable: true,
	icon: "shield-check",
	faqs: [
		{
			question: "Which interest rate does this PPF example use?",
			answer: "The PPF interest rate is 7.1% per annum as of Q1 FY 2026-27. The government reviews and announces the rate every quarter, so it can change."
		},
		{
			question: "Is PPF interest taxable?",
			answer: "No. PPF enjoys EEE (Exempt-Exempt-Exempt) tax status — your contribution (up to ₹1.5 lakh under Section 80C), the interest earned, and the maturity amount are all completely tax-free."
		},
		{
			question: "Can I withdraw from PPF before 15 years?",
			answer: "Partial withdrawals are allowed from the 7th financial year onwards, subject to limits. The account can also be extended in blocks of 5 years after the initial 15-year lock-in."
		}
	],
	category: {
		name: "Banking",
		slug: "banking"
	}
};
var rdConfig = {
	slug: "rd-calculator",
	name: "RD Calculator",
	shortDescription: "Calculate the maturity amount of your Recurring Deposit with monthly installments and quarterly compounding.",
	longDescription: "A Recurring Deposit (RD) lets you build savings through fixed monthly deposits, compounded quarterly like a Fixed Deposit. This calculator computes the exact maturity value by tracking each monthly installment's individual growth period.",
	formulaKey: "rd",
	inputs: [
		{
			key: "monthlyInstallment",
			label: "Monthly Deposit",
			type: "currency",
			defaultValue: 5e3,
			min: 100,
			max: 5e5,
			step: 100,
			unit: "₹"
		},
		{
			key: "annualInterestRate",
			label: "Interest Rate (Annual)",
			type: "percent",
			defaultValue: 6.5,
			min: 1,
			max: 12,
			step: .1,
			unit: "%"
		},
		{
			key: "tenureMonths",
			label: "Tenure",
			type: "number",
			defaultValue: 36,
			min: 6,
			max: 120,
			step: 3,
			unit: "months",
			helpText: "RD tenure typically ranges from 6 months to 10 years, in multiples of 3 months."
		}
	],
	outputs: [
		{
			key: "totalDeposited",
			label: "Total Deposited",
			unit: "₹"
		},
		{
			key: "interestEarned",
			label: "Interest Earned",
			unit: "₹"
		},
		{
			key: "maturityAmount",
			label: "Maturity Amount",
			unit: "₹",
			highlight: true
		}
	],
	chartTypes: [
		"line",
		"pie",
		"bar"
	],
	generatesYearlyTable: true,
	icon: "piggy-bank",
	faqs: [{
		question: "How is RD interest different from FD interest?",
		answer: "In an FD, the full principal earns interest for the entire tenure. In an RD, each monthly installment earns interest only from the date it's deposited, so the first installment earns the most interest and the last installment earns the least."
	}, {
		question: "Is RD interest taxable?",
		answer: "Yes, RD interest is fully taxable as 'income from other sources'. Banks deduct 10% TDS if your total RD interest exceeds ₹50,000 in a financial year (₹1,00,000 for senior citizens), unless you submit Form 15G/15H."
	}],
	category: {
		name: "Banking",
		slug: "banking"
	}
};
var hraConfig = {
	slug: "hra-exemption-calculator",
	name: "HRA Exemption Calculator",
	shortDescription: "Calculate your House Rent Allowance (HRA) tax exemption under Section 10(13A) — Old Tax Regime only.",
	longDescription: "HRA exemption under Section 10(13A) is available only to salaried employees under the Old Tax Regime who live in rented accommodation. The exempt amount is the lowest of three conditions: actual HRA received, 50%/40% of salary for metro/non-metro cities, and rent paid minus 10% of salary.",
	formulaKey: "hra",
	inputs: [
		{
			key: "basicSalaryAnnual",
			label: "Basic Salary (Annual)",
			type: "currency",
			defaultValue: 6e5,
			min: 0,
			max: 5e7,
			step: 1e4,
			unit: "₹"
		},
		{
			key: "dearnessAllowanceAnnual",
			label: "Dearness Allowance (Annual)",
			type: "currency",
			defaultValue: 0,
			min: 0,
			max: 1e7,
			step: 5e3,
			unit: "₹",
			helpText: "Leave as 0 if you don't receive DA — most private-sector salaries don't include it."
		},
		{
			key: "hraReceivedAnnual",
			label: "HRA Received (Annual)",
			type: "currency",
			defaultValue: 24e4,
			min: 0,
			max: 1e7,
			step: 5e3,
			unit: "₹"
		},
		{
			key: "rentPaidAnnual",
			label: "Rent Paid (Annual)",
			type: "currency",
			defaultValue: 216e3,
			min: 0,
			max: 1e7,
			step: 5e3,
			unit: "₹"
		},
		{
			key: "isMetroCity",
			label: "City Type",
			type: "select",
			defaultValue: 1,
			options: [{
				label: "Metro (Delhi, Mumbai, Kolkata, Chennai)",
				value: 1
			}, {
				label: "Non-Metro (all other cities)",
				value: 0
			}],
			helpText: "For FY 2025-26: only these 4 cities qualify for the 50% metro rate. The 8-city expansion applies from FY 2026-27."
		}
	],
	outputs: [
		{
			key: "exemptHra",
			label: "Exempt HRA",
			unit: "₹",
			highlight: true
		},
		{
			key: "taxableHra",
			label: "Taxable HRA",
			unit: "₹"
		},
		{
			key: "actualHraReceived",
			label: "Actual HRA Received",
			unit: "₹"
		}
	],
	chartTypes: ["pie"],
	generatesYearlyTable: false,
	icon: "home",
	faqs: [
		{
			question: "Can I claim HRA exemption under the New Tax Regime?",
			answer: "No. HRA exemption under Section 10(13A) is available only under the Old Tax Regime. If you opt for the New Tax Regime, your entire HRA is taxable."
		},
		{
			question: "Which cities count as metro cities for HRA?",
			answer: "For FY 2025-26, only Delhi, Mumbai, Kolkata, and Chennai qualify for the 50% metro rate. Bengaluru, Hyderabad, Pune, and Ahmedabad are classified as non-metro (40%) for FY 2025-26, though this changes from FY 2026-27 onward."
		},
		{
			question: "What if I pay rent to my parents?",
			answer: "You can claim HRA exemption on rent paid to parents, provided the property is owned by them (not jointly with you) and you have a valid rent agreement and payment trail. The landlord's PAN is required if annual rent exceeds ₹1 lakh."
		}
	],
	category: {
		name: "Tax",
		slug: "tax"
	}
};
var lumpsumConfig = {
	slug: "lumpsum-calculator",
	name: "Lumpsum Calculator",
	shortDescription: "Calculate the future value of a one-time mutual fund investment with compound growth.",
	longDescription: "A lumpsum investment is a single, one-time investment rather than regular monthly contributions. This calculator shows how your one-time investment grows over time based on an assumed annual rate of return, using standard compound interest.",
	formulaKey: "lumpsum",
	inputs: [
		{
			key: "investmentAmount",
			label: "Investment Amount",
			type: "currency",
			defaultValue: 1e5,
			min: 1e3,
			max: 1e8,
			step: 1e3,
			unit: "₹"
		},
		{
			key: "annualReturnRate",
			label: "Expected Annual Return",
			type: "percent",
			defaultValue: 12,
			min: 1,
			max: 30,
			step: .5,
			unit: "%"
		},
		{
			key: "investmentPeriodYears",
			label: "Investment Period",
			type: "years",
			defaultValue: 10,
			min: 1,
			max: 40,
			step: 1,
			unit: "yrs"
		}
	],
	outputs: [
		{
			key: "investmentAmount",
			label: "Investment Amount",
			unit: "₹"
		},
		{
			key: "estimatedReturns",
			label: "Estimated Returns",
			unit: "₹"
		},
		{
			key: "maturityAmount",
			label: "Maturity Amount",
			unit: "₹",
			highlight: true
		}
	],
	chartTypes: [
		"line",
		"pie",
		"bar"
	],
	generatesYearlyTable: true,
	icon: "trending-up",
	faqs: [{
		question: "What's the difference between Lumpsum and SIP investing?",
		answer: "A lumpsum investment puts all your money in at once, so it has the longest possible time to compound. SIP spreads your investment over time, which reduces the impact of market timing through rupee-cost averaging but means later installments have less time to grow."
	}],
	category: {
		name: "Investment",
		slug: "investment"
	}
};
var cagrConfig = {
	slug: "cagr-calculator",
	name: "CAGR Calculator",
	shortDescription: "Calculate the Compound Annual Growth Rate of any investment given its starting and ending value.",
	longDescription: "CAGR (Compound Annual Growth Rate) tells you the smoothed annual rate at which an investment grew, even if its actual year-to-year returns were volatile. It's the standard way to compare investments held over different time periods.",
	formulaKey: "cagr",
	inputs: [
		{
			key: "initialValue",
			label: "Initial Value",
			type: "currency",
			defaultValue: 1e5,
			min: 1,
			max: 1e8,
			step: 1e3,
			unit: "₹"
		},
		{
			key: "finalValue",
			label: "Final Value",
			type: "currency",
			defaultValue: 15e4,
			min: 1,
			max: 1e8,
			step: 1e3,
			unit: "₹"
		},
		{
			key: "years",
			label: "Number of Years",
			type: "years",
			defaultValue: 3,
			min: 1,
			max: 40,
			step: 1,
			unit: "yrs"
		}
	],
	outputs: [
		{
			key: "cagrPercent",
			label: "CAGR",
			unit: "%",
			highlight: true
		},
		{
			key: "absoluteReturnPercent",
			label: "Absolute Return",
			unit: "%"
		},
		{
			key: "totalGrowth",
			label: "Total Growth",
			unit: "₹"
		}
	],
	chartTypes: ["line", "pie"],
	generatesYearlyTable: true,
	icon: "bar-chart-2",
	faqs: [{
		question: "What's the difference between CAGR and absolute return?",
		answer: "Absolute return is simply the total percentage gain over the entire period, with no regard for time. CAGR annualizes that growth, making it possible to fairly compare investments held for different lengths of time."
	}, {
		question: "Can I use CAGR for SIP investments?",
		answer: "No. CAGR only works for a single lumpsum investment with one start and one end value. For SIPs or any investment with multiple installments, use the XIRR Calculator instead."
	}],
	category: {
		name: "Investment",
		slug: "investment"
	}
};
var stepUpSipConfig = {
	slug: "step-up-sip-calculator",
	name: "Step-Up SIP Calculator",
	shortDescription: "Calculate SIP returns when you increase your monthly investment every year — by a fixed percentage or a fixed rupee amount.",
	longDescription: "A Step-Up (or Top-Up) SIP lets you increase your monthly investment amount automatically each year — typically in line with salary increments — rather than keeping it fixed for the entire tenure. Choose whether your SIP steps up by a percentage (e.g. 10% more each year) or a fixed rupee amount (e.g. ₹1,000 more each year). This calculator simulates month-by-month growth to show the exact maturity value.",
	formulaKey: "stepUpSip",
	inputs: [
		{
			key: "initialMonthlyInvestment",
			label: "Initial Monthly Investment",
			type: "currency",
			defaultValue: 1e4,
			min: 500,
			max: 1e6,
			step: 500,
			unit: "₹"
		},
		{
			key: "stepUpMode",
			label: "Step-Up Type",
			type: "select",
			defaultValue: 0,
			options: [{
				label: "Percentage (%)",
				value: 0
			}, {
				label: "Fixed Amount (₹)",
				value: 1
			}],
			helpText: "Choose whether your SIP increases by a percentage or a fixed rupee amount each year."
		},
		{
			key: "stepUpPercent",
			label: "Annual Step-Up",
			type: "percent",
			defaultValue: 10,
			min: 1,
			max: 50,
			step: 1,
			unit: "%",
			helpText: "Your monthly investment increases by this percentage every 12 months.",
			showIf: {
				key: "stepUpMode",
				equals: [0]
			}
		},
		{
			key: "stepUpAmount",
			label: "Annual Step-Up",
			type: "currency",
			defaultValue: 1e3,
			min: 100,
			max: 1e5,
			step: 100,
			unit: "₹",
			helpText: "Your monthly investment increases by this fixed amount every 12 months.",
			showIf: {
				key: "stepUpMode",
				equals: [1]
			}
		},
		{
			key: "annualReturnRate",
			label: "Expected Annual Return",
			type: "percent",
			defaultValue: 12,
			min: 1,
			max: 30,
			step: .5,
			unit: "%"
		},
		{
			key: "investmentPeriodYears",
			label: "Investment Period",
			type: "years",
			defaultValue: 15,
			min: 1,
			max: 40,
			step: 1,
			unit: "yrs"
		}
	],
	outputs: [
		{
			key: "totalInvestedAmount",
			label: "Total Invested",
			unit: "₹"
		},
		{
			key: "estimatedReturns",
			label: "Estimated Returns",
			unit: "₹"
		},
		{
			key: "maturityAmount",
			label: "Maturity Amount",
			unit: "₹",
			highlight: true
		}
	],
	chartTypes: [
		"line",
		"pie",
		"bar"
	],
	generatesYearlyTable: true,
	icon: "trending-up",
	faqs: [
		{
			question: "Should I step up by a percentage or a fixed rupee amount?",
			answer: "Percentage step-up keeps pace proportionally with typical salary increments (e.g. a 10% annual raise matching a 10% SIP step-up) and is the more common choice. A fixed rupee step-up is simpler to plan around and works well if you expect a consistent rupee increase in disposable income each year rather than a percentage-based raise."
		},
		{
			question: "Why use a Step-Up SIP instead of a regular SIP?",
			answer: "As your income grows, a fixed SIP amount represents a shrinking share of your earnings. Stepping up your SIP in line with salary increments lets you invest more without feeling the pinch, and can significantly increase your final corpus compared to a flat SIP of the same starting amount."
		},
		{
			question: "Can I reduce my Step-Up SIP later if needed?",
			answer: "Yes — Step-Up SIPs are typically set up with your fund house or platform and can usually be modified, paused, or reverted to a fixed amount, subject to your specific platform's terms."
		}
	],
	category: {
		name: "Investment",
		slug: "investment"
	}
};
var xirrConfig = {
	slug: "xirr-calculator",
	name: "XIRR Calculator",
	shortDescription: "Calculate the true annualized return on investments with irregular cash flows — deposits, withdrawals, and redemptions at different dates.",
	longDescription: "XIRR (Extended Internal Rate of Return) is the industry-standard way mutual fund houses report SIP and irregular investment returns. Unlike CAGR, which only handles a single start and end value, XIRR accounts for the exact amount and timing of every cash flow. This calculator supports up to 4 transactions — enter negative amounts for money invested and positive amounts for money received (redemptions or current value), along with the number of days from your first transaction.",
	formulaKey: "xirr",
	inputs: [
		{
			key: "cf1Amount",
			label: "Cash Flow 1 (Amount)",
			type: "number",
			defaultValue: -1e5,
			min: -1e7,
			max: 1e7,
			step: 1e3,
			unit: "₹",
			helpText: "Negative = money invested, positive = money received."
		},
		{
			key: "cf1DaysFromStart",
			label: "Cash Flow 1 (Days from start)",
			type: "number",
			defaultValue: 0,
			min: 0,
			max: 1e4,
			step: 1,
			unit: "days"
		},
		{
			key: "cf2Amount",
			label: "Cash Flow 2 (Amount)",
			type: "number",
			defaultValue: -5e4,
			min: -1e7,
			max: 1e7,
			step: 1e3,
			unit: "₹"
		},
		{
			key: "cf2DaysFromStart",
			label: "Cash Flow 2 (Days from start)",
			type: "number",
			defaultValue: 180,
			min: 0,
			max: 1e4,
			step: 1,
			unit: "days"
		},
		{
			key: "cf3Amount",
			label: "Cash Flow 3 (Amount, optional)",
			type: "number",
			defaultValue: 0,
			min: -1e7,
			max: 1e7,
			step: 1e3,
			unit: "₹"
		},
		{
			key: "cf3DaysFromStart",
			label: "Cash Flow 3 (Days from start)",
			type: "number",
			defaultValue: 0,
			min: 0,
			max: 1e4,
			step: 1,
			unit: "days"
		},
		{
			key: "cf4Amount",
			label: "Final Cash Flow (Current Value)",
			type: "number",
			defaultValue: 18e4,
			min: -1e7,
			max: 1e7,
			step: 1e3,
			unit: "₹",
			helpText: "Enter your current investment value as a positive amount."
		},
		{
			key: "cf4DaysFromStart",
			label: "Final Cash Flow (Days from start)",
			type: "number",
			defaultValue: 365,
			min: 0,
			max: 1e4,
			step: 1,
			unit: "days"
		}
	],
	outputs: [
		{
			key: "xirrPercent",
			label: "XIRR",
			unit: "%",
			highlight: true
		},
		{
			key: "totalInvested",
			label: "Total Invested",
			unit: "₹"
		},
		{
			key: "totalReturned",
			label: "Total Returned",
			unit: "₹"
		}
	],
	chartTypes: ["pie"],
	generatesYearlyTable: false,
	icon: "percent",
	faqs: [
		{
			question: "Why does this calculator ask for 'days from start' instead of dates?",
			answer: "This simplified version uses day-offsets from your first transaction rather than a full date picker, to keep the MVP build straightforward. A future update will add a proper transaction list with real date pickers and unlimited entries."
		},
		{
			question: "Why is XIRR better than CAGR for SIP returns?",
			answer: "CAGR only works for a single lump-sum investment with one start and end point. XIRR accounts for the exact timing and amount of every individual SIP installment, withdrawal, and redemption — which is how mutual fund houses actually calculate and report your returns."
		},
		{
			question: "What if the calculator shows no result?",
			answer: "XIRR requires at least one negative (investment) and one positive (return) cash flow to solve. If your entries are all the same sign, or too irregular, the calculation cannot converge."
		}
	],
	category: {
		name: "Investment",
		slug: "investment"
	}
};
var homeLoanConfig = {
	slug: "home-loan-calculator",
	name: "Home Loan EMI Calculator",
	shortDescription: "Calculate your home loan EMI, total interest, and view the full amortization schedule.",
	longDescription: "Use the interest rate on your loan offer. The estimate assumes a constant rate and excludes fees. This calculator uses the standard EMI formula to show your monthly payment and how it splits between principal and interest over time.",
	formulaKey: "emi",
	inputs: [
		{
			key: "loanAmount",
			label: "Home Loan Amount",
			type: "currency",
			defaultValue: 5e6,
			min: 1e5,
			max: 2e8,
			step: 5e4,
			unit: "₹"
		},
		{
			key: "annualInterestRate",
			label: "Interest Rate (Annual)",
			type: "percent",
			defaultValue: 8.5,
			min: 6,
			max: 15,
			step: .05,
			unit: "%",
			helpText: "Enter your quoted annual rate. For floating rates, compare a higher and lower rate too."
		},
		{
			key: "loanTenureYears",
			label: "Loan Tenure",
			type: "years",
			defaultValue: 20,
			min: 5,
			max: 30,
			step: 1,
			unit: "yrs"
		}
	],
	outputs: [
		{
			key: "emi",
			label: "Monthly EMI",
			unit: "₹",
			highlight: true
		},
		{
			key: "totalInterest",
			label: "Total Interest",
			unit: "₹"
		},
		{
			key: "totalPayment",
			label: "Total Payment",
			unit: "₹"
		}
	],
	chartTypes: [
		"line",
		"pie",
		"bar"
	],
	generatesYearlyTable: true,
	icon: "home",
	faqs: [{
		question: "Can I claim tax benefits on my home loan?",
		answer: "Under the Old Tax Regime, you can claim up to ₹2 lakh per year on home loan interest (Section 24b) and up to ₹1.5 lakh on principal repayment (Section 80C). These benefits are not available under the New Tax Regime."
	}, {
		question: "What's the maximum Loan-to-Value (LTV) ratio for home loans?",
		answer: "RBI norms allow up to 90% LTV for loans up to ₹30 lakh, up to 80% for loans between ₹30-75 lakh, and up to 75% for loans above ₹75 lakh — meaning you'll need a larger down payment for bigger loans."
	}],
	category: {
		name: "Loans",
		slug: "loans"
	}
};
var carLoanConfig = {
	slug: "car-loan-calculator",
	name: "Car Loan EMI Calculator",
	shortDescription: "Calculate your car loan EMI and total interest for new or used vehicle financing.",
	longDescription: "Car loan interest rates in India typically range from about 7.4% to 10% for new cars, with tenures up to 7-8 years. Some lenders finance up to 100% of the on-road price.",
	formulaKey: "emi",
	inputs: [
		{
			key: "loanAmount",
			label: "Car Loan Amount",
			type: "currency",
			defaultValue: 7e5,
			min: 5e4,
			max: 1e7,
			step: 1e4,
			unit: "₹"
		},
		{
			key: "annualInterestRate",
			label: "Interest Rate (Annual)",
			type: "percent",
			defaultValue: 9,
			min: 6,
			max: 16,
			step: .05,
			unit: "%",
			helpText: "New car loan rates currently start around 7.4%; used car loans are typically higher."
		},
		{
			key: "loanTenureYears",
			label: "Loan Tenure",
			type: "years",
			defaultValue: 5,
			min: 1,
			max: 8,
			step: 1,
			unit: "yrs"
		}
	],
	outputs: [
		{
			key: "emi",
			label: "Monthly EMI",
			unit: "₹",
			highlight: true
		},
		{
			key: "totalInterest",
			label: "Total Interest",
			unit: "₹"
		},
		{
			key: "totalPayment",
			label: "Total Payment",
			unit: "₹"
		}
	],
	chartTypes: [
		"line",
		"pie",
		"bar"
	],
	generatesYearlyTable: true,
	icon: "car",
	faqs: [{
		question: "Do used car loans have different terms?",
		answer: "Yes — used car loans typically have shorter maximum tenures (often 5 years), lower loan-to-value ratios (80-85% of the car's value vs up to 100% for new cars), and somewhat higher interest rates than new car loans."
	}, {
		question: "Does a higher down payment reduce my interest rate?",
		answer: "A larger down payment lowers your loan-to-value ratio, which reduces the lender's risk and can help you qualify for a better rate, in addition to reducing your total interest paid."
	}],
	category: {
		name: "Loans",
		slug: "loans"
	}
};
var personalLoanConfig = {
	slug: "personal-loan-calculator",
	name: "Personal Loan EMI Calculator",
	shortDescription: "Calculate your personal loan EMI and total interest for unsecured personal financing.",
	longDescription: "Personal loans are unsecured (no collateral required), so they typically carry higher interest rates than home or car loans — generally starting around 9-11% and going up depending on your credit profile, with tenures usually capped at 5 years.",
	formulaKey: "emi",
	inputs: [
		{
			key: "loanAmount",
			label: "Personal Loan Amount",
			type: "currency",
			defaultValue: 3e5,
			min: 1e4,
			max: 5e6,
			step: 5e3,
			unit: "₹"
		},
		{
			key: "annualInterestRate",
			label: "Interest Rate (Annual)",
			type: "percent",
			defaultValue: 12,
			min: 8,
			max: 28,
			step: .1,
			unit: "%",
			helpText: "Personal loan rates in India typically start around 8.75-11% for well-qualified borrowers and can go much higher for others."
		},
		{
			key: "loanTenureYears",
			label: "Loan Tenure",
			type: "years",
			defaultValue: 3,
			min: 1,
			max: 5,
			step: 1,
			unit: "yrs"
		}
	],
	outputs: [
		{
			key: "emi",
			label: "Monthly EMI",
			unit: "₹",
			highlight: true
		},
		{
			key: "totalInterest",
			label: "Total Interest",
			unit: "₹"
		},
		{
			key: "totalPayment",
			label: "Total Payment",
			unit: "₹"
		}
	],
	chartTypes: [
		"line",
		"pie",
		"bar"
	],
	generatesYearlyTable: true,
	icon: "wallet",
	faqs: [{
		question: "Why are personal loan interest rates higher than home loans?",
		answer: "Personal loans are unsecured — there's no asset (like a house or car) for the lender to claim if you default, so lenders charge a higher rate to compensate for that added risk."
	}, {
		question: "Are there any tax benefits on personal loans?",
		answer: "Generally no, unless the loan is used for specific purposes like home renovation or business, in which case some interest may be deductible. Personal loans used for personal expenses (weddings, travel, etc.) don't qualify for tax deductions."
	}],
	category: {
		name: "Loans",
		slug: "loans"
	}
};
var educationLoanConfig = {
	slug: "education-loan-calculator",
	name: "Education Loan EMI Calculator",
	shortDescription: "Calculate your education loan EMI for funding higher studies in India or abroad.",
	longDescription: "Education loans often come with a moratorium period (no EMI payments during the course plus a grace period after), though this calculator shows the standard EMI assuming repayment starts immediately — useful for comparing lenders before factoring in your specific moratorium terms.",
	formulaKey: "emi",
	inputs: [
		{
			key: "loanAmount",
			label: "Education Loan Amount",
			type: "currency",
			defaultValue: 1e6,
			min: 5e4,
			max: 15e6,
			step: 1e4,
			unit: "₹"
		},
		{
			key: "annualInterestRate",
			label: "Interest Rate (Annual)",
			type: "percent",
			defaultValue: 10.5,
			min: 7,
			max: 16,
			step: .1,
			unit: "%",
			helpText: "Education loan rates vary by lender and whether you're studying in India or abroad, typically 8-13%."
		},
		{
			key: "loanTenureYears",
			label: "Repayment Tenure",
			type: "years",
			defaultValue: 10,
			min: 1,
			max: 15,
			step: 1,
			unit: "yrs",
			helpText: "Tenure typically starts after your course ends plus a moratorium/grace period."
		}
	],
	outputs: [
		{
			key: "emi",
			label: "Monthly EMI",
			unit: "₹",
			highlight: true
		},
		{
			key: "totalInterest",
			label: "Total Interest",
			unit: "₹"
		},
		{
			key: "totalPayment",
			label: "Total Payment",
			unit: "₹"
		}
	],
	chartTypes: [
		"line",
		"pie",
		"bar"
	],
	generatesYearlyTable: true,
	icon: "graduation-cap",
	faqs: [{
		question: "What is a moratorium period?",
		answer: "Most education loans don't require EMI payments while you're studying, plus an additional grace period (often 6-12 months) after course completion to find a job. Interest typically still accrues during this time, even though you're not making payments — this calculator doesn't model that separately."
	}, {
		question: "Are education loan interest payments tax deductible?",
		answer: "Yes, under Section 80E of the Income Tax Act, the entire interest paid on an education loan is deductible (no upper limit) for up to 8 years, available under both old and new tax regimes for individual borrowers, regardless of who studies."
	}],
	category: {
		name: "Loans",
		slug: "loans"
	}
};
var loanEligibilityConfig = {
	slug: "loan-eligibility-calculator",
	name: "Loan Eligibility Calculator",
	shortDescription: "Find out the maximum loan amount you're eligible for based on your income and existing EMIs.",
	longDescription: "Indian banks use the FOIR (Fixed Obligation to Income Ratio) method to determine how much loan you qualify for — typically allowing 40-60% of your net monthly income toward all EMI obligations combined. This calculator shows your maximum eligible EMI and corresponding loan amount.",
	formulaKey: "loanEligibility",
	inputs: [
		{
			key: "netMonthlyIncome",
			label: "Net Monthly Income",
			type: "currency",
			defaultValue: 75e3,
			min: 1e4,
			max: 1e7,
			step: 5e3,
			unit: "₹",
			helpText: "Your take-home income after tax and deductions, not gross CTC."
		},
		{
			key: "existingMonthlyEmi",
			label: "Existing Monthly EMIs",
			type: "currency",
			defaultValue: 1e4,
			min: 0,
			max: 5e6,
			step: 1e3,
			unit: "₹",
			helpText: "Total of all current loan EMIs and credit card minimum payments."
		},
		{
			key: "foirPercent",
			label: "FOIR Limit",
			type: "select",
			defaultValue: 50,
			options: [
				{
					label: "40% (Conservative)",
					value: 40
				},
				{
					label: "50% (Standard)",
					value: 50
				},
				{
					label: "60% (Liberal, premium profiles)",
					value: 60
				}
			]
		},
		{
			key: "annualInterestRate",
			label: "Expected Interest Rate",
			type: "percent",
			defaultValue: 8.5,
			min: 6,
			max: 20,
			step: .1,
			unit: "%"
		},
		{
			key: "tenureYears",
			label: "Loan Tenure",
			type: "years",
			defaultValue: 20,
			min: 1,
			max: 30,
			step: 1,
			unit: "yrs"
		}
	],
	outputs: [
		{
			key: "maxEligibleEmi",
			label: "Max Eligible EMI",
			unit: "₹"
		},
		{
			key: "maxLoanAmount",
			label: "Max Loan Amount",
			unit: "₹",
			highlight: true
		},
		{
			key: "totalInterestPayable",
			label: "Total Interest (at max loan)",
			unit: "₹"
		}
	],
	chartTypes: ["pie", "bar"],
	generatesYearlyTable: false,
	icon: "calculator",
	faqs: [
		{
			question: "What is FOIR?",
			answer: "FOIR (Fixed Obligation to Income Ratio) is the percentage of your net monthly income that banks allow for all EMI obligations combined — old and new. Most lenders cap this at 40-60% depending on your income level and credit profile."
		},
		{
			question: "How can I increase my loan eligibility?",
			answer: "Three main levers: pay off or reduce existing EMIs before applying, add a co-applicant with independent income (can increase eligibility by 40-70%), or choose a longer tenure (lowers the required EMI, though you'll pay more total interest)."
		},
		{
			question: "Does a good credit score affect FOIR?",
			answer: "Not directly, but some banks offer a higher FOIR limit (55-60%) to applicants with strong credit scores (750+), effectively increasing their eligible loan amount."
		}
	],
	category: {
		name: "Loans",
		slug: "loans"
	}
};
var epfConfig = {
	slug: "epf-calculator",
	name: "EPF Calculator",
	shortDescription: "Estimate your Employee Provident Fund retirement corpus from monthly employer and employee contributions.",
	longDescription: "EPF is a mandatory retirement savings scheme for salaried employees in India's organised sector. Both you and your employer contribute 12% of your basic salary plus DA each month, though only 3.67% of the employer's share goes to EPF (the rest funds the EPS pension scheme separately). The EPF interest rate for FY 2025-26 is 8.25% p.a.",
	formulaKey: "epf",
	inputs: [
		{
			key: "currentBasicSalaryMonthly",
			label: "Current Basic Salary + DA (Monthly)",
			type: "currency",
			defaultValue: 3e4,
			min: 1e3,
			max: 1e6,
			step: 1e3,
			unit: "₹"
		},
		{
			key: "annualSalaryIncrementPercent",
			label: "Expected Annual Salary Increment",
			type: "percent",
			defaultValue: 5,
			min: 0,
			max: 25,
			step: 1,
			unit: "%"
		},
		{
			key: "currentAge",
			label: "Current Age",
			type: "number",
			defaultValue: 28,
			min: 18,
			max: 59,
			step: 1,
			unit: "yrs"
		},
		{
			key: "retirementAge",
			label: "Retirement Age",
			type: "number",
			defaultValue: 60,
			min: 50,
			max: 65,
			step: 1,
			unit: "yrs"
		},
		{
			key: "epfInterestRate",
			label: "EPF Interest Rate",
			type: "percent",
			defaultValue: 8.25,
			min: 6,
			max: 10,
			step: .05,
			unit: "%",
			helpText: "This example uses 8.25%. Check the rate for your financial year."
		},
		{
			key: "existingEpfBalance",
			label: "Existing EPF Balance",
			type: "currency",
			defaultValue: 0,
			min: 0,
			max: 5e7,
			step: 1e4,
			unit: "₹"
		}
	],
	outputs: [
		{
			key: "totalContribution",
			label: "Total Contribution",
			unit: "₹"
		},
		{
			key: "totalInterestEarned",
			label: "Interest Earned",
			unit: "₹"
		},
		{
			key: "maturityAmount",
			label: "Maturity Amount",
			unit: "₹",
			highlight: true
		}
	],
	chartTypes: [
		"line",
		"pie",
		"bar"
	],
	generatesYearlyTable: true,
	icon: "briefcase",
	faqs: [{
		question: "What's the difference between EPF and EPS?",
		answer: "Of your employer's 12% contribution, only 3.67% goes to your EPF account (which earns interest and is included in this calculator). The remaining 8.33% goes to the Employees' Pension Scheme (EPS), which provides a separate monthly pension after retirement but doesn't earn the EPF interest rate."
	}, {
		question: "Can I withdraw my EPF before retirement?",
		answer: "Yes, under specific conditions like unemployment for 2+ months, medical emergencies, home purchase, or marriage — subject to EPFO rules on the percentage and timing of withdrawal."
	}],
	category: {
		name: "Banking",
		slug: "banking"
	}
};
var npsConfig = {
	slug: "nps-calculator",
	name: "NPS Calculator",
	shortDescription: "Estimate your National Pension System retirement corpus, tax-free lump sum, and monthly pension.",
	longDescription: "NPS is a market-linked, government-regulated retirement scheme open to all Indian citizens, not just salaried employees. At retirement, up to 60% of your corpus can be withdrawn tax-free, while at least 40% must purchase an annuity for a monthly pension (which is taxable).",
	formulaKey: "nps",
	inputs: [
		{
			key: "monthlyContribution",
			label: "Monthly Contribution",
			type: "currency",
			defaultValue: 5e3,
			min: 500,
			max: 5e5,
			step: 500,
			unit: "₹"
		},
		{
			key: "currentAge",
			label: "Current Age",
			type: "number",
			defaultValue: 30,
			min: 18,
			max: 59,
			step: 1,
			unit: "yrs"
		},
		{
			key: "retirementAge",
			label: "Retirement Age",
			type: "number",
			defaultValue: 60,
			min: 60,
			max: 70,
			step: 1,
			unit: "yrs"
		},
		{
			key: "expectedAnnualReturn",
			label: "Expected Annual Return",
			type: "percent",
			defaultValue: 10,
			min: 5,
			max: 15,
			step: .5,
			unit: "%",
			helpText: "NPS returns are market-linked (equity + debt mix), not fixed. 9-12% is a common long-term planning assumption."
		},
		{
			key: "annuityPercent",
			label: "Annuity Allocation",
			type: "select",
			defaultValue: 40,
			options: [
				{
					label: "40% (Minimum mandatory)",
					value: 40
				},
				{
					label: "50%",
					value: 50
				},
				{
					label: "60%",
					value: 60
				},
				{
					label: "100% (Maximum pension)",
					value: 100
				}
			]
		},
		{
			key: "annuityRate",
			label: "Assumed Annuity Rate",
			type: "percent",
			defaultValue: 6,
			min: 4,
			max: 9,
			step: .5,
			unit: "%",
			helpText: "The rate insurance companies pay on the annuity portion — varies by provider and market conditions at retirement."
		}
	],
	outputs: [
		{
			key: "totalCorpus",
			label: "Total Corpus",
			unit: "₹",
			highlight: true
		},
		{
			key: "lumpSumWithdrawal",
			label: "Tax-Free Lump Sum",
			unit: "₹"
		},
		{
			key: "monthlyPension",
			label: "Estimated Monthly Pension",
			unit: "₹"
		}
	],
	chartTypes: [
		"line",
		"pie",
		"bar"
	],
	generatesYearlyTable: true,
	icon: "landmark",
	faqs: [{
		question: "Is the NPS lump sum withdrawal taxable?",
		answer: "No, the lump sum withdrawal (up to 60% of corpus) is completely tax-free. However, the monthly pension you receive from the annuity portion is taxable as per your income tax slab at that time."
	}, {
		question: "What tax benefits does NPS offer?",
		answer: "Under the Old Tax Regime: up to ₹1.5 lakh under Section 80C, plus an additional ₹50,000 under Section 80CCD(1B) — exclusively for NPS, over and above the 80C limit. Employer contributions under Section 80CCD(2) have no upper limit and are available under both tax regimes."
	}],
	category: {
		name: "Banking",
		slug: "banking"
	}
};
var ssyConfig = {
	slug: "sukanya-samriddhi-yojana-calculator",
	name: "Sukanya Samriddhi Yojana Calculator",
	shortDescription: "Calculate the maturity value of your Sukanya Samriddhi Yojana account for your daughter's future.",
	longDescription: "SSY is a government-backed savings scheme exclusively for a girl child under 10, offering 8.2% p.a. (Q1/Q2 FY 2026-27) — the highest rate among small savings schemes. Deposits are required only for the first 15 years, but the account matures after 21 years, with your balance continuing to earn interest in between.",
	formulaKey: "ssy",
	inputs: [
		{
			key: "annualDeposit",
			label: "Annual Deposit",
			type: "currency",
			defaultValue: 1e5,
			min: 250,
			max: 15e4,
			step: 5e3,
			unit: "₹",
			helpText: "Minimum ₹250, maximum ₹1.5 lakh per financial year."
		},
		{
			key: "interestRate",
			label: "Interest Rate (Annual)",
			type: "percent",
			defaultValue: 8.2,
			min: 6,
			max: 10,
			step: .1,
			unit: "%",
			helpText: "The example uses 8.2%. Check the rate for your quarter."
		},
		{
			key: "girlChildCurrentAge",
			label: "Girl Child's Current Age",
			type: "number",
			defaultValue: 5,
			min: 0,
			max: 9,
			step: 1,
			unit: "yrs",
			helpText: "Account can only be opened before the girl child turns 10."
		}
	],
	outputs: [
		{
			key: "totalInvestedAmount",
			label: "Total Invested",
			unit: "₹"
		},
		{
			key: "totalInterestEarned",
			label: "Interest Earned",
			unit: "₹"
		},
		{
			key: "maturityAmount",
			label: "Maturity Amount",
			unit: "₹",
			highlight: true
		}
	],
	chartTypes: [
		"line",
		"pie",
		"bar"
	],
	generatesYearlyTable: true,
	icon: "shield-check",
	faqs: [{
		question: "Do I need to keep depositing for all 21 years?",
		answer: "No — deposits are required only for the first 15 years from account opening. After that, your existing balance continues to earn interest with no further deposits needed, until the account matures at 21 years."
	}, {
		question: "Can I withdraw money before maturity?",
		answer: "Partial withdrawal (up to 50% of the previous year's balance) is allowed once the girl turns 18, for higher education or marriage expenses, subject to documentation requirements."
	}],
	category: {
		name: "Banking",
		slug: "banking"
	}
};
var savingsInterestConfig = {
	slug: "savings-interest-calculator",
	name: "Savings Account Interest Calculator",
	shortDescription: "Estimate the interest you'll earn on your savings account balance and the tax-exempt portion under Section 80TTA/80TTB.",
	longDescription: "Savings account interest is calculated daily on your closing balance and credited quarterly. This calculator simplifies that to quarterly compounding on your average balance, and shows how much of your interest is tax-exempt under Section 80TTA (₹10,000 for regular taxpayers) or Section 80TTB (₹50,000 for senior citizens).",
	formulaKey: "savingsInterest",
	inputs: [
		{
			key: "averageBalance",
			label: "Average Account Balance",
			type: "currency",
			defaultValue: 1e5,
			min: 1e3,
			max: 5e7,
			step: 5e3,
			unit: "₹"
		},
		{
			key: "annualInterestRate",
			label: "Interest Rate (Annual)",
			type: "percent",
			defaultValue: 3.5,
			min: 2.5,
			max: 8,
			step: .1,
			unit: "%",
			helpText: "Traditional banks typically offer 2.5-4%; small finance banks may offer 6-7%."
		},
		{
			key: "tenureYears",
			label: "Time Period",
			type: "years",
			defaultValue: 1,
			min: 1,
			max: 10,
			step: 1,
			unit: "yrs"
		},
		{
			key: "isSeniorCitizen",
			label: "Senior Citizen?",
			type: "select",
			defaultValue: 0,
			options: [{
				label: "No (Section 80TTA: ₹10,000 exemption)",
				value: 0
			}, {
				label: "Yes (Section 80TTB: ₹50,000 exemption)",
				value: 1
			}]
		}
	],
	outputs: [
		{
			key: "totalInterestEarned",
			label: "Total Interest Earned",
			unit: "₹",
			highlight: true
		},
		{
			key: "taxableInterest",
			label: "Taxable Interest",
			unit: "₹"
		},
		{
			key: "maturityAmount",
			label: "Final Balance",
			unit: "₹"
		}
	],
	chartTypes: ["pie", "bar"],
	generatesYearlyTable: true,
	icon: "wallet",
	faqs: [{
		question: "How is savings account interest actually calculated?",
		answer: "Banks calculate interest daily based on your closing balance each day, then credit the accumulated interest to your account quarterly. This calculator simplifies that into quarterly compounding on a constant average balance — your real returns will differ slightly based on how your balance actually fluctuates day to day."
	}, {
		question: "What is Section 80TTA?",
		answer: "Section 80TTA allows individuals (non-senior citizens) to claim a deduction of up to ₹10,000 on interest earned from savings accounts. Senior citizens get a higher ₹50,000 exemption under Section 80TTB, which also covers FD and RD interest."
	}],
	category: {
		name: "Banking",
		slug: "banking"
	}
};
var gratuityConfig = {
	slug: "gratuity-calculator",
	name: "Gratuity Calculator",
	shortDescription: "Calculate your gratuity amount under the Payment of Gratuity Act, 1972, and its tax-exempt portion.",
	longDescription: "Gratuity is a statutory lump-sum benefit paid by employers for long service, generally after 5 years of continuous service. The amount and tax exemption depend on your last drawn salary, years of service, and whether your employer is covered under the Payment of Gratuity Act.",
	formulaKey: "gratuity",
	inputs: [
		{
			key: "lastDrawnSalary",
			label: "Last Drawn Basic Salary + DA (Monthly)",
			type: "currency",
			defaultValue: 5e4,
			min: 1e3,
			max: 5e6,
			step: 1e3,
			unit: "₹"
		},
		{
			key: "yearsOfServiceRaw",
			label: "Completed Years of Service",
			type: "number",
			defaultValue: 10,
			min: 0,
			max: 45,
			step: 1,
			unit: "yrs"
		},
		{
			key: "monthsInExtraYear",
			label: "Additional Months (beyond completed years)",
			type: "number",
			defaultValue: 0,
			min: 0,
			max: 11,
			step: 1,
			unit: "months",
			helpText: "6 or more months rounds up to the next full year; less than 6 rounds down."
		},
		{
			key: "isActCovered",
			label: "Employer Coverage",
			type: "select",
			defaultValue: 1,
			options: [{
				label: "Covered under Gratuity Act (10+ employees)",
				value: 1
			}, {
				label: "Not covered (fewer than 10 employees)",
				value: 0
			}]
		},
		{
			key: "isGovernmentEmployee",
			label: "Employee Type",
			type: "select",
			defaultValue: 0,
			options: [{
				label: "Private Sector",
				value: 0
			}, {
				label: "Government Employee",
				value: 1
			}]
		}
	],
	outputs: [
		{
			key: "gratuityAmount",
			label: "Gratuity Amount",
			unit: "₹",
			highlight: true
		},
		{
			key: "exemptAmount",
			label: "Tax-Exempt Amount",
			unit: "₹"
		},
		{
			key: "taxableAmount",
			label: "Taxable Amount",
			unit: "₹"
		}
	],
	chartTypes: ["pie"],
	generatesYearlyTable: false,
	icon: "award",
	faqs: [{
		question: "Am I eligible for gratuity if I resign before 5 years?",
		answer: "Generally no, unless your service ends due to death or disability, in which case the 5-year rule doesn't apply. Some courts have also recognized 4 years and 240+ days as meeting the requirement in specific cases. Under the new labour codes, fixed-term contract employees may qualify after just 1 year."
	}, {
		question: "What is the maximum tax-free gratuity?",
		answer: "₹20 lakh under Section 10(10)(ii), raised from ₹10 lakh in March 2018 and unrevised since. Government employees receive their entire gratuity tax-free regardless of amount."
	}],
	category: {
		name: "Tax",
		slug: "tax"
	}
};
var tdsOnSalaryConfig = {
	slug: "tds-calculator",
	name: "TDS on Salary Calculator",
	shortDescription: "Estimate the monthly TDS your employer deducts from your salary under Section 192.",
	longDescription: "TDS on salary isn't a separate tax — it's your estimated annual income tax (computed via slab rates) divided across the remaining months of the financial year and deducted monthly by your employer, as required under Section 192 of the Income Tax Act.",
	formulaKey: "tdsOnSalary",
	inputs: [{
		key: "annualGrossSalary",
		label: "Estimated Annual Gross Salary",
		type: "currency",
		defaultValue: 12e5,
		min: 0,
		max: 1e8,
		step: 1e4,
		unit: "₹"
	}, {
		key: "remainingMonthsInYear",
		label: "Remaining Months in Financial Year",
		type: "number",
		defaultValue: 12,
		min: 1,
		max: 12,
		step: 1,
		unit: "months",
		helpText: "If you joined mid-year, enter the number of months left in the financial year."
	}],
	outputs: [
		{
			key: "monthlyTds",
			label: "Monthly TDS",
			unit: "₹",
			highlight: true
		},
		{
			key: "totalAnnualTax",
			label: "Total Annual Tax",
			unit: "₹"
		},
		{
			key: "averageTdsRate",
			label: "Average TDS Rate",
			unit: "%"
		}
	],
	chartTypes: ["pie", "bar"],
	generatesYearlyTable: true,
	icon: "receipt",
	faqs: [{
		question: "Why does my TDS change during the year?",
		answer: "TDS is based on your estimated ANNUAL income, recalculated whenever your salary changes, you receive a bonus, or you submit investment declarations. A bonus month often shows higher TDS because the employer recalculates the full year's tax and adjusts the remaining months."
	}, {
		question: "What if too much TDS was deducted?",
		answer: "If your total TDS deducted exceeds your actual tax liability for the year, you can claim a refund when filing your Income Tax Return (ITR)."
	}],
	category: {
		name: "Tax",
		slug: "tax"
	}
};
var gstConfig = {
	slug: "gst-calculator",
	name: "GST Calculator",
	shortDescription: "Add or remove GST from an amount, with CGST/SGST breakdown, under the current post-reform rate structure.",
	longDescription: "GST in India was significantly restructured effective 22 September 2025 (GST 2.0), simplifying the old 5-slab system (0%, 5%, 12%, 18%, 28%) down to primarily 0%, 5%, and 18%, with a new 40% slab for luxury and sin goods. This calculator uses the current rate structure.",
	formulaKey: "gst",
	inputs: [
		{
			key: "amount",
			label: "Amount",
			type: "currency",
			defaultValue: 1e4,
			min: 1,
			max: 1e8,
			step: 100,
			unit: "₹"
		},
		{
			key: "gstRate",
			label: "GST Rate",
			type: "select",
			defaultValue: 18,
			options: [
				{
					label: "0% (Exempt — essentials, education, healthcare)",
					value: 0
				},
				{
					label: "5% (Merit rate — daily essentials)",
					value: 5
				},
				{
					label: "18% (Standard rate — most goods & services)",
					value: 18
				},
				{
					label: "40% (Luxury/sin goods)",
					value: 40
				}
			]
		},
		{
			key: "calculationMode",
			label: "Calculation Mode",
			type: "select",
			defaultValue: 0,
			options: [{
				label: "Add GST (amount is pre-tax)",
				value: 0
			}, {
				label: "Remove GST (amount is tax-inclusive)",
				value: 1
			}]
		}
	],
	outputs: [
		{
			key: "taxableValue",
			label: "Taxable Value",
			unit: "₹"
		},
		{
			key: "gstAmount",
			label: "GST Amount",
			unit: "₹"
		},
		{
			key: "totalAmount",
			label: "Total Amount",
			unit: "₹",
			highlight: true
		}
	],
	chartTypes: ["pie"],
	generatesYearlyTable: false,
	icon: "percent",
	faqs: [{
		question: "What changed in GST 2.0?",
		answer: "Effective 22 September 2025, the GST Council simplified the old 5-slab structure (0%, 5%, 12%, 18%, 28%) into primarily two slabs — 5% and 18% — with a new 40% rate for luxury and sin goods like tobacco, pan masala, and premium vehicles. The old 12% and 28% slabs no longer apply to most goods."
	}, {
		question: "What's the difference between CGST, SGST, and IGST?",
		answer: "For sales within the same state, GST splits equally into CGST (collected by the central government) and SGST (collected by the state government). For inter-state sales, the full amount is charged as IGST (Integrated GST), collected by the central government and apportioned to the destination state."
	}],
	category: {
		name: "Tax",
		slug: "tax"
	}
};
var capitalGainsConfig = {
	slug: "capital-gains-calculator",
	name: "Capital Gains Tax Calculator",
	shortDescription: "Calculate LTCG or STCG tax on listed equity shares and equity mutual funds.",
	longDescription: "For equity shares and equity-oriented mutual funds, gains from holdings over 12 months qualify as Long-Term Capital Gains (LTCG), taxed at 12.5% on amounts exceeding ₹1.25 lakh per financial year. Gains from holdings of 12 months or less are Short-Term Capital Gains (STCG), taxed at a flat 20% with no exemption.",
	formulaKey: "capitalGains",
	inputs: [
		{
			key: "purchasePrice",
			label: "Purchase Price (Total)",
			type: "currency",
			defaultValue: 1e5,
			min: 0,
			max: 1e8,
			step: 1e3,
			unit: "₹"
		},
		{
			key: "salePrice",
			label: "Sale Price (Total)",
			type: "currency",
			defaultValue: 2e5,
			min: 0,
			max: 1e8,
			step: 1e3,
			unit: "₹"
		},
		{
			key: "holdingPeriodMonths",
			label: "Holding Period",
			type: "number",
			defaultValue: 18,
			min: 1,
			max: 600,
			step: 1,
			unit: "months",
			helpText: "More than 12 months qualifies for LTCG treatment on equity."
		},
		{
			key: "otherLtcgThisYear",
			label: "Other Equity LTCG Already Booked This FY",
			type: "currency",
			defaultValue: 0,
			min: 0,
			max: 1e7,
			step: 5e3,
			unit: "₹",
			helpText: "The ₹1.25 lakh LTCG exemption is shared across all your equity gains in a financial year, not per transaction."
		}
	],
	outputs: [
		{
			key: "totalGain",
			label: "Total Gain",
			unit: "₹"
		},
		{
			key: "taxAmount",
			label: "Tax Payable",
			unit: "₹",
			highlight: true
		},
		{
			key: "netProceedsAfterTax",
			label: "Net Proceeds After Tax",
			unit: "₹"
		}
	],
	chartTypes: ["pie"],
	generatesYearlyTable: false,
	icon: "trending-up",
	faqs: [{
		question: "Does this calculator work for debt funds or real estate?",
		answer: "No — this calculator is specifically for listed equity shares and equity-oriented mutual funds. Debt funds, real estate, and gold have different capital gains rules (not just different rates), so they need separate calculation logic."
	}, {
		question: "Is the ₹1.25 lakh LTCG exemption per transaction or per year?",
		answer: "It's a single combined limit per financial year across ALL your equity LTCG — not per stock, fund, or transaction. If you've already booked ₹80,000 of LTCG elsewhere this year, only ₹45,000 of additional exemption remains."
	}],
	category: {
		name: "Tax",
		slug: "tax"
	}
};
var fireConfig = {
	slug: "fire-calculator",
	name: "FIRE Calculator",
	shortDescription: "Calculate your Financial Independence, Retire Early (FIRE) number and the monthly SIP needed to reach it.",
	longDescription: "FIRE (Financial Independence, Retire Early) uses the 25x rule: you need 25 times your annual expenses invested to sustain a 4% annual withdrawal rate indefinitely. This calculator adjusts your current expenses for inflation and shows the monthly investment required to reach your target.",
	formulaKey: "fire",
	inputs: [
		{
			key: "currentMonthlyExpense",
			label: "Current Monthly Expenses",
			type: "currency",
			defaultValue: 5e4,
			min: 5e3,
			max: 1e6,
			step: 1e3,
			unit: "₹"
		},
		{
			key: "currentAge",
			label: "Current Age",
			type: "number",
			defaultValue: 30,
			min: 18,
			max: 60,
			step: 1,
			unit: "yrs"
		},
		{
			key: "targetFireAge",
			label: "Target FIRE Age",
			type: "number",
			defaultValue: 45,
			min: 25,
			max: 65,
			step: 1,
			unit: "yrs"
		},
		{
			key: "inflationRate",
			label: "Expected Inflation",
			type: "percent",
			defaultValue: 6,
			min: 3,
			max: 10,
			step: .5,
			unit: "%"
		},
		{
			key: "expectedReturnRate",
			label: "Expected Annual Return",
			type: "percent",
			defaultValue: 12,
			min: 6,
			max: 18,
			step: .5,
			unit: "%"
		},
		{
			key: "fireMultiplier",
			label: "FIRE Type",
			type: "select",
			defaultValue: 25,
			options: [
				{
					label: "Lean FIRE (15x — minimal lifestyle)",
					value: 15
				},
				{
					label: "Regular FIRE (25x — comfortable lifestyle)",
					value: 25
				},
				{
					label: "Fat FIRE (50x — luxury lifestyle)",
					value: 50
				}
			]
		},
		{
			key: "existingCorpus",
			label: "Existing Investments (earmarked for FIRE)",
			type: "currency",
			defaultValue: 0,
			min: 0,
			max: 1e8,
			step: 5e4,
			unit: "₹"
		}
	],
	outputs: [
		{
			key: "fireNumber",
			label: "FIRE Number",
			unit: "₹",
			highlight: true
		},
		{
			key: "requiredMonthlySip",
			label: "Required Monthly SIP",
			unit: "₹"
		},
		{
			key: "yearsToFire",
			label: "Years to FIRE",
			unit: "yrs"
		}
	],
	chartTypes: [
		"line",
		"pie",
		"bar"
	],
	generatesYearlyTable: true,
	icon: "flame",
	faqs: [{
		question: "Why 25x and not some other number?",
		answer: "25x comes from the 4% Safe Withdrawal Rate (1/25 = 4%), based on the Trinity Study using historical US market data. Since India has historically higher inflation (6-7% vs the US's 2-3%), many Indian financial advisors recommend a more conservative 28-33x multiplier instead."
	}, {
		question: "What's the difference between Lean, Regular, and Fat FIRE?",
		answer: "Lean FIRE (15x) targets a minimal, essentials-only lifestyle. Regular FIRE (25x) targets a comfortable middle-class lifestyle. Fat FIRE (50x) targets a fully unrestricted lifestyle with travel, premium healthcare, and discretionary spending intact."
	}],
	category: {
		name: "Personal Finance",
		slug: "personal-finance"
	}
};
var emergencyFundConfig = {
	slug: "emergency-fund-calculator",
	name: "Emergency Fund Calculator",
	shortDescription: "Calculate your ideal emergency fund target and how long it will take to build it.",
	longDescription: "An emergency fund covers unexpected expenses — job loss, medical emergencies, urgent repairs — without forcing you into debt or liquidating investments at a bad time. The standard guidance is 6 months of expenses for salaried employees, 9 for self-employed, and 12 for freelancers.",
	formulaKey: "emergencyFund",
	inputs: [
		{
			key: "monthlyEssentialExpenses",
			label: "Monthly Essential Expenses",
			type: "currency",
			defaultValue: 4e4,
			min: 5e3,
			max: 1e6,
			step: 1e3,
			unit: "₹",
			helpText: "Include rent/EMI, groceries, utilities, insurance — exclude discretionary spending."
		},
		{
			key: "coverageMonths",
			label: "Coverage Period",
			type: "select",
			defaultValue: 6,
			options: [
				{
					label: "3 months",
					value: 3
				},
				{
					label: "6 months (Salaried, standard)",
					value: 6
				},
				{
					label: "9 months (Self-employed)",
					value: 9
				},
				{
					label: "12 months (Freelancer/Gig)",
					value: 12
				}
			]
		},
		{
			key: "existingSavings",
			label: "Existing Emergency Savings",
			type: "currency",
			defaultValue: 0,
			min: 0,
			max: 1e7,
			step: 5e3,
			unit: "₹"
		},
		{
			key: "monthlyContribution",
			label: "Monthly Contribution Towards Fund",
			type: "currency",
			defaultValue: 5e3,
			min: 0,
			max: 5e5,
			step: 500,
			unit: "₹"
		},
		{
			key: "annualReturnRate",
			label: "Expected Return (Liquid Fund/Savings)",
			type: "percent",
			defaultValue: 4,
			min: 2,
			max: 8,
			step: .5,
			unit: "%"
		}
	],
	outputs: [
		{
			key: "targetAmount",
			label: "Target Amount",
			unit: "₹",
			highlight: true
		},
		{
			key: "remainingNeeded",
			label: "Still Needed",
			unit: "₹"
		},
		{
			key: "monthsToTarget",
			label: "Months to Reach Target",
			unit: "months"
		}
	],
	chartTypes: ["pie", "bar"],
	generatesYearlyTable: true,
	icon: "shield",
	faqs: [{
		question: "Where should I keep my emergency fund?",
		answer: "In safe, liquid instruments only — savings accounts, liquid mutual funds, or sweep-in FDs. Avoid equity, locked instruments like regular FDs or PPF, or anything with exit penalties, since you need guaranteed, immediate access during a crisis."
	}, {
		question: "Should I include EMIs in my essential expenses?",
		answer: "Yes — lenders don't pause payments during a personal emergency, so EMIs (home loan, car loan, etc.) should be included in your essential monthly expense figure."
	}],
	category: {
		name: "Personal Finance",
		slug: "personal-finance"
	}
};
var netWorthConfig = {
	slug: "net-worth-calculator",
	name: "Net Worth Calculator",
	shortDescription: "Calculate your net worth by listing your assets and liabilities — a financial health snapshot.",
	longDescription: "Net worth is the simplest measure of overall financial health: everything you own minus everything you owe. Tracking it over time (ideally reviewed annually) shows whether you're genuinely building wealth, regardless of income level.",
	formulaKey: "netWorth",
	inputs: [
		{
			key: "cashAndSavings",
			label: "Cash & Savings",
			type: "currency",
			defaultValue: 2e5,
			min: 0,
			max: 1e8,
			step: 5e3,
			unit: "₹"
		},
		{
			key: "investments",
			label: "Investments (MF, Stocks, FD, PPF, etc.)",
			type: "currency",
			defaultValue: 5e5,
			min: 0,
			max: 1e8,
			step: 1e4,
			unit: "₹"
		},
		{
			key: "realEstateValue",
			label: "Real Estate (Current Market Value)",
			type: "currency",
			defaultValue: 0,
			min: 0,
			max: 2e8,
			step: 1e5,
			unit: "₹"
		},
		{
			key: "otherAssets",
			label: "Other Assets (Vehicle, Gold, etc.)",
			type: "currency",
			defaultValue: 1e5,
			min: 0,
			max: 5e7,
			step: 5e3,
			unit: "₹"
		},
		{
			key: "homeLoanOutstanding",
			label: "Home Loan Outstanding",
			type: "currency",
			defaultValue: 0,
			min: 0,
			max: 2e8,
			step: 1e4,
			unit: "₹"
		},
		{
			key: "otherLoansOutstanding",
			label: "Other Loans Outstanding (Car, Personal, etc.)",
			type: "currency",
			defaultValue: 0,
			min: 0,
			max: 5e7,
			step: 5e3,
			unit: "₹"
		},
		{
			key: "creditCardDues",
			label: "Credit Card Dues",
			type: "currency",
			defaultValue: 0,
			min: 0,
			max: 5e6,
			step: 1e3,
			unit: "₹"
		}
	],
	outputs: [
		{
			key: "totalAssets",
			label: "Total Assets",
			unit: "₹"
		},
		{
			key: "totalLiabilities",
			label: "Total Liabilities",
			unit: "₹"
		},
		{
			key: "netWorth",
			label: "Net Worth",
			unit: "₹",
			highlight: true
		}
	],
	chartTypes: ["pie"],
	generatesYearlyTable: false,
	icon: "wallet",
	faqs: [{
		question: "Should I include my primary residence in net worth?",
		answer: "Most financial planners say yes, at current market value — but some prefer to track it separately since you can't easily access that value without selling. Consider tracking both 'net worth including home' and 'liquid net worth' (excluding it)."
	}, {
		question: "How often should I calculate my net worth?",
		answer: "Quarterly or annually is typical. Checking too frequently can cause unnecessary anxiety over short-term market fluctuations in your investments — net worth is a long-term trend indicator, not a daily scorecard."
	}],
	category: {
		name: "Personal Finance",
		slug: "personal-finance"
	}
};
var budgetConfig = {
	slug: "budget-calculator",
	name: "Budget Calculator (50/30/20 Rule)",
	shortDescription: "Compare your actual spending against the recommended 50/30/20 budgeting framework.",
	longDescription: "The 50/30/20 rule is a simple, widely-used budgeting framework: 50% of take-home income for needs, 30% for wants, and 20% for savings and debt repayment. This calculator shows the recommended split for your income and compares it to your actual spending.",
	formulaKey: "budget",
	inputs: [
		{
			key: "monthlyIncome",
			label: "Monthly Take-Home Income",
			type: "currency",
			defaultValue: 8e4,
			min: 5e3,
			max: 5e6,
			step: 1e3,
			unit: "₹"
		},
		{
			key: "actualNeeds",
			label: "Actual Spending: Needs",
			type: "currency",
			defaultValue: 4e4,
			min: 0,
			max: 5e6,
			step: 1e3,
			unit: "₹",
			helpText: "Rent/EMI, groceries, utilities, insurance, minimum debt payments."
		},
		{
			key: "actualWants",
			label: "Actual Spending: Wants",
			type: "currency",
			defaultValue: 25e3,
			min: 0,
			max: 5e6,
			step: 1e3,
			unit: "₹",
			helpText: "Dining out, entertainment, shopping, travel, subscriptions."
		},
		{
			key: "actualSavings",
			label: "Actual Spending: Savings & Investments",
			type: "currency",
			defaultValue: 15e3,
			min: 0,
			max: 5e6,
			step: 1e3,
			unit: "₹"
		}
	],
	outputs: [
		{
			key: "recommendedSavings",
			label: "Recommended Savings (20%)",
			unit: "₹"
		},
		{
			key: "actualSavings",
			label: "Your Actual Savings",
			unit: "₹",
			highlight: true
		},
		{
			key: "unallocated",
			label: "Unallocated / Deficit",
			unit: "₹"
		}
	],
	chartTypes: ["pie"],
	generatesYearlyTable: false,
	icon: "pie-chart",
	faqs: [{
		question: "Is the 50/30/20 rule right for everyone?",
		answer: "It's a useful starting point, not a strict rule. In high cost-of-living cities, needs may genuinely exceed 50% of income — in that case, focus on maximizing savings within your means rather than forcing an unrealistic split."
	}, {
		question: "Should EMIs count as 'needs' or 'savings'?",
		answer: "Loan EMIs (home, car, personal) are typically counted as 'needs' since they're mandatory payments. Extra/voluntary prepayments toward debt can be counted under 'savings', since they're discretionary debt reduction rather than a required minimum."
	}],
	category: {
		name: "Personal Finance",
		slug: "personal-finance"
	}
};
var debtPayoffConfig = {
	slug: "debt-payoff-calculator",
	name: "Debt Payoff Calculator (Snowball vs Avalanche)",
	shortDescription: "Compare the Snowball and Avalanche debt repayment strategies across up to 4 debts.",
	longDescription: "The Snowball method pays off your smallest balance first for quick psychological wins. The Avalanche method targets your highest interest rate first, which mathematically minimizes total interest paid. Both make minimum payments on every debt and roll extra payments onto one target debt at a time.",
	formulaKey: "debtPayoff",
	inputs: [
		{
			key: "debt1Balance",
			label: "Debt 1: Balance",
			type: "currency",
			defaultValue: 5e4,
			min: 0,
			max: 1e7,
			step: 1e3,
			unit: "₹"
		},
		{
			key: "debt1Rate",
			label: "Debt 1: Interest Rate",
			type: "percent",
			defaultValue: 36,
			min: 0,
			max: 45,
			step: .5,
			unit: "%"
		},
		{
			key: "debt1MinPayment",
			label: "Debt 1: Minimum Payment",
			type: "currency",
			defaultValue: 2500,
			min: 0,
			max: 5e5,
			step: 100,
			unit: "₹"
		},
		{
			key: "debt2Balance",
			label: "Debt 2: Balance",
			type: "currency",
			defaultValue: 2e5,
			min: 0,
			max: 1e7,
			step: 1e3,
			unit: "₹"
		},
		{
			key: "debt2Rate",
			label: "Debt 2: Interest Rate",
			type: "percent",
			defaultValue: 12,
			min: 0,
			max: 45,
			step: .5,
			unit: "%"
		},
		{
			key: "debt2MinPayment",
			label: "Debt 2: Minimum Payment",
			type: "currency",
			defaultValue: 6e3,
			min: 0,
			max: 5e5,
			step: 100,
			unit: "₹"
		},
		{
			key: "debt3Balance",
			label: "Debt 3: Balance (optional)",
			type: "currency",
			defaultValue: 0,
			min: 0,
			max: 1e7,
			step: 1e3,
			unit: "₹"
		},
		{
			key: "debt3Rate",
			label: "Debt 3: Interest Rate",
			type: "percent",
			defaultValue: 9,
			min: 0,
			max: 45,
			step: .5,
			unit: "%"
		},
		{
			key: "debt3MinPayment",
			label: "Debt 3: Minimum Payment",
			type: "currency",
			defaultValue: 0,
			min: 0,
			max: 5e5,
			step: 100,
			unit: "₹"
		},
		{
			key: "debt4Balance",
			label: "Debt 4: Balance (optional)",
			type: "currency",
			defaultValue: 0,
			min: 0,
			max: 1e7,
			step: 1e3,
			unit: "₹"
		},
		{
			key: "debt4Rate",
			label: "Debt 4: Interest Rate",
			type: "percent",
			defaultValue: 8.5,
			min: 0,
			max: 45,
			step: .5,
			unit: "%"
		},
		{
			key: "debt4MinPayment",
			label: "Debt 4: Minimum Payment",
			type: "currency",
			defaultValue: 0,
			min: 0,
			max: 5e5,
			step: 100,
			unit: "₹"
		},
		{
			key: "extraMonthlyPayment",
			label: "Extra Monthly Payment (beyond minimums)",
			type: "currency",
			defaultValue: 5e3,
			min: 0,
			max: 1e6,
			step: 500,
			unit: "₹"
		},
		{
			key: "method",
			label: "Repayment Method",
			type: "select",
			defaultValue: 0,
			options: [{
				label: "Snowball (smallest balance first)",
				value: 0
			}, {
				label: "Avalanche (highest interest rate first)",
				value: 1
			}]
		}
	],
	outputs: [
		{
			key: "totalMonths",
			label: "Months to Debt-Free",
			unit: "months",
			highlight: true
		},
		{
			key: "totalInterestPaid",
			label: "Total Interest Paid",
			unit: "₹"
		},
		{
			key: "totalDebt",
			label: "Total Debt",
			unit: "₹"
		}
	],
	chartTypes: ["line", "pie"],
	generatesYearlyTable: true,
	icon: "trending-down",
	faqs: [{
		question: "Which method should I choose?",
		answer: "Avalanche saves more money mathematically since it eliminates high-interest debt fastest. Snowball can be more sustainable for many people because clearing a full debt — even a small one — provides motivation to keep going. Try both in this calculator and see which fits your situation."
	}, {
		question: "Should I include my mortgage/home loan in this calculator?",
		answer: "Generally no, unless you specifically want to factor it into an aggressive payoff plan. Most people exclude long-term, low-interest secured debt like home loans and focus this method on higher-interest unsecured debt like credit cards and personal loans."
	}],
	category: {
		name: "Personal Finance",
		slug: "personal-finance"
	}
};
var futureValueConfig = {
	slug: "future-value-calculator",
	name: "Future Value Calculator",
	shortDescription: "Calculate the future value of a one-time investment plus optional periodic contributions, with flexible compounding.",
	longDescription: "Future Value (FV) tells you what a sum of money invested today — plus any periodic contributions — will grow to by a future date, given a rate of return and compounding frequency. This is the foundational time-value-of-money calculation behind most other investment calculators.",
	formulaKey: "futureValue",
	inputs: [
		{
			key: "presentValue",
			label: "Initial Investment",
			type: "currency",
			defaultValue: 1e5,
			min: 0,
			max: 1e8,
			step: 5e3,
			unit: "₹"
		},
		{
			key: "periodicContribution",
			label: "Periodic Contribution (optional)",
			type: "currency",
			defaultValue: 0,
			min: 0,
			max: 1e6,
			step: 500,
			unit: "₹",
			helpText: "Contributed at the same frequency as compounding (e.g. monthly if compounding monthly)."
		},
		{
			key: "annualRate",
			label: "Annual Rate of Return",
			type: "percent",
			defaultValue: 10,
			min: 1,
			max: 30,
			step: .5,
			unit: "%"
		},
		{
			key: "years",
			label: "Time Period",
			type: "years",
			defaultValue: 10,
			min: 1,
			max: 50,
			step: 1,
			unit: "yrs"
		},
		{
			key: "compoundingFrequency",
			label: "Compounding Frequency",
			type: "select",
			defaultValue: 1,
			options: [
				{
					label: "Annually",
					value: 1
				},
				{
					label: "Quarterly",
					value: 4
				},
				{
					label: "Monthly",
					value: 12
				}
			]
		}
	],
	outputs: [
		{
			key: "totalContributed",
			label: "Total Contributed",
			unit: "₹"
		},
		{
			key: "totalGrowth",
			label: "Growth",
			unit: "₹"
		},
		{
			key: "futureValue",
			label: "Future Value",
			unit: "₹",
			highlight: true
		}
	],
	chartTypes: [
		"line",
		"pie",
		"bar"
	],
	generatesYearlyTable: true,
	icon: "trending-up",
	faqs: [{
		question: "What's the difference between this and the SIP or Lumpsum calculators?",
		answer: "This is the general-purpose version that combines both: a one-time investment AND optional ongoing contributions, with a choice of compounding frequency. The SIP and Lumpsum calculators are specialized, simpler versions of the same underlying math."
	}],
	category: {
		name: "Investment",
		slug: "investment"
	}
};
var presentValueConfig = {
	slug: "present-value-calculator",
	name: "Present Value Calculator",
	shortDescription: "Calculate how much you need to invest today to reach a specific amount in the future.",
	longDescription: "Present Value (PV) answers the reverse question from Future Value: given a target amount you want in the future, how much would you need to invest today, at a given rate of return, to get there? This reflects the time value of money — a rupee today is worth more than a rupee in the future.",
	formulaKey: "presentValue",
	inputs: [
		{
			key: "futureValue",
			label: "Target Future Amount",
			type: "currency",
			defaultValue: 1e6,
			min: 1e3,
			max: 1e8,
			step: 1e4,
			unit: "₹"
		},
		{
			key: "annualRate",
			label: "Discount Rate (Annual)",
			type: "percent",
			defaultValue: 10,
			min: 1,
			max: 30,
			step: .5,
			unit: "%",
			helpText: "Your expected rate of return, used to 'discount' the future amount back to today's value."
		},
		{
			key: "years",
			label: "Time Period",
			type: "years",
			defaultValue: 5,
			min: 1,
			max: 50,
			step: 1,
			unit: "yrs"
		},
		{
			key: "compoundingFrequency",
			label: "Compounding Frequency",
			type: "select",
			defaultValue: 1,
			options: [
				{
					label: "Annually",
					value: 1
				},
				{
					label: "Quarterly",
					value: 4
				},
				{
					label: "Monthly",
					value: 12
				}
			]
		}
	],
	outputs: [
		{
			key: "presentValue",
			label: "Present Value (Needed Today)",
			unit: "₹",
			highlight: true
		},
		{
			key: "discountAmount",
			label: "Time Value Discount",
			unit: "₹"
		},
		{
			key: "futureValue",
			label: "Target Future Amount",
			unit: "₹"
		}
	],
	chartTypes: ["pie"],
	generatesYearlyTable: true,
	icon: "calculator",
	faqs: [{
		question: "Why is money today worth more than the same amount in the future?",
		answer: "Because money available today can be invested to earn a return, growing into a larger amount by that future date. The 'discount rate' represents that opportunity cost — the return you're giving up by not having the money now."
	}],
	category: {
		name: "Investment",
		slug: "investment"
	}
};
var goalPlanningConfig = {
	slug: "goal-planning-calculator",
	name: "Goal Planning Calculator",
	shortDescription: "Calculate the monthly SIP needed to reach any financial goal — a house, wedding, world trip, or anything else.",
	longDescription: "Whether you're saving for a home down payment, a wedding, or a dream vacation, this calculator works backward from your target amount and timeline to tell you exactly how much to invest each month, accounting for any existing savings and optional inflation adjustment on the goal itself.",
	formulaKey: "goalPlanning",
	inputs: [
		{
			key: "targetAmount",
			label: "Goal Amount (Today's Value)",
			type: "currency",
			defaultValue: 2e6,
			min: 1e4,
			max: 1e8,
			step: 5e4,
			unit: "₹"
		},
		{
			key: "yearsToGoal",
			label: "Years to Goal",
			type: "years",
			defaultValue: 5,
			min: 1,
			max: 40,
			step: 1,
			unit: "yrs"
		},
		{
			key: "expectedReturnRate",
			label: "Expected Annual Return",
			type: "percent",
			defaultValue: 12,
			min: 1,
			max: 25,
			step: .5,
			unit: "%"
		},
		{
			key: "inflationRate",
			label: "Goal Inflation Rate (optional)",
			type: "percent",
			defaultValue: 0,
			min: 0,
			max: 12,
			step: .5,
			unit: "%",
			helpText: "If your goal's cost will rise with inflation (e.g. property, education), enter an estimate here."
		},
		{
			key: "existingSavings",
			label: "Existing Savings (earmarked for this goal)",
			type: "currency",
			defaultValue: 0,
			min: 0,
			max: 5e7,
			step: 1e4,
			unit: "₹"
		}
	],
	outputs: [
		{
			key: "inflatedTarget",
			label: "Goal Amount (at target date)",
			unit: "₹"
		},
		{
			key: "requiredMonthlySip",
			label: "Required Monthly SIP",
			unit: "₹",
			highlight: true
		},
		{
			key: "remainingNeeded",
			label: "Remaining Corpus Needed",
			unit: "₹"
		}
	],
	chartTypes: [
		"line",
		"pie",
		"bar"
	],
	generatesYearlyTable: true,
	icon: "target",
	faqs: [{
		question: "Should I include inflation for every goal?",
		answer: "It depends on the goal. Costs like education, real estate, and weddings tend to rise with or above general inflation. A fixed-rupee goal (like a specific savings target) doesn't need an inflation adjustment."
	}],
	category: {
		name: "Investment",
		slug: "investment"
	}
};
var childEducationConfig = {
	slug: "child-education-calculator",
	name: "Child Education Calculator",
	shortDescription: "Calculate the monthly SIP needed to fund your child's future education, adjusted for education inflation.",
	longDescription: "Education costs in India have historically risen faster than general inflation, especially for professional and international programs. This calculator (built on the same goal-planning math used elsewhere on this site) helps you work backward from today's estimated cost to a monthly SIP target, adjusted for your assumed education inflation rate.",
	formulaKey: "goalPlanning",
	inputs: [
		{
			key: "targetAmount",
			label: "Estimated Cost Today",
			type: "currency",
			defaultValue: 25e5,
			min: 1e5,
			max: 5e7,
			step: 5e4,
			unit: "₹",
			helpText: "Research current costs for your child's likely course/college as a baseline."
		},
		{
			key: "yearsToGoal",
			label: "Years Until Education Begins",
			type: "years",
			defaultValue: 15,
			min: 1,
			max: 25,
			step: 1,
			unit: "yrs"
		},
		{
			key: "expectedReturnRate",
			label: "Expected Annual Return",
			type: "percent",
			defaultValue: 12,
			min: 1,
			max: 25,
			step: .5,
			unit: "%"
		},
		{
			key: "inflationRate",
			label: "Education Inflation Rate",
			type: "percent",
			defaultValue: 8,
			min: 4,
			max: 15,
			step: .5,
			unit: "%",
			helpText: "Education costs in India have historically risen faster than general inflation — 8-10% is a common planning assumption."
		},
		{
			key: "existingSavings",
			label: "Existing Savings (earmarked for education)",
			type: "currency",
			defaultValue: 0,
			min: 0,
			max: 5e7,
			step: 1e4,
			unit: "₹"
		}
	],
	outputs: [
		{
			key: "inflatedTarget",
			label: "Estimated Cost (at admission time)",
			unit: "₹"
		},
		{
			key: "requiredMonthlySip",
			label: "Required Monthly SIP",
			unit: "₹",
			highlight: true
		},
		{
			key: "remainingNeeded",
			label: "Remaining Corpus Needed",
			unit: "₹"
		}
	],
	chartTypes: [
		"line",
		"pie",
		"bar"
	],
	generatesYearlyTable: true,
	icon: "graduation-cap",
	faqs: [{
		question: "Why is education inflation higher than general inflation?",
		answer: "Private education costs (tuition, hostel, study-abroad expenses) have historically grown faster than the general Consumer Price Index in India, often in the 8-12% range, driven by rising demand for quality education and currency depreciation for overseas programs."
	}, {
		question: "What if I don't know which course or college my child will choose?",
		answer: "Use a reasonable range based on similar programs today (e.g. a private engineering degree, an MBA, or a study-abroad program) as your baseline 'cost today' input, and revisit this calculator every few years as plans become clearer."
	}],
	category: {
		name: "Investment",
		slug: "investment"
	}
};
var wealthConfig = {
	slug: "wealth-calculator",
	name: "Wealth Calculator",
	shortDescription: "Project your total wealth from combining a one-time lumpsum investment with an ongoing monthly SIP.",
	longDescription: "Many investors do both at once — investing a bonus or windfall as a lumpsum while also running a regular monthly SIP. This calculator combines both components (using the same verified SIP and lumpsum math used elsewhere on this site) to show your total projected wealth.",
	formulaKey: "wealth",
	inputs: [
		{
			key: "initialLumpsum",
			label: "Initial Lumpsum Investment",
			type: "currency",
			defaultValue: 2e5,
			min: 0,
			max: 5e7,
			step: 1e4,
			unit: "₹"
		},
		{
			key: "monthlySip",
			label: "Monthly SIP",
			type: "currency",
			defaultValue: 1e4,
			min: 0,
			max: 1e6,
			step: 500,
			unit: "₹"
		},
		{
			key: "annualReturnRate",
			label: "Expected Annual Return",
			type: "percent",
			defaultValue: 12,
			min: 1,
			max: 25,
			step: .5,
			unit: "%"
		},
		{
			key: "investmentPeriodYears",
			label: "Investment Period",
			type: "years",
			defaultValue: 15,
			min: 1,
			max: 40,
			step: 1,
			unit: "yrs"
		}
	],
	outputs: [
		{
			key: "totalInvested",
			label: "Total Invested",
			unit: "₹"
		},
		{
			key: "totalGrowth",
			label: "Total Growth",
			unit: "₹"
		},
		{
			key: "totalWealth",
			label: "Total Wealth",
			unit: "₹",
			highlight: true
		}
	],
	chartTypes: [
		"line",
		"pie",
		"bar"
	],
	generatesYearlyTable: true,
	icon: "trending-up",
	faqs: [{
		question: "How is this different from just adding the SIP and Lumpsum calculators separately?",
		answer: "Mathematically it's the same result — this calculator simply combines both calculations in one place so you can see your total wealth picture (and a single combined chart/table) without running two separate calculators and adding the numbers yourself."
	}],
	category: {
		name: "Investment",
		slug: "investment"
	}
};
var humanLifeValueConfig = {
	slug: "human-life-value-calculator",
	name: "Human Life Value Calculator",
	shortDescription: "Calculate the life insurance cover you need using the Income Replacement Method.",
	longDescription: "Human Life Value (HLV) estimates the economic value of your future income to your family, helping you choose adequate life insurance coverage. This calculator uses the present-value income replacement method, which accounts for the time value of money — giving a more accurate (and typically lower) estimate than simply multiplying your income by your remaining working years.",
	formulaKey: "humanLifeValue",
	inputs: [
		{
			key: "annualIncome",
			label: "Annual Income",
			type: "currency",
			defaultValue: 1e6,
			min: 1e5,
			max: 1e8,
			step: 5e4,
			unit: "₹"
		},
		{
			key: "personalExpenses",
			label: "Annual Personal Expenses",
			type: "currency",
			defaultValue: 2e5,
			min: 0,
			max: 1e7,
			step: 1e4,
			unit: "₹",
			helpText: "Expenses spent only on yourself (not contributing to family support) — subtracted from income."
		},
		{
			key: "currentAge",
			label: "Current Age",
			type: "number",
			defaultValue: 35,
			min: 18,
			max: 60,
			step: 1,
			unit: "yrs"
		},
		{
			key: "retirementAge",
			label: "Planned Retirement Age",
			type: "number",
			defaultValue: 60,
			min: 45,
			max: 70,
			step: 1,
			unit: "yrs"
		},
		{
			key: "outstandingLiabilities",
			label: "Outstanding Liabilities (loans, etc.)",
			type: "currency",
			defaultValue: 0,
			min: 0,
			max: 1e8,
			step: 5e4,
			unit: "₹"
		},
		{
			key: "existingSavingsAndCover",
			label: "Existing Savings & Life Insurance Cover",
			type: "currency",
			defaultValue: 0,
			min: 0,
			max: 1e8,
			step: 5e4,
			unit: "₹"
		},
		{
			key: "discountRate",
			label: "Discount Rate (0 = simple multiplication)",
			type: "percent",
			defaultValue: 6,
			min: 0,
			max: 12,
			step: .5,
			unit: "%",
			helpText: "Set to 0% to use the simple 'income × years' rule of thumb instead of present-value discounting."
		}
	],
	outputs: [
		{
			key: "hlvBeforeAdjustments",
			label: "Income Replacement Need",
			unit: "₹"
		},
		{
			key: "recommendedCover",
			label: "Recommended Life Cover",
			unit: "₹",
			highlight: true
		},
		{
			key: "remainingWorkingYears",
			label: "Remaining Working Years",
			unit: "yrs"
		}
	],
	chartTypes: ["pie"],
	generatesYearlyTable: false,
	icon: "shield",
	faqs: [{
		question: "Why does the discounted version give a lower number than income × years?",
		answer: "Because money needed 20-30 years from now is worth less in today's terms than money needed next year. The present-value method correctly accounts for the fact that your family's insurance payout, if invested, would itself earn returns over time — so they need less than the full nominal sum."
	}, {
		question: "Should I subtract my existing investments from my insurance need?",
		answer: "Yes — any savings, investments, or existing life cover already earmarked for your family's future reduces the additional insurance you need to buy."
	}],
	category: {
		name: "Insurance",
		slug: "insurance"
	}
};
var breakEvenConfig = {
	slug: "break-even-calculator",
	name: "Break-Even Point Calculator",
	shortDescription: "Calculate how many units you need to sell to cover your fixed and variable costs.",
	longDescription: "The break-even point is where your total revenue equals your total costs — neither profit nor loss. Knowing this number helps with pricing decisions, sales targets, and understanding how much margin of safety your current sales volume provides.",
	formulaKey: "breakEven",
	inputs: [
		{
			key: "fixedCosts",
			label: "Monthly Fixed Costs",
			type: "currency",
			defaultValue: 5e4,
			min: 0,
			max: 1e7,
			step: 1e3,
			unit: "₹",
			helpText: "Rent, salaries, insurance — costs that don't change with sales volume."
		},
		{
			key: "sellingPricePerUnit",
			label: "Selling Price per Unit",
			type: "currency",
			defaultValue: 500,
			min: 1,
			max: 1e6,
			step: 10,
			unit: "₹"
		},
		{
			key: "variableCostPerUnit",
			label: "Variable Cost per Unit",
			type: "currency",
			defaultValue: 200,
			min: 0,
			max: 1e6,
			step: 10,
			unit: "₹",
			helpText: "Cost of materials, labor, and other costs that scale with each unit sold."
		},
		{
			key: "currentMonthlyUnits",
			label: "Current Monthly Units Sold (optional)",
			type: "number",
			defaultValue: 150,
			min: 0,
			max: 1e6,
			step: 10,
			unit: "units"
		}
	],
	outputs: [
		{
			key: "breakEvenUnits",
			label: "Break-Even Units",
			unit: "units",
			highlight: true
		},
		{
			key: "breakEvenRevenue",
			label: "Break-Even Revenue",
			unit: "₹"
		},
		{
			key: "contributionMargin",
			label: "Contribution Margin per Unit",
			unit: "₹"
		}
	],
	chartTypes: ["pie"],
	generatesYearlyTable: false,
	icon: "bar-chart-2",
	faqs: [{
		question: "What's the difference between break-even units and break-even revenue?",
		answer: "Break-even units is the number of products/services you need to sell. Break-even revenue is the rupee amount that represents — useful when comparing against your sales targets or revenue goals directly."
	}, {
		question: "What is margin of safety?",
		answer: "Margin of safety shows how far your current sales are above (or below) your break-even point, as a percentage. A higher margin of safety means more cushion against a sales downturn before you start losing money."
	}],
	category: {
		name: "Business",
		slug: "business"
	}
};
var roiConfig = {
	slug: "roi-calculator",
	name: "ROI Calculator",
	shortDescription: "Calculate the return on investment for any business or personal investment, with an annualized rate for comparison.",
	longDescription: "ROI (Return on Investment) measures the profitability of an investment as a percentage of its cost. This calculator also computes an annualized ROI, which lets you fairly compare investments held for different lengths of time — the same way CAGR works for portfolio investments.",
	formulaKey: "roi",
	inputs: [
		{
			key: "investmentCost",
			label: "Investment Cost",
			type: "currency",
			defaultValue: 5e5,
			min: 1,
			max: 1e8,
			step: 1e4,
			unit: "₹"
		},
		{
			key: "finalValue",
			label: "Final Value / Returns",
			type: "currency",
			defaultValue: 75e4,
			min: 0,
			max: 1e8,
			step: 1e4,
			unit: "₹"
		},
		{
			key: "years",
			label: "Time Period",
			type: "years",
			defaultValue: 3,
			min: 1,
			max: 30,
			step: 1,
			unit: "yrs"
		}
	],
	outputs: [
		{
			key: "netProfit",
			label: "Net Profit",
			unit: "₹"
		},
		{
			key: "roiPercent",
			label: "Total ROI",
			unit: "%",
			highlight: true
		},
		{
			key: "annualizedRoiPercent",
			label: "Annualized ROI",
			unit: "%"
		}
	],
	chartTypes: ["pie"],
	generatesYearlyTable: false,
	icon: "trending-up",
	faqs: [{
		question: "Why do I need an annualized ROI if I already have total ROI?",
		answer: "Total ROI doesn't account for how long it took to achieve. A 50% ROI over 1 year is far better than a 50% ROI over 10 years — annualizing converts both into a comparable yearly rate, the same way CAGR works for investment returns."
	}],
	category: {
		name: "Business",
		slug: "business"
	}
};
var profitMarginConfig = {
	slug: "profit-margin-calculator",
	name: "Profit Margin Calculator",
	shortDescription: "Calculate your gross, operating, and net profit margins from revenue and cost figures.",
	longDescription: "Profit margin measures how much of your revenue translates into actual profit at different stages: gross margin (after direct production costs), operating margin (after running the business), and net margin (the final bottom line after taxes and interest).",
	formulaKey: "profitMargin",
	inputs: [
		{
			key: "revenue",
			label: "Total Revenue",
			type: "currency",
			defaultValue: 1e6,
			min: 1,
			max: 1e9,
			step: 1e4,
			unit: "₹"
		},
		{
			key: "cogs",
			label: "Cost of Goods Sold (COGS)",
			type: "currency",
			defaultValue: 4e5,
			min: 0,
			max: 1e9,
			step: 1e4,
			unit: "₹"
		},
		{
			key: "operatingExpenses",
			label: "Operating Expenses",
			type: "currency",
			defaultValue: 25e4,
			min: 0,
			max: 1e9,
			step: 1e4,
			unit: "₹",
			helpText: "Rent, salaries, marketing, admin — costs of running the business beyond direct production."
		},
		{
			key: "taxesAndInterest",
			label: "Taxes & Interest",
			type: "currency",
			defaultValue: 5e4,
			min: 0,
			max: 1e9,
			step: 5e3,
			unit: "₹"
		}
	],
	outputs: [
		{
			key: "grossMarginPercent",
			label: "Gross Margin",
			unit: "%"
		},
		{
			key: "operatingMarginPercent",
			label: "Operating Margin",
			unit: "%"
		},
		{
			key: "netMarginPercent",
			label: "Net Margin",
			unit: "%",
			highlight: true
		}
	],
	chartTypes: ["pie"],
	generatesYearlyTable: false,
	icon: "percent",
	faqs: [{
		question: "What's a 'good' profit margin?",
		answer: "It varies enormously by industry — software businesses often see 70-90% gross margins, while retail typically runs 20-40%. Compare your margins against your specific industry's benchmarks rather than a universal target."
	}, {
		question: "What's the difference between gross margin and net margin?",
		answer: "Gross margin only accounts for direct production costs (COGS). Net margin accounts for everything — production, operating expenses, taxes, and interest — giving the true bottom-line profitability of the business."
	}],
	category: {
		name: "Business",
		slug: "business"
	}
};
var termInsuranceCoverageConfig = {
	slug: "term-insurance-calculator",
	name: "Term Insurance Coverage Calculator",
	shortDescription: "Find the recommended term insurance sum assured based on your income, dependents, and liabilities — not a premium quote.",
	longDescription: "Term insurance premiums are set by each insurer's own actuarial models, so there's no public formula to calculate an exact premium — get real quotes directly from insurers for that. This calculator instead estimates how much COVER you should buy, using the income-multiplier rule of thumb (10-20x annual income) used consistently across Indian insurers.",
	formulaKey: "termInsuranceCoverage",
	inputs: [
		{
			key: "annualIncome",
			label: "Annual Income",
			type: "currency",
			defaultValue: 1e6,
			min: 1e5,
			max: 1e8,
			step: 5e4,
			unit: "₹"
		},
		{
			key: "incomeMultiplier",
			label: "Income Multiplier",
			type: "select",
			defaultValue: 15,
			options: [
				{
					label: "10x (Conservative, few dependents)",
					value: 10
				},
				{
					label: "15x (Standard)",
					value: 15
				},
				{
					label: "20x (Higher liabilities/dependents)",
					value: 20
				}
			]
		},
		{
			key: "numberOfDependents",
			label: "Number of Dependents",
			type: "number",
			defaultValue: 2,
			min: 0,
			max: 10,
			step: 1,
			unit: "people"
		},
		{
			key: "outstandingLiabilities",
			label: "Outstanding Liabilities (loans)",
			type: "currency",
			defaultValue: 0,
			min: 0,
			max: 1e8,
			step: 5e4,
			unit: "₹"
		},
		{
			key: "existingCoverAndAssets",
			label: "Existing Cover & Liquid Assets",
			type: "currency",
			defaultValue: 0,
			min: 0,
			max: 1e8,
			step: 5e4,
			unit: "₹"
		}
	],
	outputs: [
		{
			key: "baseCover",
			label: "Income Replacement Cover",
			unit: "₹"
		},
		{
			key: "recommendedCover",
			label: "Recommended Sum Assured",
			unit: "₹",
			highlight: true
		},
		{
			key: "totalNeed",
			label: "Total Coverage Need",
			unit: "₹"
		}
	],
	chartTypes: ["pie"],
	generatesYearlyTable: false,
	icon: "shield",
	faqs: [{
		question: "Why doesn't this calculator show me a premium amount?",
		answer: "Because there's no universal formula — each insurer prices premiums using their own proprietary actuarial mortality tables, medical underwriting, and risk models. The same coverage can cost meaningfully different amounts at different insurers. Use this calculator to determine how much cover you need, then get actual quotes from insurers for premium comparison."
	}, {
		question: "Should I use this or the Human Life Value calculator?",
		answer: "The Human Life Value calculator gives a more precise, income-based estimate using present-value discounting. This calculator uses the simpler industry rule-of-thumb (income multiplier). Using both and comparing the results is a reasonable way to sanity-check your coverage decision."
	}],
	category: {
		name: "Insurance",
		slug: "insurance"
	}
};
var healthInsuranceCoverageConfig = {
	slug: "health-insurance-calculator",
	name: "Health Insurance Coverage Calculator",
	shortDescription: "Find the recommended health insurance sum insured for your family based on city tier and income — not a premium quote.",
	longDescription: "Like term insurance, health insurance premiums are set by each insurer's own underwriting — multiple industry sources confirm identical coverage can vary 20-40% in price between insurers. This calculator instead estimates how much SUM INSURED you should target, using city-tier and income-based benchmarks that converge across independent sources.",
	formulaKey: "healthInsuranceCoverage",
	inputs: [
		{
			key: "annualIncome",
			label: "Annual Household Income",
			type: "currency",
			defaultValue: 12e5,
			min: 1e5,
			max: 1e8,
			step: 5e4,
			unit: "₹"
		},
		{
			key: "cityTier",
			label: "City Tier",
			type: "select",
			defaultValue: 1,
			options: [
				{
					label: "Metro (Delhi, Mumbai, Bangalore, etc.)",
					value: 1
				},
				{
					label: "Tier-2 City",
					value: 2
				},
				{
					label: "Tier-3 City",
					value: 3
				}
			]
		},
		{
			key: "familySize",
			label: "Family Size (for floater plan)",
			type: "number",
			defaultValue: 4,
			min: 1,
			max: 10,
			step: 1,
			unit: "people"
		},
		{
			key: "hasChronicCondition",
			label: "Any Family Member with Chronic Condition?",
			type: "select",
			defaultValue: 0,
			options: [{
				label: "No",
				value: 0
			}, {
				label: "Yes",
				value: 1
			}]
		}
	],
	outputs: [
		{
			key: "recommendedCover",
			label: "Recommended Base Sum Insured",
			unit: "₹",
			highlight: true
		},
		{
			key: "superTopUpRecommended",
			label: "Recommended Super Top-Up",
			unit: "₹"
		},
		{
			key: "totalRecommendedProtection",
			label: "Total Recommended Protection",
			unit: "₹"
		}
	],
	chartTypes: ["pie"],
	generatesYearlyTable: false,
	icon: "heart",
	faqs: [{
		question: "What is a super top-up plan?",
		answer: "A super top-up pays for hospitalization costs that exceed your base policy's deductible, aggregating all claims in a year before kicking in. Combining a smaller base policy with a super top-up typically costs far less than one large standalone policy of the same total coverage."
	}, {
		question: "Why does this not give me a premium estimate?",
		answer: "Health insurance premiums depend on age, medical history, city, sum insured, and add-ons — all assessed by each insurer's own underwriting, with no universal public formula. Get actual quotes from insurers once you know your target coverage amount."
	}],
	category: {
		name: "Insurance",
		slug: "insurance"
	}
};
var swpConfig = {
	slug: "swp-calculator",
	name: "SWP Calculator",
	shortDescription: "Calculate how long your investment corpus will last with regular monthly withdrawals.",
	longDescription: "A Systematic Withdrawal Plan (SWP) lets you withdraw a fixed amount regularly from a mutual fund investment while the remaining corpus stays invested and continues to grow. Commonly used by retirees for regular income, this calculator shows how long your corpus survives at your chosen withdrawal rate.",
	formulaKey: "swp",
	inputs: [
		{
			key: "initialInvestment",
			label: "Initial Investment",
			type: "currency",
			defaultValue: 1e6,
			min: 1e4,
			max: 1e8,
			step: 5e4,
			unit: "₹"
		},
		{
			key: "monthlyWithdrawal",
			label: "Monthly Withdrawal",
			type: "currency",
			defaultValue: 1e4,
			min: 500,
			max: 5e6,
			step: 500,
			unit: "₹"
		},
		{
			key: "annualReturnRate",
			label: "Expected Annual Return",
			type: "percent",
			defaultValue: 8,
			min: 1,
			max: 20,
			step: .5,
			unit: "%",
			helpText: "Debt-oriented funds (lower risk) are typically recommended for SWP since you need stability, not growth."
		},
		{
			key: "withdrawalPeriodYears",
			label: "Withdrawal Period",
			type: "years",
			defaultValue: 10,
			min: 1,
			max: 40,
			step: 1,
			unit: "yrs"
		}
	],
	outputs: [
		{
			key: "totalWithdrawn",
			label: "Total Withdrawn",
			unit: "₹"
		},
		{
			key: "finalBalance",
			label: "Final Balance",
			unit: "₹",
			highlight: true
		},
		{
			key: "monthsUntilDepleted",
			label: "Time to depletion",
			unit: "months"
		}
	],
	chartTypes: ["line", "pie"],
	generatesYearlyTable: true,
	icon: "trending-down",
	faqs: [{
		question: "What happens if my withdrawal rate is too high?",
		answer: "If you withdraw more than your investment earns, your corpus depletes faster and may run out before your planned withdrawal period ends. This calculator's 'months until depleted' output helps you check this before committing to a withdrawal plan."
	}, {
		question: "How is SWP taxed?",
		answer: "Each withdrawal is treated as a partial redemption and taxed as capital gains based on the type of fund and holding period — not as regular income. For equity funds, gains are typically more tax-efficient than equivalent interest income from fixed deposits."
	}],
	category: {
		name: "Investment",
		slug: "investment"
	}
};
var goldLoanConfig = {
	slug: "gold-loan-calculator",
	name: "Gold Loan Calculator",
	shortDescription: "Calculate your eligible gold loan amount and EMI based on your gold's weight, purity, and current rate.",
	longDescription: "Gold loans let you borrow against pledged gold jewelry or coins, typically at lower rates than personal loans. As of April 2026, RBI uses a tiered LTV (Loan-to-Value) structure: up to 85% for loans up to ₹2.5 lakh, 80% for ₹2.5-5 lakh, and 75% above ₹5 lakh.",
	formulaKey: "goldLoan",
	inputs: [
		{
			key: "goldWeightGrams",
			label: "Gold Weight",
			type: "number",
			defaultValue: 50,
			min: 1,
			max: 5e3,
			step: 1,
			unit: "grams"
		},
		{
			key: "goldPurityKarat",
			label: "Gold Purity",
			type: "select",
			defaultValue: 22,
			options: [
				{
					label: "24 Karat (99.9% pure)",
					value: 24
				},
				{
					label: "22 Karat (91.6% pure, standard jewelry)",
					value: 22
				},
				{
					label: "18 Karat (75% pure)",
					value: 18
				}
			]
		},
		{
			key: "goldRatePerGram24k",
			label: "Current 24K Gold Rate (per gram)",
			type: "currency",
			defaultValue: 9500,
			min: 1e3,
			max: 5e4,
			step: 100,
			unit: "₹",
			helpText: "Check current gold rates — this fluctuates daily and significantly affects your loan eligibility."
		},
		{
			key: "annualInterestRate",
			label: "Interest Rate (Annual)",
			type: "percent",
			defaultValue: 9,
			min: 7,
			max: 27,
			step: .25,
			unit: "%",
			helpText: "Banks typically offer 8.5-12%; NBFCs offer faster processing but higher rates (up to 27%)."
		},
		{
			key: "tenureMonths",
			label: "Tenure",
			type: "number",
			defaultValue: 12,
			min: 3,
			max: 36,
			step: 1,
			unit: "months"
		}
	],
	outputs: [
		{
			key: "eligibleLoanAmount",
			label: "Eligible Loan Amount",
			unit: "₹",
			highlight: true
		},
		{
			key: "emi",
			label: "Monthly EMI",
			unit: "₹"
		},
		{
			key: "totalInterest",
			label: "Total Interest",
			unit: "₹"
		}
	],
	chartTypes: ["pie"],
	generatesYearlyTable: false,
	icon: "coins",
	faqs: [{
		question: "Why did the LTV change in 2026?",
		answer: "Effective April 1, 2026, the RBI introduced a tiered LTV structure to give smaller borrowers access to a higher loan-to-value ratio (85% for loans up to ₹2.5 lakh) while keeping the ceiling at 75% for larger loans above ₹5 lakh, replacing the earlier flat 75% rule across all loan sizes."
	}, {
		question: "Can I choose bullet repayment instead of EMI?",
		answer: "Yes — many lenders offer bullet repayment (pay all interest and principal at the end of the tenure) as an alternative to monthly EMIs, which can suit borrowers expecting a lump sum inflow before the loan matures."
	}],
	category: {
		name: "Loans",
		slug: "loans"
	}
};
var businessLoanConfig = {
	slug: "business-loan-calculator",
	name: "Business Loan EMI Calculator",
	shortDescription: "Calculate your business loan EMI and total interest for working capital or expansion financing.",
	longDescription: "Business loans in India typically range from 10-20% interest depending on the lender, your business vintage, turnover, and credit profile, with tenures generally up to 5-7 years for term loans.",
	formulaKey: "emi",
	inputs: [
		{
			key: "loanAmount",
			label: "Business Loan Amount",
			type: "currency",
			defaultValue: 1e6,
			min: 5e4,
			max: 5e7,
			step: 5e4,
			unit: "₹"
		},
		{
			key: "annualInterestRate",
			label: "Interest Rate (Annual)",
			type: "percent",
			defaultValue: 14,
			min: 8,
			max: 30,
			step: .5,
			unit: "%",
			helpText: "Rates vary widely based on business vintage, turnover, collateral, and credit profile."
		},
		{
			key: "loanTenureYears",
			label: "Loan Tenure",
			type: "years",
			defaultValue: 5,
			min: 1,
			max: 10,
			step: 1,
			unit: "yrs"
		}
	],
	outputs: [
		{
			key: "emi",
			label: "Monthly EMI",
			unit: "₹",
			highlight: true
		},
		{
			key: "totalInterest",
			label: "Total Interest",
			unit: "₹"
		},
		{
			key: "totalPayment",
			label: "Total Payment",
			unit: "₹"
		}
	],
	chartTypes: [
		"line",
		"pie",
		"bar"
	],
	generatesYearlyTable: true,
	icon: "briefcase",
	faqs: [{
		question: "What factors most affect my business loan interest rate?",
		answer: "Business vintage (how long you've operated), annual turnover, credit score (both personal and business), collateral offered, and the lender's assessment of your industry's risk all influence the rate offered."
	}, {
		question: "Is business loan interest tax-deductible?",
		answer: "Yes — interest paid on a business loan used for business purposes is generally deductible as a business expense, reducing your taxable business income. Consult a CA for your specific structure."
	}],
	category: {
		name: "Loans",
		slug: "loans"
	}
};
var prepaymentConfig = {
	slug: "loan-prepayment-calculator",
	name: "Loan Prepayment Calculator",
	shortDescription: "Calculate how much interest you'll save and how much earlier you'll finish your loan by prepaying.",
	longDescription: "Making extra payments toward your loan principal — whether a one-time lumpsum or ongoing additional monthly amounts — reduces your total interest cost and shortens your loan tenure, since your EMI stays the same but more of each payment goes toward principal.",
	formulaKey: "prepayment",
	inputs: [
		{
			key: "loanAmount",
			label: "Original Loan Amount",
			type: "currency",
			defaultValue: 3e6,
			min: 5e4,
			max: 2e8,
			step: 5e4,
			unit: "₹"
		},
		{
			key: "annualInterestRate",
			label: "Interest Rate (Annual)",
			type: "percent",
			defaultValue: 8.5,
			min: 1,
			max: 25,
			step: .05,
			unit: "%"
		},
		{
			key: "originalTenureYears",
			label: "Original Tenure",
			type: "years",
			defaultValue: 20,
			min: 1,
			max: 30,
			step: 1,
			unit: "yrs"
		},
		{
			key: "oneTimePrepayment",
			label: "One-Time Prepayment Amount",
			type: "currency",
			defaultValue: 5e5,
			min: 0,
			max: 1e8,
			step: 1e4,
			unit: "₹"
		},
		{
			key: "prepaymentMonth",
			label: "Prepayment Made in Month",
			type: "number",
			defaultValue: 24,
			min: 1,
			max: 360,
			step: 1,
			unit: "month",
			helpText: "Which month of the loan you'll make this lumpsum prepayment."
		},
		{
			key: "recurringExtraPayment",
			label: "Additional Monthly Payment (optional)",
			type: "currency",
			defaultValue: 0,
			min: 0,
			max: 1e6,
			step: 500,
			unit: "₹",
			helpText: "An extra amount paid every month on top of your regular EMI."
		}
	],
	outputs: [
		{
			key: "interestSaved",
			label: "Interest Saved",
			unit: "₹",
			highlight: true
		},
		{
			key: "tenureReducedMonths",
			label: "Tenure Reduced By",
			unit: "months"
		},
		{
			key: "newTotalMonths",
			label: "New Loan Duration",
			unit: "months"
		}
	],
	chartTypes: ["line", "pie"],
	generatesYearlyTable: true,
	icon: "trending-down",
	faqs: [{
		question: "Should I prepay or invest the extra money instead?",
		answer: "Compare your loan's interest rate against your expected investment return. If your loan rate is higher than what you'd reliably earn investing, prepaying is usually the better choice — especially for high-interest loans without significant tax benefits."
	}, {
		question: "Are there prepayment penalties?",
		answer: "For floating-rate home loans, RBI rules prohibit prepayment penalties for individual borrowers. Fixed-rate loans and other loan types may still carry prepayment charges — check your loan agreement."
	}],
	category: {
		name: "Loans",
		slug: "loans"
	}
};
var advanceTaxConfig = {
	slug: "advance-tax-calculator",
	name: "Advance Tax Calculator",
	shortDescription: "Estimate advance tax under the standard four-instalment schedule. Exemptions and special schedules are excluded.",
	longDescription: "This estimate uses a net liability threshold of ₹10,000 after TDS. It assumes the standard schedule and does not determine eligibility for exemptions or the special schedule for presumptive income.",
	formulaKey: "advanceTax",
	inputs: [{
		key: "estimatedAnnualTaxLiability",
		label: "Estimated Annual Tax Liability",
		type: "currency",
		defaultValue: 15e4,
		min: 0,
		max: 1e8,
		step: 5e3,
		unit: "₹",
		helpText: "Use the Income Tax Calculator to estimate this based on your total income."
	}, {
		key: "tdsAlreadyDeducted",
		label: "TDS/TCS Already Deducted (or expected)",
		type: "currency",
		defaultValue: 6e4,
		min: 0,
		max: 1e8,
		step: 5e3,
		unit: "₹"
	}],
	outputs: [
		{
			key: "netTaxLiability",
			label: "Net Tax Liability (after TDS)",
			unit: "₹"
		},
		{
			key: "totalAdvanceTaxPayable",
			label: "Total Advance Tax Payable",
			unit: "₹",
			highlight: true
		},
		{
			key: "firstInstallment",
			label: "First Installment (15 June)",
			unit: "₹"
		}
	],
	chartTypes: ["pie", "bar"],
	generatesYearlyTable: true,
	icon: "calendar",
	faqs: [{
		question: "Who is exempt from paying advance tax?",
		answer: "Resident senior citizens (60+) who don't have business or professional income are exempt from advance tax, regardless of their tax liability. Most salaried individuals whose entire income is covered by employer TDS also don't need to pay separately, since their tax is already deducted throughout the year."
	}, {
		question: "What happens if I miss an installment deadline?",
		answer: "You'll owe interest at 1% per month on the shortfall under the relevant sections of the Income Tax Act. Paying at least 12% of your liability by June and 36% by September can help you avoid this interest on those specific installments."
	}],
	category: {
		name: "Tax",
		slug: "tax"
	}
};
var mutualFundComparisonConfig = {
	slug: "mutual-fund-comparison-calculator",
	name: "Mutual Fund Comparison Calculator",
	shortDescription: "Compare the projected SIP returns of two mutual funds side by side, accounting for expense ratios.",
	longDescription: "Compare two funds by their assumed gross return and expense ratio to see how the net return (what you actually receive) compounds differently over time — even a 0.5% expense ratio difference can meaningfully affect your final corpus over a long horizon.",
	formulaKey: "mutualFundComparison",
	inputs: [
		{
			key: "monthlyInvestment",
			label: "Monthly SIP Amount",
			type: "currency",
			defaultValue: 1e4,
			min: 500,
			max: 1e6,
			step: 500,
			unit: "₹"
		},
		{
			key: "investmentPeriodYears",
			label: "Investment Period",
			type: "years",
			defaultValue: 10,
			min: 1,
			max: 30,
			step: 1,
			unit: "yrs"
		},
		{
			key: "fundAReturnRate",
			label: "Fund A: Expected Gross Return",
			type: "percent",
			defaultValue: 12,
			min: 1,
			max: 25,
			step: .5,
			unit: "%"
		},
		{
			key: "fundAExpenseRatio",
			label: "Fund A: Expense Ratio",
			type: "percent",
			defaultValue: 1,
			min: 0,
			max: 3,
			step: .05,
			unit: "%"
		},
		{
			key: "fundBReturnRate",
			label: "Fund B: Expected Gross Return",
			type: "percent",
			defaultValue: 10,
			min: 1,
			max: 25,
			step: .5,
			unit: "%"
		},
		{
			key: "fundBExpenseRatio",
			label: "Fund B: Expense Ratio",
			type: "percent",
			defaultValue: .5,
			min: 0,
			max: 3,
			step: .05,
			unit: "%"
		}
	],
	outputs: [
		{
			key: "fundAFinalValue",
			label: "Fund A: Final Value",
			unit: "₹"
		},
		{
			key: "fundBFinalValue",
			label: "Fund B: Final Value",
			unit: "₹",
			highlight: true
		},
		{
			key: "totalInvested",
			label: "Total Invested (either fund)",
			unit: "₹"
		}
	],
	chartTypes: [
		"line",
		"pie",
		"bar"
	],
	generatesYearlyTable: true,
	icon: "bar-chart-2",
	faqs: [{
		question: "Why does expense ratio matter so much over time?",
		answer: "Expense ratio is deducted from your returns every single year, so its impact compounds just like returns do. A fund charging 1% more might seem small annually, but over 20-30 years that difference can meaningfully reduce your final corpus — small, repeated costs add up dramatically over long horizons."
	}, {
		question: "Should I choose a fund based only on expected return?",
		answer: "No — expected returns are assumptions, not guarantees. Also evaluate the fund manager's track record, portfolio composition, risk level, and how consistently the fund has performed across different market cycles, not just a single headline return figure."
	}],
	category: {
		name: "Investment",
		slug: "investment"
	}
};
var savingsGoalConfig = {
	slug: "savings-goal-calculator",
	name: "Savings Goal Calculator",
	shortDescription: "Calculate the monthly savings needed to reach any target amount — vacation, gadget, down payment, or any short-term goal.",
	longDescription: "Whether you're saving for a vacation, a new gadget, or a short-term goal, this calculator (built on the same verified goal-planning math used elsewhere on this site) works backward from your target amount and timeline to tell you exactly how much to save each month.",
	formulaKey: "goalPlanning",
	inputs: [
		{
			key: "targetAmount",
			label: "Savings Goal Amount",
			type: "currency",
			defaultValue: 2e5,
			min: 1e3,
			max: 5e7,
			step: 5e3,
			unit: "₹"
		},
		{
			key: "yearsToGoal",
			label: "Time to Goal",
			type: "years",
			defaultValue: 2,
			min: 1,
			max: 20,
			step: 1,
			unit: "yrs"
		},
		{
			key: "expectedReturnRate",
			label: "Expected Return (Savings/Debt Instrument)",
			type: "percent",
			defaultValue: 6,
			min: 1,
			max: 15,
			step: .5,
			unit: "%",
			helpText: "For short-term goals, a safer instrument (FD, debt fund, RD) is usually more appropriate than equity."
		},
		{
			key: "existingSavings",
			label: "Existing Savings Toward This Goal",
			type: "currency",
			defaultValue: 0,
			min: 0,
			max: 1e7,
			step: 5e3,
			unit: "₹"
		}
	],
	outputs: [
		{
			key: "inflatedTarget",
			label: "Goal Amount",
			unit: "₹"
		},
		{
			key: "requiredMonthlySip",
			label: "Required Monthly Savings",
			unit: "₹",
			highlight: true
		},
		{
			key: "remainingNeeded",
			label: "Remaining Corpus Needed",
			unit: "₹"
		}
	],
	chartTypes: [
		"line",
		"pie",
		"bar"
	],
	generatesYearlyTable: true,
	icon: "target",
	faqs: [{
		question: "Why use a lower return rate than the Goal Planning calculator's default?",
		answer: "For short-term goals (under 3-5 years), equity markets are too volatile to rely on — a market downturn right before you need the money could leave you short. Safer instruments like FDs, RDs, or short-duration debt funds with lower but more predictable returns are generally more appropriate."
	}],
	category: {
		name: "Personal Finance",
		slug: "personal-finance"
	}
};
var realEstateCapitalGainsConfig = {
	slug: "real-estate-capital-gains-calculator",
	name: "Real Estate Capital Gains Calculator",
	shortDescription: "Calculate capital gains tax on property sale, comparing the 12.5% flat rate against 20% with indexation.",
	longDescription: "Property held over 24 months qualifies as a long-term capital asset. If purchased before 23 July 2024, you can choose between a flat 12.5% rate (no indexation) or 20% with indexation — whichever gives you lower tax. Properties purchased on or after that date only get the 12.5% flat rate.",
	formulaKey: "realEstateCapitalGains",
	inputs: [
		{
			key: "purchasePrice",
			label: "Purchase Price",
			type: "currency",
			defaultValue: 4e6,
			min: 1e4,
			max: 1e9,
			step: 1e4,
			unit: "₹"
		},
		{
			key: "salePrice",
			label: "Sale Price",
			type: "currency",
			defaultValue: 12e6,
			min: 1e4,
			max: 1e9,
			step: 1e4,
			unit: "₹"
		},
		{
			key: "holdingPeriodMonths",
			label: "Holding Period",
			type: "number",
			defaultValue: 120,
			min: 1,
			max: 600,
			step: 1,
			unit: "months",
			helpText: "More than 24 months qualifies for long-term treatment."
		},
		{
			key: "purchasedBeforeCutoff",
			label: "Purchased Before 23 July 2024?",
			type: "select",
			defaultValue: 1,
			options: [{
				label: "Yes — eligible for indexation choice",
				value: 1
			}, {
				label: "No — only 12.5% flat rate applies",
				value: 0
			}]
		},
		{
			key: "ciiAtPurchase",
			label: "Cost Inflation Index (Year of Purchase)",
			type: "number",
			defaultValue: 167,
			min: 100,
			max: 400,
			step: 1,
			unit: "",
			helpText: "Look up the official CII for your purchase year on the Income Tax Department website."
		},
		{
			key: "ciiAtSale",
			label: "Cost Inflation Index (Year of Sale)",
			type: "number",
			defaultValue: 363,
			min: 100,
			max: 400,
			step: 1,
			unit: ""
		}
	],
	outputs: [
		{
			key: "totalGain",
			label: "Total Gain",
			unit: "₹"
		},
		{
			key: "taxAmount",
			label: "Tax Payable",
			unit: "₹",
			highlight: true
		},
		{
			key: "netProceedsAfterTax",
			label: "Net Proceeds After Tax",
			unit: "₹"
		}
	],
	chartTypes: ["pie"],
	generatesYearlyTable: false,
	icon: "home",
	faqs: [{
		question: "How do I find the Cost Inflation Index for my purchase year?",
		answer: "The Income Tax Department publishes the CII for each financial year. Search 'Cost Inflation Index [year] Income Tax India' to find the official notified value for your specific purchase and sale years."
	}, {
		question: "Can I avoid this tax entirely?",
		answer: "Sections 54, 54EC, and 54F allow exemption if you reinvest the gains in another residential property or specified bonds within prescribed timeframes — not modeled in this calculator, but worth exploring with a tax advisor if you're planning to reinvest."
	}],
	category: {
		name: "Tax",
		slug: "tax"
	}
};
var debtFundCapitalGainsConfig = {
	slug: "debt-fund-capital-gains-calculator",
	name: "Debt Fund Capital Gains Calculator",
	shortDescription: "Calculate capital gains tax on debt mutual funds — rules differ completely based on whether you bought before or after April 2023.",
	longDescription: "Debt mutual fund units purchased on or after 1 April 2023 never qualify for long-term capital gains treatment, regardless of how long you hold them — all gains are taxed at your income slab rate. Units purchased before that date still follow the older rule: 20% with indexation if held over 36 months.",
	formulaKey: "debtFundCapitalGains",
	inputs: [
		{
			key: "purchasePrice",
			label: "Purchase Price (Investment Amount)",
			type: "currency",
			defaultValue: 1e6,
			min: 1e3,
			max: 1e8,
			step: 1e4,
			unit: "₹"
		},
		{
			key: "salePrice",
			label: "Sale/Redemption Value",
			type: "currency",
			defaultValue: 14e5,
			min: 1e3,
			max: 1e8,
			step: 1e4,
			unit: "₹"
		},
		{
			key: "holdingPeriodMonths",
			label: "Holding Period",
			type: "number",
			defaultValue: 48,
			min: 1,
			max: 600,
			step: 1,
			unit: "months"
		},
		{
			key: "purchasedAfterApril2023",
			label: "When Were Units Purchased?",
			type: "select",
			defaultValue: 1,
			options: [{
				label: "On or after 1 April 2023 (always slab rate)",
				value: 1
			}, {
				label: "Before 1 April 2023 (old LTCG rules may apply)",
				value: 0
			}]
		},
		{
			key: "slabRate",
			label: "Your Income Tax Slab Rate",
			type: "percent",
			defaultValue: 30,
			min: 0,
			max: 30,
			step: 5,
			unit: "%"
		},
		{
			key: "ciiAtPurchase",
			label: "Cost Inflation Index (Year of Purchase)",
			type: "number",
			defaultValue: 317,
			min: 100,
			max: 400,
			step: 1,
			unit: "",
			helpText: "Only relevant if purchased before April 2023 and held over 36 months."
		},
		{
			key: "ciiAtSale",
			label: "Cost Inflation Index (Year of Sale)",
			type: "number",
			defaultValue: 363,
			min: 100,
			max: 400,
			step: 1,
			unit: ""
		}
	],
	outputs: [
		{
			key: "totalGain",
			label: "Total Gain",
			unit: "₹"
		},
		{
			key: "taxAmount",
			label: "Tax Payable",
			unit: "₹",
			highlight: true
		},
		{
			key: "netProceedsAfterTax",
			label: "Net Proceeds After Tax",
			unit: "₹"
		}
	],
	chartTypes: ["pie"],
	generatesYearlyTable: false,
	icon: "trending-down",
	faqs: [{
		question: "Why does the purchase date matter so much more than usual?",
		answer: "Because it's not just a rate change — it determines whether LTCG treatment exists for these units AT ALL. Units bought on or after 1 April 2023 are taxed at slab rate no matter how long you hold them, even 10+ years. This was a deliberate 2023 Budget change to remove debt funds' tax advantage over fixed deposits."
	}],
	category: {
		name: "Tax",
		slug: "tax"
	}
};
var goldCapitalGainsConfig = {
	slug: "gold-capital-gains-calculator",
	name: "Gold Capital Gains Calculator",
	shortDescription: "Calculate capital gains tax on physical gold, coins, and jewelry — same structure as real estate.",
	longDescription: "Physical gold, gold coins, and jewelry held over 24 months qualify as long-term assets, following the same 12.5%-flat vs 20%-with-indexation choice as real estate for pre-23-July-2024 purchases. This does NOT apply to Sovereign Gold Bonds or Gold ETFs/Mutual Funds, which follow different rules.",
	formulaKey: "goldCapitalGains",
	inputs: [
		{
			key: "purchasePrice",
			label: "Purchase Price",
			type: "currency",
			defaultValue: 5e5,
			min: 1e3,
			max: 1e8,
			step: 1e4,
			unit: "₹"
		},
		{
			key: "salePrice",
			label: "Sale Price",
			type: "currency",
			defaultValue: 12e5,
			min: 1e3,
			max: 1e8,
			step: 1e4,
			unit: "₹"
		},
		{
			key: "holdingPeriodMonths",
			label: "Holding Period",
			type: "number",
			defaultValue: 60,
			min: 1,
			max: 600,
			step: 1,
			unit: "months"
		},
		{
			key: "purchasedBeforeCutoff",
			label: "Purchased Before 23 July 2024?",
			type: "select",
			defaultValue: 1,
			options: [{
				label: "Yes — eligible for indexation choice",
				value: 1
			}, {
				label: "No — only 12.5% flat rate applies",
				value: 0
			}]
		},
		{
			key: "ciiAtPurchase",
			label: "Cost Inflation Index (Year of Purchase)",
			type: "number",
			defaultValue: 280,
			min: 100,
			max: 400,
			step: 1,
			unit: ""
		},
		{
			key: "ciiAtSale",
			label: "Cost Inflation Index (Year of Sale)",
			type: "number",
			defaultValue: 363,
			min: 100,
			max: 400,
			step: 1,
			unit: ""
		}
	],
	outputs: [
		{
			key: "totalGain",
			label: "Total Gain",
			unit: "₹"
		},
		{
			key: "taxAmount",
			label: "Tax Payable",
			unit: "₹",
			highlight: true
		},
		{
			key: "netProceedsAfterTax",
			label: "Net Proceeds After Tax",
			unit: "₹"
		}
	],
	chartTypes: ["pie"],
	generatesYearlyTable: false,
	icon: "coins",
	faqs: [{
		question: "Does this apply to Sovereign Gold Bonds?",
		answer: "No — Sovereign Gold Bonds have separate, more favorable rules: capital gains on redemption at maturity (for the original subscriber) are tax-exempt entirely. This calculator is for physical gold, coins, and jewelry only."
	}, {
		question: "What about Gold ETFs or Gold Mutual Funds?",
		answer: "Gold ETFs and Gold Mutual Funds purchased on or after 1 April 2023 follow the debt-fund rules (slab rate, no LTCG benefit regardless of holding period) — use the Debt Fund Capital Gains Calculator for those instead."
	}],
	category: {
		name: "Tax",
		slug: "tax"
	}
};
var businessValuationConfig = {
	slug: "business-valuation-calculator",
	name: "Business Valuation Calculator",
	shortDescription: "Get a rough valuation range for a business using revenue, EBITDA, and profit multiples — not a substitute for a professional valuation.",
	longDescription: "There is no single universal formula for business valuation — real valuations require comparable transaction data, normalized earnings, and professional judgment on company-specific risk. This calculator gives a rough estimate range using three common rule-of-thumb multiple methods, intended as a starting point for further discussion, not a number to negotiate with.",
	formulaKey: "businessValuation",
	inputs: [
		{
			key: "annualRevenue",
			label: "Annual Revenue",
			type: "currency",
			defaultValue: 1e7,
			min: 0,
			max: 1e10,
			step: 1e5,
			unit: "₹"
		},
		{
			key: "ebitda",
			label: "Annual EBITDA",
			type: "currency",
			defaultValue: 2e6,
			min: 0,
			max: 1e10,
			step: 1e5,
			unit: "₹",
			helpText: "Earnings before interest, taxes, depreciation, and amortization."
		},
		{
			key: "netProfit",
			label: "Annual Net Profit",
			type: "currency",
			defaultValue: 15e5,
			min: 0,
			max: 1e10,
			step: 1e5,
			unit: "₹"
		},
		{
			key: "revenueMultiple",
			label: "Revenue Multiple",
			type: "number",
			defaultValue: 1.5,
			min: .3,
			max: 10,
			step: .1,
			unit: "x",
			helpText: "Small businesses: 0.5x-2x. Tech/SaaS: often 5x+."
		},
		{
			key: "ebitdaMultiple",
			label: "EBITDA Multiple",
			type: "number",
			defaultValue: 5,
			min: 1,
			max: 15,
			step: .5,
			unit: "x",
			helpText: "Small businesses: 3x-5x. Mid-sized: up to 6-7x."
		},
		{
			key: "profitMultiple",
			label: "Profit Multiple",
			type: "number",
			defaultValue: 3,
			min: 1,
			max: 10,
			step: .5,
			unit: "x",
			helpText: "Small-to-medium enterprises: typically 2x-4x."
		}
	],
	outputs: [
		{
			key: "lowEstimate",
			label: "Low Estimate",
			unit: "₹"
		},
		{
			key: "midEstimate",
			label: "Mid Estimate",
			unit: "₹",
			highlight: true
		},
		{
			key: "highEstimate",
			label: "High Estimate",
			unit: "₹"
		}
	],
	chartTypes: ["pie"],
	generatesYearlyTable: false,
	icon: "briefcase",
	faqs: [{
		question: "Why does this give a range instead of one number?",
		answer: "Because there genuinely isn't a single correct formula for business valuation. Real-world valuations combine multiple methods and professional judgment about company-specific risk — a generic calculator using industry-average multiples cannot account for your specific customer concentration, management depth, or growth durability."
	}, {
		question: "Should I use this number when negotiating a sale?",
		answer: "No — treat this purely as a rough starting point for a conversation, not a number to anchor a negotiation on. For an actual transaction, engage a qualified business valuation professional who can normalize your earnings and find truly comparable transactions in your specific industry and size range."
	}],
	category: {
		name: "Business",
		slug: "business"
	}
};
var brokerageConfig = {
	slug: "brokerage-calculator",
	name: "Brokerage & Trading Charges Calculator",
	shortDescription: "Calculate the exact cost of a stock trade — brokerage, STT, GST, SEBI charges, stamp duty, and your true breakeven price.",
	longDescription: "Every stock trade in India involves more than just brokerage — STT, exchange transaction charges, GST, SEBI fees, stamp duty, and DP charges all add up. This calculator breaks down every component for both delivery and intraday trades, showing your real net P&L and breakeven price.",
	formulaKey: "brokerage",
	inputs: [
		{
			key: "buyPrice",
			label: "Buy Price (per share)",
			type: "currency",
			defaultValue: 500,
			min: 1,
			max: 1e6,
			step: 1,
			unit: "₹"
		},
		{
			key: "sellPrice",
			label: "Sell Price (per share)",
			type: "currency",
			defaultValue: 520,
			min: 1,
			max: 1e6,
			step: 1,
			unit: "₹"
		},
		{
			key: "quantity",
			label: "Quantity",
			type: "number",
			defaultValue: 100,
			min: 1,
			max: 1e6,
			step: 1,
			unit: "shares"
		},
		{
			key: "tradeType",
			label: "Trade Type",
			type: "select",
			defaultValue: 0,
			options: [{
				label: "Delivery (held overnight+)",
				value: 0
			}, {
				label: "Intraday (same-day square-off)",
				value: 1
			}]
		},
		{
			key: "brokerageType",
			label: "Broker Type",
			type: "select",
			defaultValue: 0,
			options: [{
				label: "Discount Broker (₹0 delivery brokerage)",
				value: 0
			}, {
				label: "Traditional Broker (0.3% both sides)",
				value: 1
			}]
		}
	],
	outputs: [
		{
			key: "totalCharges",
			label: "Total Charges",
			unit: "₹"
		},
		{
			key: "netPnl",
			label: "Net P&L (after charges)",
			unit: "₹",
			highlight: true
		},
		{
			key: "breakEvenSellPrice",
			label: "Breakeven Sell Price",
			unit: "₹"
		}
	],
	chartTypes: ["pie"],
	generatesYearlyTable: false,
	icon: "percent",
	faqs: [{
		question: "Why is my actual profit lower than buy/sell price difference suggests?",
		answer: "Even with a 'zero brokerage' discount broker, you still pay STT, exchange transaction charges, GST, SEBI fees, stamp duty, and DP charges on delivery trades — together these can be 0.1-0.2% of your turnover, which adds up especially on smaller trades."
	}, {
		question: "Why does stamp duty vary?",
		answer: "Stamp duty is levied by STATE governments, not the central government, so it can vary by state. This calculator uses commonly-cited reference rates (0.015% delivery, 0.003% intraday) — check your specific state's rate for precision."
	}],
	category: {
		name: "Investment",
		slug: "investment"
	}
};
var dividendYieldConfig = {
	slug: "dividend-yield-calculator",
	name: "Dividend Yield Calculator",
	shortDescription: "Calculate a stock's dividend yield and your expected annual dividend income, including tax.",
	longDescription: "Dividend yield shows how much income a stock generates relative to its price. Since DDT was abolished in 2020, dividends are fully taxable in your hands at your income tax slab rate — this calculator shows both your gross and after-tax dividend income.",
	formulaKey: "dividendYield",
	inputs: [
		{
			key: "sharePrice",
			label: "Current Share Price",
			type: "currency",
			defaultValue: 500,
			min: 1,
			max: 1e6,
			step: 1,
			unit: "₹"
		},
		{
			key: "annualDividendPerShare",
			label: "Annual Dividend per Share",
			type: "currency",
			defaultValue: 10,
			min: 0,
			max: 1e4,
			step: .5,
			unit: "₹"
		},
		{
			key: "numberOfShares",
			label: "Number of Shares Held",
			type: "number",
			defaultValue: 100,
			min: 1,
			max: 1e6,
			step: 1,
			unit: "shares"
		},
		{
			key: "slabRate",
			label: "Your Income Tax Slab Rate",
			type: "percent",
			defaultValue: 30,
			min: 0,
			max: 30,
			step: 5,
			unit: "%"
		}
	],
	outputs: [
		{
			key: "dividendYieldPercent",
			label: "Dividend Yield",
			unit: "%",
			highlight: true
		},
		{
			key: "totalAnnualDividend",
			label: "Total Annual Dividend (gross)",
			unit: "₹"
		},
		{
			key: "netDividendIncome",
			label: "Net Dividend Income (after tax)",
			unit: "₹"
		}
	],
	chartTypes: ["pie"],
	generatesYearlyTable: false,
	icon: "percent",
	faqs: [{
		question: "Is there any tax-free threshold for dividend income?",
		answer: "No — unlike savings account interest (Section 80TTA) or some other income types, dividend income has no exemption threshold. It's fully taxable at your slab rate from the first rupee, though TDS under Section 194 only kicks in once dividends from a single payer exceed ₹10,000 in a financial year."
	}, {
		question: "Is dividend yield the same as total returns?",
		answer: "No — dividend yield only captures income from dividends, not capital appreciation. A stock with a low dividend yield can still deliver strong total returns through price growth, and vice versa."
	}],
	category: {
		name: "Investment",
		slug: "investment"
	}
};
var fnoMarginEstimatorConfig = {
	slug: "fno-margin-estimator",
	name: "F&O Exposure Margin Estimator",
	shortDescription: "Estimate the exposure margin component for futures and short options positions — not a substitute for your broker's live SPAN margin calculator.",
	longDescription: "Real F&O margin (SPAN margin) is computed by NSE's proprietary risk engine using live, frequently-updated risk parameters — it cannot be reproduced with a simple formula. This calculator estimates only the exposure margin component, which uses a publicly documented flat percentage. Always check your broker's live margin calculator before placing any actual trade.",
	formulaKey: "fnoMarginEstimator",
	inputs: [
		{
			key: "spotPrice",
			label: "Spot Price (Underlying)",
			type: "currency",
			defaultValue: 22e3,
			min: 1,
			max: 1e6,
			step: 1,
			unit: "₹"
		},
		{
			key: "lotSize",
			label: "Lot Size",
			type: "number",
			defaultValue: 25,
			min: 1,
			max: 1e4,
			step: 1,
			unit: "units",
			helpText: "Lot sizes are revised periodically by the exchange — check the current lot size for your contract."
		},
		{
			key: "numberOfLots",
			label: "Number of Lots",
			type: "number",
			defaultValue: 1,
			min: 1,
			max: 1e3,
			step: 1,
			unit: "lots"
		},
		{
			key: "isIndex",
			label: "Contract Type",
			type: "select",
			defaultValue: 1,
			options: [{
				label: "Index (Nifty, Bank Nifty, etc.) — 2%",
				value: 1
			}, {
				label: "Individual Stock — 3.5%",
				value: 0
			}]
		}
	],
	outputs: [{
		key: "exposureMargin",
		label: "Estimated Exposure Margin",
		unit: "₹",
		highlight: true
	}, {
		key: "totalContractValue",
		label: "Total Contract Value",
		unit: "₹"
	}],
	chartTypes: ["pie"],
	generatesYearlyTable: false,
	icon: "trending-up",
	faqs: [{
		question: "Why doesn't this show total margin (SPAN + Exposure)?",
		answer: "SPAN margin requires NSE's live, proprietary risk-scenario calculations that change throughout the trading day based on volatility and other market factors — it genuinely cannot be calculated with a fixed formula. This tool only estimates the exposure margin piece, which is a simple, publicly documented percentage. For total margin, always check your broker's live margin calculator before trading."
	}, {
		question: "Is buying options included in this estimate?",
		answer: "No — buying options (going long) requires paying the full premium upfront, not margin. Margin requirements apply to futures positions and SHORT (writing) options positions."
	}],
	category: {
		name: "Investment",
		slug: "investment"
	}
};
var expenseRatioImpactConfig = {
	slug: "expense-ratio-impact-calculator",
	name: "Expense Ratio Impact Calculator",
	shortDescription: "See exactly how much a mutual fund's expense ratio costs you in absolute rupees over the long term.",
	longDescription: "Expense ratio is charged every year regardless of how the fund performs, so its cost compounds the same way investment returns do. This calculator isolates the rupee impact of the expense ratio alone, showing the gap between your gross and net returns over time.",
	formulaKey: "expenseRatioImpact",
	inputs: [
		{
			key: "monthlyInvestment",
			label: "Monthly SIP Amount",
			type: "currency",
			defaultValue: 1e4,
			min: 500,
			max: 1e6,
			step: 500,
			unit: "₹"
		},
		{
			key: "grossAnnualReturn",
			label: "Gross Annual Return (before expenses)",
			type: "percent",
			defaultValue: 12,
			min: 1,
			max: 25,
			step: .5,
			unit: "%"
		},
		{
			key: "expenseRatio",
			label: "Expense Ratio",
			type: "percent",
			defaultValue: 1,
			min: 0,
			max: 3,
			step: .05,
			unit: "%",
			helpText: "Direct plans typically have lower expense ratios than regular plans (which include distributor commission)."
		},
		{
			key: "investmentPeriodYears",
			label: "Investment Period",
			type: "years",
			defaultValue: 20,
			min: 1,
			max: 40,
			step: 1,
			unit: "yrs"
		}
	],
	outputs: [
		{
			key: "grossValue",
			label: "Value at Gross Return",
			unit: "₹"
		},
		{
			key: "netValue",
			label: "Value at Net Return",
			unit: "₹"
		},
		{
			key: "costOfExpenseRatio",
			label: "Cost of Expense Ratio",
			unit: "₹",
			highlight: true
		}
	],
	chartTypes: [
		"line",
		"pie",
		"bar"
	],
	generatesYearlyTable: true,
	icon: "trending-down",
	faqs: [{
		question: "Should I always choose the fund with the lowest expense ratio?",
		answer: "Not necessarily — expense ratio is one factor among several (fund manager track record, portfolio composition, consistency of returns). But all else being equal, lower expenses mean more of the fund's gross returns reach you, especially over long holding periods."
	}, {
		question: "What's the difference between direct and regular mutual fund plans?",
		answer: "Direct plans skip distributor/advisor commission, resulting in a lower expense ratio (often 0.5-1% lower) than the equivalent regular plan of the same fund — the underlying portfolio is identical, only the expense ratio differs."
	}],
	category: {
		name: "Investment",
		slug: "investment"
	}
};
var premiumPaymentComparisonConfig = {
	slug: "premium-payment-comparison-calculator",
	name: "Insurance Premium Payment Comparison",
	shortDescription: "Compare single-pay vs regular-pay insurance premiums using present value, not just nominal totals — using quotes you already have.",
	longDescription: "Insurers don't publish a public premium formula, so this calculator doesn't try to estimate your premium. Instead, enter the actual single-pay and regular-pay quotes you've received for the same coverage, and this tool compares their true cost using present-value discounting — since money paid years from now is worth less than money paid today.",
	formulaKey: "premiumPaymentComparison",
	inputs: [
		{
			key: "singlePremium",
			label: "Single Premium Quote (one-time)",
			type: "currency",
			defaultValue: 25e4,
			min: 1e3,
			max: 5e7,
			step: 5e3,
			unit: "₹"
		},
		{
			key: "annualRegularPremium",
			label: "Regular Premium Quote (per year)",
			type: "currency",
			defaultValue: 2e4,
			min: 100,
			max: 5e6,
			step: 500,
			unit: "₹"
		},
		{
			key: "premiumPayingYears",
			label: "Premium Paying Term",
			type: "years",
			defaultValue: 20,
			min: 1,
			max: 40,
			step: 1,
			unit: "yrs"
		},
		{
			key: "discountRate",
			label: "Discount Rate (your alternative investment return)",
			type: "percent",
			defaultValue: 7,
			min: 1,
			max: 15,
			step: .5,
			unit: "%",
			helpText: "What you could otherwise earn investing your money — typically the return on a safe-to-moderate investment."
		}
	],
	outputs: [
		{
			key: "totalNominalRegularPremiums",
			label: "Regular Pay Total (nominal)",
			unit: "₹"
		},
		{
			key: "presentValueOfRegularPremiums",
			label: "Regular Pay (present value)",
			unit: "₹",
			highlight: true
		},
		{
			key: "singlePremium",
			label: "Single Pay Quote",
			unit: "₹"
		}
	],
	chartTypes: ["line", "pie"],
	generatesYearlyTable: true,
	icon: "shield",
	faqs: [{
		question: "Why does this matter if single pay is already cheaper in total rupees?",
		answer: "Because comparing nominal totals ignores that regular-pay money is spread across decades — a rupee paid in year 20 costs you less in real terms than a rupee paid today, since you could have invested that rupee elsewhere in the meantime. Present-value comparison accounts for this properly."
	}, {
		question: "Does this calculator tell me which option to choose?",
		answer: "It tells you which option is mathematically cheaper after accounting for the time value of money — but your actual decision should also weigh liquidity (can you afford to lock up a lump sum?), payment discipline, and whether you'd actually invest the difference if you chose regular pay instead."
	}],
	category: {
		name: "Insurance",
		slug: "insurance"
	}
};
var rawCalculatorConfigs = {
	[sipConfig.slug]: sipConfig,
	[emiConfig.slug]: emiConfig,
	[fdConfig.slug]: fdConfig,
	[incomeTaxNewConfig.slug]: incomeTaxNewConfig,
	[ppfConfig.slug]: ppfConfig,
	[rdConfig.slug]: rdConfig,
	[hraConfig.slug]: hraConfig,
	[lumpsumConfig.slug]: lumpsumConfig,
	[cagrConfig.slug]: cagrConfig,
	[stepUpSipConfig.slug]: stepUpSipConfig,
	[xirrConfig.slug]: xirrConfig,
	[homeLoanConfig.slug]: homeLoanConfig,
	[carLoanConfig.slug]: carLoanConfig,
	[personalLoanConfig.slug]: personalLoanConfig,
	[educationLoanConfig.slug]: educationLoanConfig,
	[loanEligibilityConfig.slug]: loanEligibilityConfig,
	[epfConfig.slug]: epfConfig,
	[npsConfig.slug]: npsConfig,
	[ssyConfig.slug]: ssyConfig,
	[savingsInterestConfig.slug]: savingsInterestConfig,
	[gratuityConfig.slug]: gratuityConfig,
	[tdsOnSalaryConfig.slug]: tdsOnSalaryConfig,
	[gstConfig.slug]: gstConfig,
	[capitalGainsConfig.slug]: capitalGainsConfig,
	[fireConfig.slug]: fireConfig,
	[emergencyFundConfig.slug]: emergencyFundConfig,
	[netWorthConfig.slug]: netWorthConfig,
	[budgetConfig.slug]: budgetConfig,
	[debtPayoffConfig.slug]: debtPayoffConfig,
	[futureValueConfig.slug]: futureValueConfig,
	[presentValueConfig.slug]: presentValueConfig,
	[goalPlanningConfig.slug]: goalPlanningConfig,
	[childEducationConfig.slug]: childEducationConfig,
	[wealthConfig.slug]: wealthConfig,
	[humanLifeValueConfig.slug]: humanLifeValueConfig,
	[breakEvenConfig.slug]: breakEvenConfig,
	[roiConfig.slug]: roiConfig,
	[profitMarginConfig.slug]: profitMarginConfig,
	[termInsuranceCoverageConfig.slug]: termInsuranceCoverageConfig,
	[healthInsuranceCoverageConfig.slug]: healthInsuranceCoverageConfig,
	[swpConfig.slug]: swpConfig,
	[goldLoanConfig.slug]: goldLoanConfig,
	[businessLoanConfig.slug]: businessLoanConfig,
	[prepaymentConfig.slug]: prepaymentConfig,
	[advanceTaxConfig.slug]: advanceTaxConfig,
	[mutualFundComparisonConfig.slug]: mutualFundComparisonConfig,
	[savingsGoalConfig.slug]: savingsGoalConfig,
	[realEstateCapitalGainsConfig.slug]: realEstateCapitalGainsConfig,
	[debtFundCapitalGainsConfig.slug]: debtFundCapitalGainsConfig,
	[goldCapitalGainsConfig.slug]: goldCapitalGainsConfig,
	[businessValuationConfig.slug]: businessValuationConfig,
	[brokerageConfig.slug]: brokerageConfig,
	[dividendYieldConfig.slug]: dividendYieldConfig,
	[fnoMarginEstimatorConfig.slug]: fnoMarginEstimatorConfig,
	[expenseRatioImpactConfig.slug]: expenseRatioImpactConfig,
	[premiumPaymentComparisonConfig.slug]: premiumPaymentComparisonConfig,
	...Object.fromEntries(moreConfigs.map((config) => [config.slug, config]))
};
/**
* Merges each raw config with its formulaExplanation/exampleCalculation text from
* formulaText.ts, keyed by slug. Done here (once, at module load) rather than inline in
* all the config objects above, so the formula text lives in one focused file instead of
* being scattered across a ~4,300-line config file. Configs without a formulaText entry
* yet (there shouldn't be any — see the slug-parity check this was verified against)
* simply keep formulaExplanation/exampleCalculation undefined, which both the PDF engine
* and the calculator page already handle gracefully with their own fallbacks.
*/
var sampleCalculatorConfigs = Object.fromEntries(Object.entries(rawCalculatorConfigs).map(([slug, config]) => [slug, {
	...config,
	formulaExplanation: FORMULA_TEXT[slug]?.explanation,
	exampleCalculation: FORMULA_TEXT[slug]?.example
}]));
// src/data/categoryMeta.ts
/**
* Single source of truth for calculator category display metadata (icon + blurb +
* order). Used by both the homepage category grid and CalculatorsListPage — previously
* this lived duplicated inside CalculatorsListPage.tsx only, which meant the homepage
* had no way to show the same icons/blurbs without copy-pasting and risking drift.
*
* Category NAMES and calculator COUNTS are deliberately not stored here — those are
* derived live from sampleConfigs.ts by whichever page needs them, so this file can
* never silently go out of sync with the actual calculator data.
*/
var CATEGORY_META = [
	{
		slug: "investment",
		icon: "trending-up",
		blurb: "SIPs, lumpsum investing, goals and returns."
	},
	{
		slug: "loans",
		icon: "home",
		blurb: "EMIs, eligibility and prepayment for each type of loan."
	},
	{
		slug: "banking",
		icon: "piggy-bank",
		blurb: "Deposits, PPF, EPF, NPS and other savings schemes."
	},
	{
		slug: "tax",
		icon: "receipt",
		blurb: "Income tax, TDS, GST and capital gains."
	},
	{
		slug: "personal-finance",
		icon: "target",
		blurb: "Budgets, emergency funds, net worth and clearing debt."
	},
	{
		slug: "insurance",
		icon: "shield-check",
		blurb: "How much life and health cover to buy."
	},
	{
		slug: "business",
		icon: "briefcase",
		blurb: "Break-even, ROI, margins and valuation."
	}
];
// src/data/categories.ts
var all = Object.values(sampleCalculatorConfigs);
/** Categories in display order, with their names and calculators taken from the configs. */
var CATEGORIES = CATEGORY_META.map((meta) => {
	const calculators = all.filter((calc) => calc.category?.slug === meta.slug);
	return {
		...meta,
		name: calculators[0]?.category?.name ?? meta.slug,
		calculators
	};
}).filter((category) => category.calculators.length > 0);
var CALCULATOR_COUNT = all.length;
// src/components/layout/CalculatorsDropdown.tsx
function CalculatorsDropdown() {
	const [isOpen, setIsOpen] = useState(false);
	const container = useRef(null);
	const { pathname } = useLocation();
	useEffect(() => setIsOpen(false), [pathname]);
	useEffect(() => {
		if (!isOpen) return;
		const outside = (e) => {
			if (!container.current?.contains(e.target)) setIsOpen(false);
		};
		const escape = (e) => {
			if (e.key !== "Escape") return;
			setIsOpen(false);
			container.current?.querySelector("button")?.focus();
		};
		document.addEventListener("pointerdown", outside);
		document.addEventListener("focusin", outside);
		document.addEventListener("keydown", escape);
		return () => {
			document.removeEventListener("pointerdown", outside);
			document.removeEventListener("focusin", outside);
			document.removeEventListener("keydown", escape);
		};
	}, [isOpen]);
	return /* @__PURE__ */ jsxs("div", {
		ref: container,
		className: "relative",
		children: [/* @__PURE__ */ jsxs("button", {
			onClick: () => setIsOpen((open) => !open),
			"aria-expanded": isOpen,
			className: `flex items-center gap-1 py-2 font-semibold decoration-2 underline-offset-8 hover:underline ${pathname.startsWith("/calculators") ? "underline" : ""}`,
			children: ["Calculators", /* @__PURE__ */ jsx(ChevronDown, {
				size: 17,
				className: `transition-transform ${isOpen ? "rotate-180" : ""}`
			})]
		}), isOpen && /* @__PURE__ */ jsxs("div", {
			className: "absolute -left-4 top-full mt-3 w-72 overflow-hidden rounded border border-ink bg-sheet",
			children: [CATEGORIES.map(({ slug, name, calculators }) => /* @__PURE__ */ jsxs(Link, {
				to: `/calculators/category/${slug}`,
				"data-cat": slug,
				className: "group flex items-stretch border-b border-rule font-semibold",
				children: [
					/* @__PURE__ */ jsx("span", { className: "w-3 bg-cat transition-[width] duration-200 group-hover:w-6" }),
					/* @__PURE__ */ jsx("span", {
						className: "flex-1 px-4 py-3",
						children: name
					}),
					/* @__PURE__ */ jsx("span", {
						className: "px-4 py-3 font-normal tabular-nums text-muted",
						children: calculators.length
					})
				]
			}, slug)), /* @__PURE__ */ jsxs(Link, {
				to: "/calculators",
				className: "block px-7 py-3 font-semibold hover:bg-tint",
				children: [
					"All ",
					CALCULATOR_COUNT,
					" calculators"
				]
			})]
		})]
	});
}
// src/components/layout/MobileMenu.tsx
/** A native dialog, so focus stays inside and Escape closes it. */
function MobileMenu({ isOpen, onClose }) {
	const dialog = useRef(null);
	useEffect(() => {
		if (!isOpen) return;
		const element = dialog.current;
		element?.showModal();
		document.body.style.overflow = "hidden";
		const wide = matchMedia("(min-width: 64rem)");
		const close = () => wide.matches && onClose();
		wide.addEventListener("change", close);
		return () => {
			element?.close();
			document.body.style.overflow = "";
			wide.removeEventListener("change", close);
		};
	}, [isOpen, onClose]);
	return /* @__PURE__ */ jsx("dialog", {
		ref: dialog,
		onClose,
		"aria-label": "Menu",
		className: "m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-paper text-ink",
		children: isOpen && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("div", {
			className: "wrap flex h-16 items-center justify-between border-b border-rule",
			children: [/* @__PURE__ */ jsx(Logo, {}), /* @__PURE__ */ jsx("button", {
				onClick: onClose,
				"aria-label": "Close menu",
				className: "flex size-11 items-center justify-center rounded hover:bg-tint",
				children: /* @__PURE__ */ jsx(X, { size: 24 })
			})]
		}), /* @__PURE__ */ jsxs("div", {
			className: "wrap py-6",
			children: [/* @__PURE__ */ jsx(IntelligentSearchBar, {
				onSelect: onClose,
				placeholder: "Search calculators and blog"
			}), /* @__PURE__ */ jsxs("nav", {
				"aria-label": "Menu",
				className: "mt-6",
				children: [/* @__PURE__ */ jsx("ul", {
					className: "overflow-hidden rounded border border-rule",
					children: CATEGORIES.map(({ slug, name, calculators }) => /* @__PURE__ */ jsx("li", {
						"data-cat": slug,
						className: "border-b border-rule last:border-0",
						children: /* @__PURE__ */ jsxs(Link, {
							to: `/calculators/category/${slug}`,
							onClick: onClose,
							className: "flex items-stretch text-lg font-semibold",
							children: [
								/* @__PURE__ */ jsx("span", { className: "w-3 bg-cat" }),
								/* @__PURE__ */ jsx("span", {
									className: "flex-1 px-4 py-3",
									children: name
								}),
								/* @__PURE__ */ jsx("span", {
									className: "px-4 py-3 font-normal tabular-nums text-muted",
									children: calculators.length
								})
							]
						})
					}, slug))
				}), /* @__PURE__ */ jsxs("div", {
					className: "mt-4 grid text-lg font-semibold",
					children: [
						/* @__PURE__ */ jsxs(Link, {
							to: "/calculators",
							onClick: onClose,
							className: "py-3",
							children: [
								"All ",
								CALCULATOR_COUNT,
								" calculators"
							]
						}),
						/* @__PURE__ */ jsx(Link, {
							to: "/blog",
							onClick: onClose,
							className: "py-3",
							children: "Blog"
						}),
						/* @__PURE__ */ jsx(Link, {
							to: "/contact-us",
							onClick: onClose,
							className: "py-3",
							children: "Contact"
						}),
						/* @__PURE__ */ jsx(Link, {
							to: "/about-us",
							onClick: onClose,
							className: "py-3",
							children: "About"
						})
					]
				})]
			})]
		})] })
	});
}
// src/components/layout/Header.tsx
function Header() {
	const [isDark, setIsDark] = useState(false);
	const [menuOpen, setMenuOpen] = useState(false);
	useEffect(() => setIsDark(document.documentElement.classList.contains("dark")), []);
	const toggleTheme = () => {
		const next = !isDark;
		setIsDark(next);
		document.documentElement.classList.toggle("dark", next);
		localStorage.setItem("theme", next ? "dark" : "light");
	};
	const navLink = ({ isActive }) => `py-2 font-semibold underline-offset-8 decoration-2 hover:underline ${isActive ? "underline" : ""}`;
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("header", {
		className: "sticky top-0 z-40 border-b border-rule bg-paper print:hidden",
		children: /* @__PURE__ */ jsxs("div", {
			className: "wrap flex h-16 items-center gap-6 lg:gap-9",
			children: [
				/* @__PURE__ */ jsx(Link, {
					to: "/",
					"aria-label": "RupeeUncle home",
					children: /* @__PURE__ */ jsx(Logo, {})
				}),
				/* @__PURE__ */ jsxs("nav", {
					"aria-label": "Main",
					className: "hidden items-center gap-7 md:flex",
					children: [
						/* @__PURE__ */ jsx(CalculatorsDropdown, {}),
						/* @__PURE__ */ jsx(NavLink, {
							to: "/blog",
							className: navLink,
							children: "Blog"
						}),
						/* @__PURE__ */ jsx(NavLink, {
							to: "/contact-us",
							className: navLink,
							children: "Contact"
						})
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "ml-auto flex items-center gap-1",
					children: [
						/* @__PURE__ */ jsx("div", {
							className: "mr-2 hidden w-72 lg:block xl:w-80",
							children: /* @__PURE__ */ jsx(IntelligentSearchBar, {
								shortcut: true,
								placeholder: "Search calculators and blog"
							})
						}),
						/* @__PURE__ */ jsx("button", {
							onClick: toggleTheme,
							"aria-label": isDark ? "Use light theme" : "Use dark theme",
							className: "flex size-11 items-center justify-center rounded hover:bg-tint",
							children: isDark ? /* @__PURE__ */ jsx(Sun, { size: 20 }) : /* @__PURE__ */ jsx(Moon, { size: 20 })
						}),
						/* @__PURE__ */ jsx("button", {
							onClick: () => setMenuOpen(true),
							"aria-label": "Open menu",
							"aria-expanded": menuOpen,
							className: "flex size-11 items-center justify-center rounded hover:bg-tint lg:hidden",
							children: /* @__PURE__ */ jsx(Menu, { size: 22 })
						})
					]
				})
			]
		})
	}), /* @__PURE__ */ jsx(MobileMenu, {
		isOpen: menuOpen,
		onClose: () => setMenuOpen(false)
	})] });
}
// src/components/layout/Footer.tsx
var COLUMNS = [
	{
		title: "Popular",
		links: [
			{
				label: "SIP Calculator",
				to: "/calculators/sip-calculator"
			},
			{
				label: "EMI Calculator",
				to: "/calculators/emi-calculator"
			},
			{
				label: "FD Calculator",
				to: "/calculators/fd-calculator"
			},
			{
				label: "PPF Calculator",
				to: "/calculators/ppf-calculator"
			},
			{
				label: "Income Tax (New)",
				to: "/calculators/income-tax-calculator-new-regime"
			},
			{
				label: "FIRE Calculator",
				to: "/calculators/fire-calculator"
			},
			{
				label: "CAGR Calculator",
				to: "/calculators/cagr-calculator"
			},
			{
				label: "Capital Gains",
				to: "/calculators/capital-gains-calculator"
			}
		]
	},
	{
		title: "More calculators",
		links: [
			{
				label: "NPS Calculator",
				to: "/calculators/nps-calculator"
			},
			{
				label: "EPF Calculator",
				to: "/calculators/epf-calculator"
			},
			{
				label: "GST Calculator",
				to: "/calculators/gst-calculator"
			},
			{
				label: "Step-Up SIP",
				to: "/calculators/step-up-sip-calculator"
			},
			{
				label: "Net Worth",
				to: "/calculators/net-worth-calculator"
			},
			{
				label: "Goal Planning",
				to: "/calculators/goal-planning-calculator"
			},
			{
				label: "Loan Eligibility",
				to: "/calculators/loan-eligibility-calculator"
			},
			{
				label: "Break-Even",
				to: "/calculators/break-even-calculator"
			}
		]
	},
	{
		title: "RupeeUncle",
		links: [
			{
				label: "Blog",
				to: "/blog"
			},
			{
				label: "About Us",
				to: "/about-us"
			},
			{
				label: "Contact Us",
				to: "/contact-us"
			},
			{
				label: "Privacy Policy",
				to: "/privacy-policy"
			},
			{
				label: "Terms & Conditions",
				to: "/terms-and-conditions"
			},
			{
				label: "Disclaimer",
				to: "/disclaimer"
			},
			{
				label: "Cookie Policy",
				to: "/cookie-policy"
			},
			{
				label: "Affiliate Disclosure",
				to: "/affiliate-disclosure"
			},
			{
				label: "DMCA Policy",
				to: "/dmca-policy"
			}
		]
	}
];
function Footer() {
	return /* @__PURE__ */ jsxs("footer", {
		className: "mt-24 border-t border-rule bg-tint print:hidden",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "wrap grid gap-x-8 gap-y-12 py-14 sm:grid-cols-3 lg:grid-cols-[1.6fr_1fr_1fr_1fr]",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "sm:col-span-3 lg:col-span-1",
				children: [/* @__PURE__ */ jsx(Link, {
					to: "/",
					"aria-label": "RupeeUncle home",
					className: "inline-block",
					children: /* @__PURE__ */ jsx(Logo, {})
				}), /* @__PURE__ */ jsx("p", {
					className: "mt-4 max-w-sm text-muted",
					children: "Free calculators for Indian households and businesses. Your amounts stay in your browser unless you share a link."
				})]
			}), COLUMNS.map(({ title, links }) => /* @__PURE__ */ jsxs("nav", {
				"aria-label": title,
				children: [/* @__PURE__ */ jsx("p", {
					className: "mb-3 font-bold",
					children: title
				}), /* @__PURE__ */ jsx("ul", { children: links.map(({ label, to }) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
					to,
					className: "inline-block py-1.5 text-muted underline-offset-4 hover:text-ink hover:underline",
					children: label
				}) }, to)) })]
			}, title))]
		}), /* @__PURE__ */ jsxs("div", {
			className: "wrap border-t border-rule py-6 text-sm text-muted",
			children: [
				"© ",
				(/* @__PURE__ */ new Date()).getFullYear(),
				" RupeeUncle. All calculators are for informational purposes only and do not constitute financial, investment, or tax advice."
			]
		})]
	});
}
// src/hooks/useReveal.ts
/**
* Brings [data-reveal] blocks into place as they are scrolled to. Blocks that are already
* on screen when they appear are left alone, so nothing a reader can see ever disappears.
*/
function useReveal() {
	useEffect(() => {
		if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const seen = /* @__PURE__ */ new WeakSet();
		const show = (element) => {
			delete element.dataset.hidden;
			observer.unobserve(element);
		};
		const observer = new IntersectionObserver((entries) => {
			let shown = 0;
			for (const { target, isIntersecting, boundingClientRect } of entries) {
				if (!isIntersecting && boundingClientRect.top > 0) continue;
				const element = target;
				element.style.setProperty("--reveal-delay", Math.min(shown++, 6) * 60 + "ms");
				show(element);
			}
		}, { rootMargin: "0px 0px -6% 0px" });
		const collect = () => {
			for (const element of document.querySelectorAll("[data-reveal]")) {
				if (seen.has(element)) continue;
				seen.add(element);
				if (element.getBoundingClientRect().top < innerHeight) continue;
				element.dataset.hidden = "";
				observer.observe(element);
			}
		};
		collect();
		const changes = new MutationObserver(collect);
		changes.observe(document.getElementById("main"), {
			childList: true,
			subtree: true
		});
		const focus = (event) => {
			const element = event.target.closest("[data-hidden]");
			if (element) show(element);
		};
		document.addEventListener("focusin", focus);
		return () => {
			observer.disconnect();
			changes.disconnect();
			document.removeEventListener("focusin", focus);
			document.querySelectorAll("[data-hidden]").forEach((element) => delete element.dataset.hidden);
		};
	}, []);
}
// src/components/layout/Layout.tsx
function Layout() {
	useReveal();
	return /* @__PURE__ */ jsxs("div", {
		className: "flex min-h-screen flex-col",
		children: [
			/* @__PURE__ */ jsx("a", {
				href: "#main",
				className: "sr-only rounded bg-ink px-4 py-3 font-semibold text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50",
				children: "Skip to content"
			}),
			/* @__PURE__ */ jsx(Header, {}),
			/* @__PURE__ */ jsx("main", {
				id: "main",
				tabIndex: -1,
				className: "flex-1 outline-none",
				children: /* @__PURE__ */ jsx(Outlet, {})
			}),
			/* @__PURE__ */ jsx(Footer, {})
		]
	});
}
// src/hooks/useRecentCalculations.ts
var STORAGE_KEY = "rupeeuncle_recent_calculations";
var MAX_RECENT = 10;
/**
* Manages "recent calculations" in browser LocalStorage. Since this site has
* no login/accounts (per spec), this is the only persistence layer for the user's
* own history — entirely client-side, never sent to the server.
*/
function useRecentCalculations() {
	const [recent, setRecent] = useState([]);
	useEffect(() => {
		try {
			const raw = localStorage.getItem(STORAGE_KEY);
			const entries = raw && JSON.parse(raw);
			if (Array.isArray(entries)) setRecent(entries.filter((entry) => entry?.calculatorSlug && entry.inputs));
		} catch (err) {
			console.error("Failed to read recent calculations from localStorage:", err);
		}
	}, []);
	return {
		recent,
		saveCalculation: useCallback((calculatorSlug, calculatorName, inputs) => {
			try {
				const updated = [{
					calculatorSlug,
					calculatorName,
					inputs,
					timestamp: Date.now()
				}, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]").filter((e) => e.calculatorSlug !== calculatorSlug)].slice(0, MAX_RECENT);
				localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
				setRecent(updated);
			} catch (err) {
				console.error("Failed to save calculation to localStorage:", err);
			}
		}, []),
		clearRecent: useCallback(() => {
			localStorage.removeItem(STORAGE_KEY);
			setRecent([]);
		}, [])
	};
}
// src/utils/calculatorLinks.ts
function readInputs(defs, search, hash) {
	const params = new URLSearchParams(hash.startsWith("#inputs=") ? hash.slice(8) : search);
	return Object.fromEntries(defs.map((def) => {
		const raw = params.get(def.key);
		const value = Number(raw);
		const valid = raw?.trim() && Number.isFinite(value) && (def.type === "select" ? def.options?.some((option) => Number(option.value) === value) : value >= (def.min ?? 0) && value <= (def.max ?? 1e9));
		return [def.key, valid ? value : def.defaultValue];
	}));
}
function inputHash(inputs) {
	const params = new URLSearchParams();
	for (const [key, value] of Object.entries(inputs)) params.set(key, String(value));
	return "#inputs=" + params.toString();
}
var guides = [
	{
		slug: "30-lakh-home-loan-emi-10-15-20-years",
		title: "₹30 lakh home loan EMI for 10, 15 and 20 years",
		excerpt: "At 8.5%, extending a ₹30 lakh loan from 15 to 20 years cuts the EMI by ₹3,507. See what those five years add to the interest bill.",
		category: {
			slug: "loans",
			name: "Loans and credit"
		},
		tags: [
			"home loan",
			"EMI",
			"loan tenure",
			"30 lakh"
		],
		author: { name: "RupeeUncle" },
		publishedAt: "2026-12-20T00:00:00+05:30",
		readingTimeMinutes: 2,
		featuredImage: {
			url: "/social.png",
			alt: "RupeeUncle financial calculators"
		},
		content: `
<p>For a ₹30 lakh loan at a constant annual interest rate of 8.5%, the estimated monthly payment is <strong>₹26,035 over 20 years</strong>. Shorten the term to 15 years and the payment rises to ₹29,542. The shorter term saves about ₹9.31 lakh in total interest.</p>
<h2 id="compare">Compare three repayment schedules</h2>
<p>Each link opens the home loan calculator with the same amount and interest rate. Change the rate to match a quote and compare the total interest as well as the EMI.</p>
<ul>
<li><a href="/calculators/home-loan-calculator#inputs=loanAmount=3000000&amp;annualInterestRate=8.5&amp;loanTenureYears=10">10 years</a> — ₹37,196 a month, with ₹14,63,485 in total interest.</li>
<li><a href="/calculators/home-loan-calculator#inputs=loanAmount=3000000&amp;annualInterestRate=8.5&amp;loanTenureYears=15">15 years</a> — ₹29,542 a month, with ₹23,17,594 in total interest.</li>
<li><a href="/calculators/home-loan-calculator#inputs=loanAmount=3000000&amp;annualInterestRate=8.5&amp;loanTenureYears=20">20 years</a> — ₹26,035 a month, with ₹32,48,327 in total interest.</li>
</ul>
<h2 id="first-payment">Where does the first EMI go?</h2>
<p>In all three examples, the first month's interest is ₹30,00,000 × 8.5% ÷ 12, or ₹21,250. That leaves roughly ₹4,785 of the 20-year EMI to reduce the loan balance. On the 10-year schedule, ₹15,946 goes towards principal in the same month.</p>
<p>That difference carries into the next month. The shorter schedule starts month two with a smaller outstanding balance, so less interest accrues at the same rate.</p>
<h2 id="assumptions">What could change the figures?</h2>
<p>These estimates use monthly payments on a reducing balance. They assume the first payment falls one month after disbursement and exclude processing fees, insurance, rate changes and extra payments. Interest totals use unrounded payments, so multiplying the displayed EMI by the number of months can give a slightly different total.</p>
<p>To model an extra payment during the loan, try the <a href="/calculators/loan-prepayment-calculator">loan prepayment calculator</a>.</p>`,
		tableOfContents: [
			{
				id: "compare",
				text: "Compare repayment schedules",
				level: 2
			},
			{
				id: "first-payment",
				text: "Where the first EMI goes",
				level: 2
			},
			{
				id: "assumptions",
				text: "Assumptions",
				level: 2
			}
		],
		faqs: [],
		relatedPosts: [],
		relatedCalculators: [
			{
				name: "Home Loan EMI Calculator",
				slug: "home-loan-calculator",
				shortDescription: "Compare loan amounts, interest rates and tenures."
			},
			{
				name: "EMI Calculator",
				slug: "emi-calculator",
				shortDescription: "Calculate a monthly payment and total interest."
			},
			{
				name: "Loan Prepayment Calculator",
				slug: "loan-prepayment-calculator",
				shortDescription: "Estimate how an extra payment changes your loan."
			}
		]
	},
	{
		title: "SIP vs Lumpsum: Which Investment Strategy Wins?",
		slug: "sip-vs-lumpsum-investment-strategy",
		excerpt: "A clear, numbers-based comparison of SIP and lumpsum investing — when each approach tends to work better, and how to decide for your own situation.",
		content: `
<p>Every new investor eventually runs into this question: should you invest a lump sum all at once, or spread it out through a Systematic Investment Plan (SIP)? Both are valid strategies, and the right answer depends less on which one is "better" in the abstract and more on your specific situation — how much money you have available, your risk tolerance, and what the market looks like when you're deciding.</p>

<h2 id="how-lumpsum-investing-works">How Lumpsum Investing Works</h2>
<p>A lumpsum investment means putting your entire investible amount into the market at once. If you have ₹5 lakh in savings and decide to invest it all today, that's a lumpsum investment. The principal advantage is time: your full amount starts compounding immediately, with no money sitting on the sidelines waiting to be deployed.</p>
<p>The flip side is timing risk. If you invest a large sum right before a market downturn, your entire corpus takes the hit at once. This is the central trade-off with lumpsum investing — maximum time in the market, but maximum exposure to a single entry point.</p>

<h2 id="how-sip-investing-works">How SIP Investing Works</h2>
<p>A SIP spreads your investment across regular intervals — typically monthly — rather than committing everything on one date. Instead of investing ₹5 lakh today, you might invest ₹20,000 a month for roughly two years.</p>
<p>This approach reduces timing risk through rupee-cost averaging: when markets fall, your fixed monthly amount buys more units; when markets rise, it buys fewer. Over time, this averages out your purchase price rather than betting everything on a single day's valuation.</p>

<h2 id="the-numbers">What the Numbers Actually Show</h2>
<p>Suppose you have ₹1,20,000 available on 1 January. At a hypothetical 1% monthly growth rate, a single investment grows to ₹1,35,219 after 12 months. A <a href="/calculators/sip-calculator#inputs=monthlyInvestment=10000&amp;annualReturnRate=12&amp;investmentPeriodYears=1">₹10,000 monthly SIP</a> paid at the start of each month grows to ₹1,28,093. Both examples invest the same total amount.</p>
<p>The ₹7,126 difference comes from when the money starts earning returns. The comparison assumes uninvested cash earns nothing and ignores fees and taxes. Real markets can fall, and investing from a monthly salary means the full ₹1,20,000 may never be available upfront.</p>

<h2 id="combining-both">A Practical Middle Ground</h2>
<p>Many experienced investors don't pick one exclusively. A common approach: invest a portion as a lumpsum to get meaningful capital working immediately, and run an ongoing SIP with regular income on top of that. This captures the best of both — your existing savings start compounding right away, while ongoing income builds your position gradually rather than waiting to accumulate a future lump sum.</p>
<p>You can model both scenarios directly using the calculators on this site: try the <a href="/calculators/lumpsum-calculator">Lumpsum Calculator</a> for a one-time investment, the <a href="/calculators/sip-calculator">SIP Calculator</a> for monthly contributions, or the <a href="/calculators/wealth-calculator">Wealth Calculator</a> to combine both in a single projection.</p>

<h2 id="conclusion">The Bottom Line</h2>
<p>Neither approach is universally correct. Lumpsum tends to win mathematically over long, rising markets; SIP tends to reduce regret and volatility exposure, and is often simply how people actually save. The better question isn't "which is better" — it's "what am I actually working with, and does that match how I plan to invest?"</p>
`,
		featuredImage: {
			url: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&h=630&fit=crop",
			alt: "Stock market chart showing investment growth over time"
		},
		category: {
			name: "Mutual funds and ETFs",
			slug: "funds"
		},
		tags: [
			"sip",
			"lumpsum",
			"mutual funds",
			"investing basics"
		],
		author: {
			name: "RupeeUncle Team",
			bio: "Financial content team focused on practical, numbers-driven personal finance guidance for Indian investors."
		},
		readingTimeMinutes: 6,
		publishedAt: "2026-05-12T10:00:00.000Z",
		tableOfContents: [
			{
				id: "how-lumpsum-investing-works",
				text: "How Lumpsum Investing Works",
				level: 2
			},
			{
				id: "how-sip-investing-works",
				text: "How SIP Investing Works",
				level: 2
			},
			{
				id: "the-numbers",
				text: "What the Numbers Actually Show",
				level: 2
			},
			{
				id: "combining-both",
				text: "A Practical Middle Ground",
				level: 2
			},
			{
				id: "conclusion",
				text: "The Bottom Line",
				level: 2
			}
		],
		faqs: [
			{
				question: "Is SIP always safer than lumpsum?",
				answer: "Not necessarily safer in every sense — SIP reduces timing risk (the chance of investing everything right before a downturn), but it also means less time in the market for money invested later in the SIP schedule. 'Safer' depends on what risk you're most concerned about."
			},
			{
				question: "Can I switch from SIP to lumpsum or vice versa?",
				answer: "Yes. There's no rule requiring you to stick with one approach — many investors adjust their strategy based on market conditions, available capital, and changing financial goals over time."
			},
			{
				question: "What if I get a bonus or windfall — should I SIP it or invest as lumpsum?",
				answer: "This is genuinely debated even among financial advisors. A common practical compromise is to invest the windfall via a shorter SIP (e.g. spread over 3-6 months) rather than either extreme — getting most of the benefit of immediate deployment while still reducing single-point timing risk."
			}
		],
		relatedPosts: [],
		relatedCalculators: [
			{
				name: "SIP Calculator",
				slug: "sip-calculator",
				shortDescription: "Calculate SIP returns"
			},
			{
				name: "Lumpsum Calculator",
				slug: "lumpsum-calculator",
				shortDescription: "Calculate lumpsum returns"
			},
			{
				name: "Wealth Calculator",
				slug: "wealth-calculator",
				shortDescription: "Combine SIP and lumpsum"
			}
		]
	},
	{
		title: "New vs Old Tax Regime: How to Actually Decide for FY 2025-26",
		slug: "new-vs-old-tax-regime-fy-2025-26",
		excerpt: "The new tax regime is now the default — but that doesn't mean it's automatically better for you. Here's how to work out which regime actually saves you more.",
		content: `
<p>Since the new tax regime became the default option, a lot of salaried taxpayers have simply gone with it without checking whether the older regime might still save them more money. The honest answer is: it depends entirely on how many deductions you're eligible for and actually use.</p>

<h2 id="the-core-tradeoff">The Core Trade-off</h2>
<p>The new regime offers lower slab rates but strips away most deductions and exemptions — no HRA exemption, no Section 80C, no home loan interest deduction for a self-occupied property under Section 24(b), among others. The old regime keeps higher slab rates but lets you reduce your taxable income substantially if you have the right mix of investments, insurance, and housing costs.</p>
<p>Check the <a href="https://www.incometax.gov.in/iec/foportal/help/individual/return-applicable-1">Income Tax Department’s guide for salaried individuals</a> for the applicable slabs and rebates. The figures here cover ordinary salary income for resident individuals in FY 2025–26.</p>

<h2 id="who-the-new-regime-favors">Who the New Regime Tends to Favor</h2>
<p>If you don't have a home loan, don't invest heavily in tax-saving instruments like PPF or ELSS, and don't pay substantial rent that would qualify for HRA exemption, the new regime is usually the better deal. Its lower slabs and higher tax-free threshold (income up to ₹12.75 lakh is effectively tax-free for salaried individuals after the standard deduction and Section 87A rebate) often beat what the old regime would offer once you've stripped away deductions you're not actually claiming.</p>

<h2 id="who-the-old-regime-favors">Who the Old Regime Tends to Favor</h2>
<p>If you're paying a home loan (interest deduction up to ₹2 lakh under Section 24(b)), contributing the maximum ₹1.5 lakh to Section 80C instruments, paying for health insurance (Section 80D), and claiming HRA on significant rent, those deductions can add up to ₹4-5 lakh or more being knocked off your taxable income — often enough to make the old regime's higher slab rates a non-issue.</p>

<h2 id="how-to-actually-check">How to Actually Check, Rather Than Guess</h2>
<p>Rather than relying on a rule of thumb, the only reliable way to know is to calculate your actual tax under both regimes using your real numbers. Use the <a href="/calculators/income-tax-calculator-new-regime">Income Tax Calculator</a> on this site to see your new-regime liability. The <a href="/calculators/old-vs-new-tax-regime-calculator">Old vs New Tax Regime Calculator</a> then compares it with the old regime, using your own deductions. For the HRA part, start with the <a href="/calculators/hra-exemption-calculator">HRA Exemption Calculator</a>.</p>
<p>For many people the gap is small enough that it isn't worth agonizing over — but for those with a home loan and full 80C utilization, the difference can run into tens of thousands of rupees a year, which is worth the ten minutes it takes to actually check.</p>

<h2 id="can-you-switch">Can You Switch Regimes Each Year?</h2>
<p>Salaried individuals without business income can choose their preferred regime every financial year when filing their return — you're not locked in. This means it's worth re-checking your decision annually, especially after major life changes like taking a home loan, having a child, or a significant salary change.</p>
`,
		featuredImage: {
			url: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&h=630&fit=crop",
			alt: "Calculator and tax documents on a desk"
		},
		category: {
			name: "Tax",
			slug: "tax"
		},
		tags: [
			"income tax",
			"tax regime",
			"tax planning"
		],
		author: {
			name: "RupeeUncle Team",
			bio: "Financial content team focused on practical, numbers-driven personal finance guidance for Indian investors."
		},
		readingTimeMinutes: 7,
		publishedAt: "2026-06-02T10:00:00.000Z",
		tableOfContents: [
			{
				id: "the-core-tradeoff",
				text: "The Core Trade-off",
				level: 2
			},
			{
				id: "who-the-new-regime-favors",
				text: "Who the New Regime Tends to Favor",
				level: 2
			},
			{
				id: "who-the-old-regime-favors",
				text: "Who the Old Regime Tends to Favor",
				level: 2
			},
			{
				id: "how-to-actually-check",
				text: "How to Actually Check, Rather Than Guess",
				level: 2
			},
			{
				id: "can-you-switch",
				text: "Can You Switch Regimes Each Year?",
				level: 2
			}
		],
		faqs: [{
			question: "Is the new tax regime compulsory now?",
			answer: "It's the default regime, meaning it applies automatically unless you actively choose the old regime when filing your return. Salaried individuals can switch between regimes each year; those with business income face more restrictions on switching frequency."
		}, {
			question: "Does the old regime still allow the standard deduction?",
			answer: "Yes, but at a lower amount — ₹50,000 under the old regime versus ₹75,000 under the new regime for salaried individuals."
		}],
		relatedPosts: [],
		relatedCalculators: [{
			name: "Income Tax Calculator",
			slug: "income-tax-calculator-new-regime",
			shortDescription: "Calculate tax under new regime"
		}, {
			name: "HRA Exemption Calculator",
			slug: "hra-exemption-calculator",
			shortDescription: "Calculate HRA exemption"
		}]
	},
	{
		title: "How Much Emergency Fund Do You Actually Need?",
		slug: "how-much-emergency-fund-do-you-need",
		excerpt: "The '6 months of expenses' rule is a starting point, not a universal answer. Here's how to figure out the right number for your specific situation.",
		content: `
<p>If you've read anything about personal finance, you've heard the standard advice: keep 3-6 months of expenses in an emergency fund. It's good advice as a default, but treating it as a one-size-fits-all number misses the point of why an emergency fund exists in the first place.</p>

<h2 id="why-the-default-varies">Why the "Default" Number Varies So Much</h2>
<p>The logic behind any emergency fund target is simple: how long could you realistically go without income before you'd need this money, and how predictable is your income in the first place? A salaried employee at a stable company has a fairly predictable risk — job loss, if it happens, typically takes a few months to resolve through severance, notice periods, and the time to find new work. That's where the "6 months" figure comes from.</p>
<p>But that number was never meant to apply equally to everyone. A freelancer or business owner with genuinely unpredictable monthly income is taking on a different kind of risk entirely — not just the risk of losing income, but the risk of income simply being lower in any given month. For that kind of work, 9-12 months of expenses is a more realistic target.</p>

<h2 id="what-counts-as-expenses">What Actually Counts as "Expenses" Here</h2>
<p>A common mistake is calculating this off your <em>income</em> rather than your essential <em>expenses</em>. Your emergency fund needs to cover what you'd actually have to keep paying if income stopped — rent or EMI, groceries, utilities, insurance premiums, and any other fixed monthly commitment. Discretionary spending (dining out, subscriptions, shopping) isn't part of this calculation, since that's exactly the spending you'd cut first in an actual emergency.</p>

<h2 id="dependents-change-the-math">Dependents Change the Math</h2>
<p>If you're the sole income earner for a household with children or dependent parents, your risk tolerance for being caught short is lower — a job loss doesn't just affect you, it affects everyone relying on that income. Adding 1-2 extra months of coverage per dependent is a reasonable adjustment on top of the base recommendation for your employment type.</p>

<h2 id="where-to-keep-it">Where to Actually Keep This Money</h2>
<p>Consider how quickly you could pay a bill due today. Check withdrawal limits, settlement times and any penalties for early withdrawal. If the value of an investment can fall, the balance available in an emergency can also change.</p>

<h2 id="calculate-your-number">Calculating Your Own Number</h2>
<p>For example, ₹40,000 of essential monthly spending means ₹1,20,000 for three months or ₹2,40,000 for six. If you already have ₹60,000 set aside, the six-month target leaves a gap of ₹1,80,000. At ₹10,000 a month, that takes 18 months to close before interest.</p>
<p>Use the <a href="/calculators/emergency-fund-calculator">Emergency Fund Calculator</a> on this site — enter your actual essential monthly expenses, pick the coverage period that matches your employment type and risk tolerance, and see exactly how much you need and how long it'll take to build at your current saving rate.</p>
`,
		featuredImage: {
			url: "https://images.unsplash.com/photo-1579621970795-87facc2f976d?w=1200&h=630&fit=crop",
			alt: "Piggy bank and coins representing savings"
		},
		category: {
			name: "Money basics",
			slug: "money-basics"
		},
		tags: [
			"emergency fund",
			"savings",
			"financial planning"
		],
		author: {
			name: "RupeeUncle Team",
			bio: "Financial content team focused on practical, numbers-driven personal finance guidance for Indian investors."
		},
		readingTimeMinutes: 5,
		publishedAt: "2026-04-20T10:00:00.000Z",
		tableOfContents: [
			{
				id: "why-the-default-varies",
				text: "Why the \"Default\" Number Varies So Much",
				level: 2
			},
			{
				id: "what-counts-as-expenses",
				text: "What Actually Counts as \"Expenses\" Here",
				level: 2
			},
			{
				id: "dependents-change-the-math",
				text: "Dependents Change the Math",
				level: 2
			},
			{
				id: "where-to-keep-it",
				text: "Where to Actually Keep This Money",
				level: 2
			},
			{
				id: "calculate-your-number",
				text: "Calculating Your Own Number",
				level: 2
			}
		],
		faqs: [{
			question: "Should I build my emergency fund before investing in mutual funds?",
			answer: "Generally yes — without an emergency fund, an unexpected expense can force you to sell investments at a bad time (or take on high-interest debt) to cover it. Most financial planners recommend establishing at least a basic emergency fund before prioritizing other investment goals."
		}, {
			question: "What if I have a credit card limit as a backup — do I still need cash savings?",
			answer: "A credit card can help in a pinch, but relying on it as your primary emergency fund means paying high interest rates (often 30%+ annually) on whatever you can't pay off immediately, which can turn a temporary setback into a longer-term debt problem."
		}],
		relatedPosts: [],
		relatedCalculators: [{
			name: "Emergency Fund Calculator",
			slug: "emergency-fund-calculator",
			shortDescription: "Calculate your emergency fund target"
		}, {
			name: "Budget Calculator",
			slug: "budget-calculator",
			shortDescription: "50/30/20 budget rule"
		}]
	}
];
// src/utils/formatters.ts
/**
* Formats a number as Indian Rupees using the Indian numbering system
* (lakh/crore grouping: 12,34,567 not 1,234,567).
*/
function formatINR(value, options) {
	const decimals = options?.decimals ?? 0;
	return new Intl.NumberFormat("en-IN", {
		style: "currency",
		currency: "INR",
		maximumFractionDigits: decimals,
		minimumFractionDigits: decimals
	}).format(value);
}
/** Same as formatINR but without the ₹ symbol — useful for chart axis labels. */
function formatNumberIN(value, decimals = 0) {
	return new Intl.NumberFormat("en-IN", {
		maximumFractionDigits: decimals,
		minimumFractionDigits: decimals
	}).format(value);
}
/** Compact form for chart axes: ₹12.3L, ₹1.2Cr, etc. */
function formatCompactINR(value) {
	const abs = Math.abs(value);
	const trim = (n, digits) => String(Number(n.toFixed(digits)));
	if (abs >= 1e7) return `₹${trim(value / 1e7, 2)}Cr`;
	if (abs >= 1e5) return `₹${trim(value / 1e5, 2)}L`;
	if (abs >= 1e3) return `₹${trim(value / 1e3, 1)}K`;
	return `₹${value.toFixed(0)}`;
}
function formatResult(key, value, unit) {
	if (!Number.isFinite(value)) return "Unavailable";
	if (key === "totalMonths" && value === -1) return "Over 50 years";
	if (key === "breakEvenMonths" && value === -1) return "Never";
	if (key === "breakEvenYear") return value === -1 ? "Not in this period" : `Year ${Math.round(value)}`;
	if (key === "cheaperRegime") return [
		"Same tax",
		"New regime",
		"Old regime"
	][Math.round(value)] ?? "";
	if (key === "averagePrice") return formatINR(value, { decimals: 2 });
	if (key === "totalPaid" && value === -1) return "Unavailable";
	if (key === "totalInterestPaid" && value === -1) return "Unavailable";
	if (key === "monthsUntilDepleted" && value === -1) return "Lasts the full period";
	if (key === "monthsToTarget" && value === -1) return "Over 20 years";
	if (unit === "₹") return formatINR(value);
	return value.toLocaleString("en-IN") + (unit === "%" ? "%" : unit ? " " + unit : "");
}
/** Whether an input applies, given the choices made in the other inputs. */
function isInputVisible(def, inputs) {
	return !def.showIf || def.showIf.equals.some((value) => value === inputs[def.showIf.key]);
}
/** An input as a person would read it: the chosen option's name, ₹ amounts, or a number with its unit. */
function formatInput(def, value) {
	const option = def.options?.find((item) => item.value === value);
	if (option) return option.label;
	return def.type === "currency" ? formatINR(value) : formatResult(def.key, value, def.unit);
}
var loanHeaders = [
	"Year",
	"Principal paid",
	"Interest paid",
	"Outstanding"
];
var headers = {
	emi: loanHeaders,
	prepayment: loanHeaders,
	swp: [
		"Year",
		"Initial corpus",
		"Withdrawn",
		"Balance"
	],
	incomeTaxNew: [
		"Slab",
		"Lower limit",
		"Slab tax",
		"Tax before rebate"
	],
	tdsOnSalary: [
		"Month",
		"",
		"Monthly TDS",
		"Total TDS"
	],
	advanceTax: [
		"Instalment",
		"Payment",
		"",
		"Total paid"
	],
	debtPayoff: [
		"Year",
		"Debt reduction",
		"Interest accrued",
		"Balance"
	],
	premiumPaymentComparison: [
		"Year",
		"Premiums paid",
		"",
		"Present value"
	],
	expenseRatioImpact: [
		"Year",
		"Invested",
		"Cost impact",
		"Net balance"
	],
	mutualFundComparison: [
		"Year",
		"Invested",
		"A minus B",
		"Fund A value"
	],
	inflation: [
		"Year",
		"Cost today",
		"Added by inflation",
		"Future cost"
	],
	scss: [
		"Year",
		"Deposit",
		"Interest paid out",
		"Total received"
	],
	postOfficeMis: [
		"Year",
		"Deposit",
		"Interest paid out",
		"Total received"
	],
	nsc: [
		"Year",
		"Deposit",
		"Interest",
		"Value"
	],
	kvp: [
		"Year",
		"Deposit",
		"Interest",
		"Value"
	],
	simpleInterest: [
		"Year",
		"Principal",
		"Interest",
		"Total"
	],
	compoundInterest: [
		"Year",
		"Principal",
		"Interest",
		"Total"
	],
	flatVsReducing: loanHeaders,
	creditCardPayoff: [
		"Year",
		"Total paid",
		"Interest and GST",
		"Balance"
	],
	balanceTransfer: [
		"Year",
		"Paid if you stay",
		"Paid if you move",
		"Saved so far"
	],
	rentVsBuy: [
		"Year",
		"Renter’s investments",
		"Buying ahead by",
		"Buyer’s wealth"
	],
	presentValue: [
		"Years",
		"",
		"Discount",
		"Present value"
	]
};
function scheduleHeaders(formula) {
	return headers[formula] ?? [
		"Year",
		"Invested",
		"Returns",
		"Balance"
	];
}
/** Rounded amount in words people say: ₹50.5 lakh, ₹1.2 crore. */
function formatWords(value) {
	const short = (n) => n.toLocaleString("en-IN", { maximumFractionDigits: n < 100 ? 1 : 0 });
	if (value >= 9995e3) return `₹${short(value / 1e7)} crore`;
	if (value >= 1e5) return `₹${short(value / 1e5)} lakh`;
	return formatINR(value);
}
// src/components/coins/CoinStacks.tsx
var COLORS = {
	invested: "#6b2f1c",
	growth: "#e0246f"
};
/**
* One stack of coins per year: brown is money paid in, pink is growth.
* The SVG bars are in the prerendered page and stay if WebGL is missing or too slow.
*/
function CoinStacks({ rows, label }) {
	const canvas = useRef(null);
	const tag = useRef(null);
	const scene = useRef(null);
	const latest = useRef(rows);
	const [ready, setReady] = useState(false);
	const [year, setYear] = useState(rows.length - 1);
	useEffect(() => {
		let cancelled = false;
		const start = () => import("./assets/coinScene-D590R-cE.js").then(async ({ createCoinScene }) => {
			await document.fonts?.load("700 138px 'Figtree Variable'", "₹").catch(() => {});
			if (cancelled || !canvas.current) return;
			scene.current = createCoinScene(canvas.current, {
				palette: COLORS,
				still: matchMedia("(prefers-reduced-motion: reduce)").matches,
				onSlow() {
					scene.current?.dispose();
					scene.current = null;
					setReady(false);
				},
				onMark(index, x, y) {
					setYear(index);
					if (!tag.current) return;
					const half = tag.current.offsetWidth / 2;
					const left = Math.min(Math.max(x, half + 12), canvas.current.clientWidth - half - 12);
					tag.current.style.transform = `translate(${left - half}px, ${Math.max(y - tag.current.offsetHeight - 10, 0)}px)`;
				}
			});
			scene.current.update(latest.current);
			setReady(true);
		}).catch(() => {});
		const idle = "requestIdleCallback" in window ? requestIdleCallback(start, { timeout: 1200 }) : setTimeout(start, 300);
		return () => {
			cancelled = true;
			if ("cancelIdleCallback" in window) cancelIdleCallback(idle);
			else clearTimeout(idle);
			scene.current?.dispose();
			scene.current = null;
		};
	}, []);
	useEffect(() => {
		latest.current = rows;
		scene.current?.update(rows);
	}, [rows]);
	const peak = Math.max(...rows.map((row) => row.balance), 1);
	const step = 100 / rows.length;
	const shown = rows[Math.min(year, rows.length - 1)];
	return /* @__PURE__ */ jsxs("div", {
		className: "relative h-full w-full",
		role: "img",
		"aria-label": label,
		children: [
			!ready && /* @__PURE__ */ jsx("svg", {
				viewBox: "0 0 100 100",
				preserveAspectRatio: "none",
				className: "absolute inset-x-[6%] bottom-[12%] h-[68%] w-[88%]",
				"aria-hidden": "true",
				children: rows.map((row, i) => {
					const total = row.balance / peak * 100;
					const own = row.invested / peak * 100;
					return /* @__PURE__ */ jsxs("g", { children: [/* @__PURE__ */ jsx("rect", {
						x: i * step,
						width: step * .8,
						y: 100 - total,
						height: total,
						fill: COLORS.growth
					}), /* @__PURE__ */ jsx("rect", {
						x: i * step,
						width: step * .8,
						y: 100 - own,
						height: own,
						fill: COLORS.invested
					})] }, row.year);
				})
			}),
			/* @__PURE__ */ jsx("canvas", {
				ref: canvas,
				className: `absolute inset-0 h-full w-full touch-pan-y ${ready ? "" : "invisible"}`
			}),
			/* @__PURE__ */ jsxs("div", {
				ref: tag,
				"aria-hidden": "true",
				className: `pointer-events-none absolute left-0 top-0 whitespace-nowrap rounded bg-on-brand px-2.5 py-1.5 text-sm font-semibold text-white ${ready ? "" : "invisible"}`,
				children: [
					"Year ",
					shown?.year,
					": ",
					formatWords(shown?.balance ?? 0)
				]
			})
		]
	});
}
// src/components/ui/RollingAmount.tsx
/** Counts from the previous amount to the new one. React always renders the exact final text. */
function RollingAmount({ value, format }) {
	const element = useRef(null);
	const shown = useRef(value);
	const text = format(value);
	useEffect(() => {
		const from = shown.current;
		const target = element.current;
		if (!target || from === value || !Number.isFinite(from) || !Number.isFinite(value) || from < 0 || value < 0 || matchMedia("(prefers-reduced-motion: reduce)").matches) {
			shown.current = value;
			return;
		}
		let stopped = false;
		let stop = () => {};
		import("motion").then(({ animate }) => {
			if (stopped) return;
			const controls = animate(from, value, {
				duration: .45,
				ease: "easeOut",
				onUpdate: (now) => {
					shown.current = now;
					target.textContent = format(Math.round(now));
				},
				onComplete: () => {
					shown.current = value;
					target.textContent = text;
				}
			});
			stop = () => controls.stop();
		}).catch(() => {
			shown.current = value;
		});
		return () => {
			stopped = true;
			stop();
			target.textContent = text;
		};
	}, [
		value,
		text,
		format
	]);
	return /* @__PURE__ */ jsx("span", {
		ref: element,
		children: text
	});
}
// src/components/ui/Slider.tsx
function Slider({ value, min, max, onChange, className = "", ...rest }) {
	const fill = `calc(13px + (100% - 26px) * ${max > min ? (Math.min(Math.max(value, min), max) - min) / (max - min) : 0})`;
	return /* @__PURE__ */ jsx("input", {
		...rest,
		type: "range",
		min,
		max,
		value,
		onChange: (e) => onChange(Number(e.target.value)),
		className: "slider " + className,
		style: { "--fill": fill }
	});
}
// src/engine/formulas/sip.ts
/**
* SIP (Systematic Investment Plan) future value calculator.
*
* Standard SIP future value formula (ordinary annuity, compounded monthly):
*   FV = P × [ ((1 + i)^n − 1) / i ] × (1 + i)
* where:
*   P = monthly investment amount
*   i = monthly rate of return (annual rate / 12 / 100)
*   n = number of months (years × 12)
*
* The (1 + i) tail multiplier accounts for the fact that each SIP installment
* is invested at the START of the month (standard convention used by Indian AMCs).
*/
var sipFormula = (inputs) => {
	const monthlyInvestment = inputs.monthlyInvestment ?? 0;
	const annualReturnRate = inputs.annualReturnRate ?? 0;
	const investmentPeriodYears = inputs.investmentPeriodYears ?? 0;
	const monthlyRate = annualReturnRate / 12 / 100;
	const totalMonths = Math.round(investmentPeriodYears * 12);
	const yearlyData = [];
	let balance = 0;
	let totalInvested = 0;
	for (let month = 1; month <= totalMonths; month++) {
		balance = (balance + monthlyInvestment) * (1 + monthlyRate);
		totalInvested += monthlyInvestment;
		if (month % 12 === 0 || month === totalMonths) {
			const year = Math.ceil(month / 12);
			yearlyData.push({
				year,
				invested: Math.round(totalInvested),
				returns: Math.round(balance - totalInvested),
				balance: Math.round(balance)
			});
		}
	}
	const maturityAmount = Math.round(balance);
	const totalInvestedAmount = Math.round(totalInvested);
	const estimatedReturns = maturityAmount - totalInvestedAmount;
	const pieData = [{
		name: "Total Invested",
		value: totalInvestedAmount
	}, {
		name: "Estimated Returns",
		value: estimatedReturns
	}];
	const insights = [];
	if (estimatedReturns > totalInvestedAmount) insights.push(`Your estimated returns (₹${estimatedReturns.toLocaleString("en-IN")}) exceed your total invested amount — the power of compounding over ${investmentPeriodYears} years.`);
	insights.push(`Investing ₹${monthlyInvestment.toLocaleString("en-IN")} every month at an assumed ${annualReturnRate}% annual return grows to ₹${maturityAmount.toLocaleString("en-IN")} in ${investmentPeriodYears} years.`);
	return {
		outputs: {
			maturityAmount,
			totalInvestedAmount,
			estimatedReturns
		},
		yearlyData,
		pieData,
		insights
	};
};
// src/components/home/SipHero.tsx
var FIELDS = [
	{
		key: "monthlyInvestment",
		label: "Every month",
		min: 500,
		max: 1e5,
		step: 500,
		show: (v) => formatINR(v)
	},
	{
		key: "investmentPeriodYears",
		label: "For",
		min: 3,
		max: 30,
		step: 1,
		show: (v) => v + " years"
	},
	{
		key: "annualReturnRate",
		label: "At a yearly return of",
		min: 1,
		max: 20,
		step: .5,
		show: (v) => v + "%"
	}
];
/** The home page opens on a working SIP estimate. The coins are its year-by-year result. */
function SipHero() {
	const [inputs, setInputs] = useState({
		monthlyInvestment: 1e4,
		investmentPeriodYears: 15,
		annualReturnRate: 12
	});
	const { outputs, yearlyData } = useMemo(() => sipFormula(inputs), [inputs]);
	return /* @__PURE__ */ jsx("section", {
		className: "overflow-hidden bg-brand text-on-brand",
		"aria-labelledby": "home-title",
		children: /* @__PURE__ */ jsxs("div", {
			className: "wrap grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-6",
			children: [
				/* @__PURE__ */ jsx("div", {
					className: "pt-9 sm:pt-14 lg:pt-16",
					children: /* @__PURE__ */ jsx("h1", {
						id: "home-title",
						className: "text-[2.6rem] font-extrabold leading-[0.98] sm:text-6xl xl:text-7xl",
						children: "Free financial calculators for India"
					})
				}),
				/* @__PURE__ */ jsx("div", {
					className: "relative -mx-5 h-72 sm:mx-0 sm:h-96 lg:row-span-2 lg:-mr-8 lg:h-auto lg:min-h-[38rem]",
					children: /* @__PURE__ */ jsx(CoinStacks, {
						rows: yearlyData,
						label: `Coin stacks for each of ${inputs.investmentPeriodYears} years, growing to ${formatWords(outputs.maturityAmount)}, of which ${formatWords(outputs.totalInvestedAmount)} is money paid in.`
					})
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "pb-10 lg:pb-14 lg:pt-8",
					children: [
						/* @__PURE__ */ jsx("p", {
							className: "text-lg font-semibold",
							children: "Your SIP could grow to"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "text-5xl font-extrabold tracking-[-0.04em] tabular-nums sm:text-6xl",
							"data-testid": "hero-total",
							children: /* @__PURE__ */ jsx(RollingAmount, {
								value: outputs.maturityAmount,
								format: formatWords
							})
						}),
						/* @__PURE__ */ jsxs("ul", {
							className: "mt-3 flex flex-wrap gap-x-6 gap-y-1 font-semibold",
							children: [/* @__PURE__ */ jsxs("li", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ jsx("span", { className: "size-3.5 rounded-full bg-[#6b2f1c]" }),
									formatWords(outputs.totalInvestedAmount),
									" paid in"
								]
							}), /* @__PURE__ */ jsxs("li", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ jsx("span", { className: "size-3.5 rounded-full bg-[#e0246f]" }),
									formatWords(outputs.estimatedReturns),
									" growth"
								]
							})]
						}),
						/* @__PURE__ */ jsx("div", {
							className: "mt-6 max-w-md",
							children: FIELDS.map(({ key, label, min, max, step, show }) => /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("label", {
								htmlFor: "hero-" + key,
								className: "flex justify-between gap-4 font-semibold",
								children: [label, /* @__PURE__ */ jsx("span", {
									className: "tabular-nums",
									children: show(inputs[key])
								})]
							}), /* @__PURE__ */ jsx(Slider, {
								id: "hero-" + key,
								min,
								max,
								step,
								value: inputs[key],
								"aria-valuetext": show(inputs[key]),
								onChange: (value) => setInputs((prev) => ({
									...prev,
									[key]: value
								})),
								className: "[--bar:#261310] [--cat:#fff] [--track:rgb(38_19_16/.28)]"
							})] }, key))
						}),
						/* @__PURE__ */ jsxs(Link, {
							to: "/calculators/sip-calculator" + inputHash(inputs),
							className: "mt-3 inline-flex min-h-12 items-center gap-2 rounded bg-on-brand px-5 font-semibold text-white transition-colors hover:bg-[#ad1259]",
							children: ["See the year-by-year plan ", /* @__PURE__ */ jsx(ArrowRight, { size: 18 })]
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-3 max-w-md text-sm",
							children: "An estimate at a steady rate. Market returns vary and aren’t guaranteed."
						})
					]
				})
			]
		})
	});
}
// src/components/home/Directory.tsx
var shorten = (name) => name.replace(/ Calculator(?= \(|$)/, "").replace(" (Snowball vs Avalanche)", "");
/** Every calculator on one screen, filtered as you type. */
function Directory() {
	const [query, setQuery] = useState("");
	const words = query.toLowerCase().split(/\s+/).filter(Boolean);
	const groups = useMemo(() => CATEGORIES.map((category) => ({
		...category,
		matches: category.calculators.filter((calc) => {
			const text = `${calc.name} ${calc.shortDescription} ${category.name}`.toLowerCase();
			return words.every((word) => text.includes(word));
		})
	})), [query]);
	const found = groups.reduce((sum, group) => sum + group.matches.length, 0);
	return /* @__PURE__ */ jsxs("section", {
		className: "wrap pt-16 sm:pt-24",
		"aria-labelledby": "directory-title",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "grid items-end gap-6 md:grid-cols-2",
				children: [/* @__PURE__ */ jsx("h2", {
					id: "directory-title",
					className: "text-3xl font-extrabold sm:text-5xl",
					children: "What do you need to work out?"
				}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("label", {
					htmlFor: "directory-search",
					className: "mb-2 block font-semibold",
					children: [
						"Filter all ",
						CALCULATOR_COUNT,
						" calculators"
					]
				}), /* @__PURE__ */ jsxs("div", {
					className: "relative",
					children: [/* @__PURE__ */ jsx(Search, {
						size: 22,
						className: "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
					}), /* @__PURE__ */ jsx("input", {
						id: "directory-search",
						type: "search",
						value: query,
						onChange: (e) => setQuery(e.target.value),
						placeholder: "Try “home loan” or “tax”",
						className: "h-14 w-full rounded border border-ink bg-sheet pl-12 pr-4 text-lg placeholder:text-muted"
					})]
				})] })]
			}),
			/* @__PURE__ */ jsx("p", {
				role: "status",
				className: "sr-only",
				children: query && `${found} calculators found`
			}),
			/* @__PURE__ */ jsx("div", {
				className: "mt-10 grid gap-3 md:grid-cols-2 xl:grid-cols-6",
				children: groups.map(({ slug, name, matches }, i) => matches.length > 0 && /* @__PURE__ */ jsxs("section", {
					"data-cat": slug,
					"data-reveal": query ? void 0 : "",
					className: `rounded bg-cat p-5 text-on-cat sm:p-7 ${query ? "xl:col-span-3" : [
						"md:col-span-2 xl:col-span-6",
						"xl:col-span-3",
						"xl:col-span-3",
						"xl:col-span-3",
						"xl:col-span-3",
						"xl:col-span-3",
						"xl:col-span-3"
					][i]}`,
					children: [/* @__PURE__ */ jsx("h3", {
						className: "text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl",
						children: /* @__PURE__ */ jsx(Link, {
							to: `/calculators/category/${slug}`,
							className: "decoration-2 underline-offset-4 hover:underline",
							children: name
						})
					}), /* @__PURE__ */ jsx("ul", {
						className: `mt-4 columns-2 gap-x-5 sm:gap-x-8 ${!query && i === 0 ? "xl:columns-4" : ""}`,
						children: matches.map((calc) => /* @__PURE__ */ jsx("li", {
							className: "break-inside-avoid",
							children: /* @__PURE__ */ jsx(Link, {
								to: `/calculators/${calc.slug}`,
								className: "block py-2 font-semibold leading-tight decoration-2 underline-offset-4 hover:underline",
								children: shorten(calc.name)
							})
						}, calc.slug))
					})]
				}, slug))
			}),
			found === 0 && /* @__PURE__ */ jsxs("p", {
				className: "mt-2 text-lg",
				children: [
					"Nothing matches “",
					query,
					"”. ",
					/* @__PURE__ */ jsx("button", {
						onClick: () => setQuery(""),
						className: "link",
						children: "Show all calculators"
					})
				]
			})
		]
	});
}
// src/components/home/GrowthStory.tsx
var YEARS = 30;
var START = 1e5;
var WIDTH = 1e3;
var HEIGHT = 380;
var PEAK = Math.pow(1.12, YEARS);
var value = (year) => START * Math.pow(1.12, year);
var x = (year) => year / YEARS * WIDTH;
var y = (year) => 372 - Math.pow(1.12, year) / PEAK * 320;
var curve = (until) => {
	const steps = Math.max(1, Math.ceil(until * 3));
	return Array.from({ length: steps + 1 }, (_, i) => {
		const year = until * i / steps;
		return `${i ? "L" : "M"}${x(year).toFixed(1)} ${y(year).toFixed(1)}`;
	}).join("");
};
var FULL = curve(YEARS);
/** ₹1 lakh compounding for 30 years. Scrolling moves time forward and rolls the coin along the curve. */
function GrowthStory() {
	const section = useRef(null);
	const [year, setYear] = useState(YEARS);
	useEffect(() => {
		if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		let frame = 0;
		const measure = () => {
			frame = 0;
			const box = section.current.getBoundingClientRect();
			const travel = box.height - innerHeight;
			const progress = travel > 0 ? (innerHeight * .25 - box.top) / (travel + innerHeight * .25) : 1;
			setYear(Math.round(Math.min(Math.max(progress * 1.06, 0), 1) * YEARS * 20) / 20);
		};
		const schedule = () => {
			frame ||= requestAnimationFrame(measure);
		};
		measure();
		addEventListener("scroll", schedule, { passive: true });
		addEventListener("resize", schedule);
		return () => {
			cancelAnimationFrame(frame);
			removeEventListener("scroll", schedule);
			removeEventListener("resize", schedule);
		};
	}, []);
	return /* @__PURE__ */ jsx("section", {
		ref: section,
		"aria-labelledby": "growth-title",
		className: "relative mt-20 bg-[#3b1a12] text-white motion-safe:h-[230vh] sm:mt-28",
		children: /* @__PURE__ */ jsxs("div", {
			className: "flex flex-col justify-center overflow-hidden py-16 motion-safe:sticky motion-safe:top-16 motion-safe:h-[calc(100svh-4rem)] motion-safe:py-6",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "wrap relative z-10",
				children: [
					/* @__PURE__ */ jsx("h2", {
						id: "growth-title",
						className: "max-w-3xl text-3xl font-extrabold sm:text-5xl short:text-2xl",
						children: "Leave ₹1 lakh alone and watch what time does"
					}),
					/* @__PURE__ */ jsxs("p", {
						className: "sr-only",
						children: [
							"At 12% a year, ₹1 lakh becomes ",
							formatWords(value(10)),
							" in 10 years, ",
							formatWords(value(20)),
							" in 20 and ",
							formatWords(value(30)),
							" in 30."
						]
					}),
					/* @__PURE__ */ jsxs("div", {
						"aria-hidden": "true",
						className: "mt-5 flex flex-wrap items-baseline gap-x-5 short:mt-2",
						children: [/* @__PURE__ */ jsx("span", {
							className: "text-6xl font-extrabold tracking-[-0.045em] tabular-nums text-[#f9b417] sm:text-8xl short:text-5xl",
							children: formatWords(value(year))
						}), /* @__PURE__ */ jsxs("span", {
							className: "text-2xl font-semibold tabular-nums",
							children: [
								"after ",
								Math.floor(year),
								" years"
							]
						})]
					})
				]
			}), /* @__PURE__ */ jsxs("div", {
				className: "wrap mt-6 min-h-0 short:mt-1 lg:not-short:-mt-36",
				children: [/* @__PURE__ */ jsxs("svg", {
					viewBox: `-30 -20 1060 440`,
					"aria-hidden": "true",
					className: "mx-auto block max-h-[44svh] lg:not-short:max-h-[66svh] w-full overflow-visible",
					children: [
						/* @__PURE__ */ jsx("path", {
							d: FULL,
							fill: "none",
							stroke: "#fff",
							strokeOpacity: "0.28",
							strokeWidth: "3",
							strokeDasharray: "3 11",
							strokeLinecap: "round"
						}),
						/* @__PURE__ */ jsx("path", {
							d: `${curve(year)}V${HEIGHT}H0Z`,
							fill: "#d81b66"
						}),
						/* @__PURE__ */ jsx("path", {
							d: curve(year),
							fill: "none",
							stroke: "#f9b417",
							strokeWidth: "7",
							strokeLinecap: "round"
						}),
						/* @__PURE__ */ jsx("path", {
							d: `M0 ${HEIGHT}H${WIDTH}`,
							stroke: "#fff",
							strokeWidth: "3"
						}),
						[
							0,
							10,
							20,
							30
						].map((tick) => /* @__PURE__ */ jsx("text", {
							x: x(tick),
							y: 416,
							textAnchor: tick === 0 ? "start" : tick === YEARS ? "end" : "middle",
							fill: "#fff",
							fontWeight: "600",
							className: "text-[24px] max-sm:text-[38px]",
							children: tick ? `${tick} years` : "Today"
						}, tick)),
						/* @__PURE__ */ jsx("g", {
							transform: `translate(${x(year)} ${y(year) - 34}) rotate(${x(year) / 34 * (180 / Math.PI)})`,
							children: /* @__PURE__ */ jsx("svg", {
								x: "-34",
								y: "-34",
								width: "68",
								height: "68",
								children: /* @__PURE__ */ jsx(UncleMark, {})
							})
						})
					]
				}), /* @__PURE__ */ jsxs("p", {
					className: "mt-2 text-sm sm:text-base",
					children: [
						"Shown at a steady 12% a year. Real returns go up and down.",
						" ",
						/* @__PURE__ */ jsx(Link, {
							to: "/calculators/compound-interest-calculator",
							className: "font-semibold underline underline-offset-4",
							children: "Try your own numbers"
						})
					]
				})]
			})]
		})
	});
}
// src/data/blogPosts/topics.ts
/** Blog topics in reading order. */
var TOPICS = [
	{
		slug: "money-basics",
		name: "Money basics",
		blurb: "Inflation, compounding, risk and saving.",
		colour: "banking",
		notes: [
			"what-is-money",
			"how-to-make-a-budget",
			"what-is-inflation",
			"what-is-compound-interest",
			"time-value-of-money",
			"assets-liabilities-and-net-worth",
			"risk-and-diversification",
			"how-to-start-investing",
			"epf-ppf-and-nps",
			"how-to-spot-financial-fraud"
		]
	},
	{
		slug: "banking",
		name: "Banking and payments",
		blurb: "How banks, the RBI and UPI work.",
		colour: "loans",
		notes: [
			"how-a-bank-works",
			"types-of-bank-accounts",
			"how-upi-and-bank-transfers-work",
			"what-the-rbi-and-repo-rate-do",
			"what-happens-when-a-bank-fails",
			"what-is-an-nbfc"
		]
	},
	{
		slug: "economy",
		name: "The economy",
		blurb: "GDP, the Budget and recessions.",
		colour: "business",
		notes: [
			"what-is-gdp",
			"what-is-the-union-budget",
			"what-is-a-recession"
		]
	},
	{
		slug: "stocks",
		name: "Equity and stocks",
		blurb: "Owning part of a company.",
		colour: "investment",
		notes: [
			"what-is-equity",
			"what-are-stocks",
			"how-the-stock-market-works",
			"how-to-buy-your-first-share",
			"what-is-market-capitalisation",
			"how-to-read-financial-statements",
			"how-to-value-a-share",
			"what-is-an-ipo",
			"what-is-a-dividend",
			"bonus-splits-rights-and-buybacks",
			"bull-and-bear-markets"
		]
	},
	{
		slug: "funds",
		name: "Mutual funds and ETFs",
		blurb: "Many investors, one basket.",
		colour: "personal-finance",
		notes: [
			"what-is-a-mutual-fund",
			"index-funds-and-etfs",
			"how-a-sip-works",
			"how-to-choose-a-mutual-fund",
			"pms-aif-and-hedge-funds"
		]
	},
	{
		slug: "bonds",
		name: "Bonds and deposits",
		blurb: "Lending your money for interest.",
		colour: "insurance",
		notes: [
			"what-is-a-bond",
			"bond-yields-and-interest-rates",
			"what-is-a-fixed-deposit",
			"post-office-savings-schemes"
		]
	},
	{
		slug: "loans",
		name: "Loans and credit",
		blurb: "Borrowing, and what it costs.",
		colour: "loans",
		notes: [
			"what-is-a-loan",
			"how-home-loans-work",
			"what-is-a-credit-score",
			"how-credit-cards-work",
			"how-to-get-out-of-debt"
		]
	},
	{
		slug: "insurance",
		name: "Insurance",
		blurb: "Sharing the cost of bad luck.",
		colour: "tax",
		notes: [
			"what-is-insurance",
			"types-of-life-insurance",
			"how-health-insurance-works",
			"how-motor-insurance-works"
		]
	},
	{
		slug: "real-estate",
		name: "Real estate",
		blurb: "Homes, offices and land.",
		colour: "business",
		notes: [
			"what-is-real-estate",
			"how-to-buy-property-safely",
			"what-is-a-reit"
		]
	},
	{
		slug: "commodities",
		name: "Commodities",
		blurb: "Gold, oil, grain and metals.",
		colour: "investment",
		notes: [
			"what-are-commodities",
			"ways-to-invest-in-gold",
			"how-crude-oil-prices-work"
		]
	},
	{
		slug: "forex",
		name: "Forex",
		blurb: "Swapping one currency for another.",
		colour: "banking",
		notes: [
			"what-is-forex",
			"why-the-rupee-rises-and-falls",
			"sending-money-abroad"
		]
	},
	{
		slug: "trading",
		name: "Trading",
		blurb: "Buying and selling on price moves.",
		colour: "personal-finance",
		notes: [
			"what-is-trading",
			"types-of-orders",
			"fundamental-vs-technical-analysis",
			"how-to-read-candlestick-charts",
			"margin-leverage-and-short-selling",
			"risk-management-in-trading",
			"futures-and-options",
			"options-explained",
			"what-is-cryptocurrency"
		]
	},
	{
		slug: "investment-banking",
		name: "Investment banking",
		blurb: "How companies raise money and merge.",
		colour: "tax",
		notes: [
			"what-is-investment-banking",
			"how-companies-are-valued",
			"debt-vs-equity-funding",
			"mergers-and-acquisitions",
			"venture-capital-and-private-equity"
		]
	},
	{
		slug: "tax",
		name: "Tax",
		blurb: "What you owe, and on what.",
		colour: "loans",
		notes: [
			"how-income-tax-works",
			"how-tds-works",
			"how-to-file-your-income-tax-return",
			"what-is-capital-gains-tax",
			"what-is-gst"
		]
	},
	{
		slug: "tips",
		name: "Tips and checklists",
		blurb: "Investing, insurance, claims and tax.",
		colour: "insurance",
		notes: [
			"investment-tips",
			"insurance-tips",
			"how-to-make-an-insurance-claim",
			"tax-saving-tips"
		]
	},
	{
		slug: "books",
		name: "Finance books",
		blurb: "The main ideas of 12 well-known books.",
		colour: "business",
		notes: [
			"lets-talk-money-summary",
			"the-psychology-of-money-summary",
			"rich-dad-poor-dad-summary",
			"the-richest-man-in-babylon-summary",
			"your-money-or-your-life-summary",
			"the-little-book-of-common-sense-investing-summary",
			"coffee-can-investing-summary",
			"one-up-on-wall-street-summary",
			"the-intelligent-investor-summary",
			"common-stocks-and-uncommon-profits-summary",
			"a-random-walk-down-wall-street-summary",
			"thinking-fast-and-slow-summary"
		]
	}
];
var topicOf = (slug) => TOPICS.find((topic) => topic.slug === slug);
// src/components/blog/TopicArt.tsx
var at = (ms, extra) => ({
	animationDelay: ms + "ms",
	...extra
});
var Coin = ({ x, y, r = 13, sign = "₹", className, style }) => /* @__PURE__ */ jsxs("g", {
	className,
	style,
	children: [/* @__PURE__ */ jsx("circle", {
		cx: x,
		cy: y,
		r,
		fill: "var(--art-b)",
		stroke: "var(--art-a)",
		strokeWidth: "3"
	}), /* @__PURE__ */ jsx("text", {
		x,
		y: y + r * .42,
		textAnchor: "middle",
		fontSize: r * 1.2,
		fontWeight: "800",
		fill: "var(--art-ink)",
		children: sign
	})]
});
/** Slice number i of six, drawn as part of a circle around (100, 72). */
function slice(i) {
	const point = (n) => {
		const a = n / 6 * Math.PI * 2 - Math.PI / 2;
		return `${(100 + 52 * Math.cos(a)).toFixed(1)} ${(72 + 52 * Math.sin(a)).toFixed(1)}`;
	};
	return `M100 72L${point(i)}A52 52 0 0 1 ${point(i + 1)}Z`;
}
var DRAWINGS = {
	"money-basics": /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(Coin, {
			x: 100,
			y: 112,
			r: 18,
			className: "art-pop"
		}),
		/* @__PURE__ */ jsx("path", {
			d: "M100 94C100 74 98 60 100 34",
			pathLength: 1,
			className: "art-draw",
			style: at(250)
		}),
		/* @__PURE__ */ jsx("path", {
			d: "M100 70C78 70 66 58 64 42C86 42 98 52 100 70Z",
			fill: "var(--art-c)",
			className: "art-pop",
			style: at(800, { transformOrigin: "100px 70px" })
		}),
		/* @__PURE__ */ jsx("path", {
			d: "M100 52C120 52 134 40 136 22C114 22 102 34 100 52Z",
			fill: "var(--art-b)",
			className: "art-pop",
			style: at(1050, { transformOrigin: "100px 52px" })
		})
	] }),
	banking: /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx("path", {
			d: "M46 56L100 26L154 56Z",
			fill: "var(--art-c)",
			stroke: "var(--art-a)",
			strokeWidth: "3",
			strokeLinejoin: "round"
		}),
		[
			60,
			92,
			124
		].map((x, i) => /* @__PURE__ */ jsx("rect", {
			x,
			y: "62",
			width: "16",
			height: "44",
			fill: "var(--art-b)",
			stroke: "var(--art-a)",
			strokeWidth: "3",
			className: "art-grow",
			style: at(i * 140, { transformOrigin: "0 106px" })
		}, x)),
		/* @__PURE__ */ jsx("path", {
			d: "M46 114H154",
			className: "art-line"
		}),
		/* @__PURE__ */ jsx("g", {
			className: "art-drop",
			style: at(600),
			children: /* @__PURE__ */ jsx(Coin, {
				x: 26,
				y: 104,
				r: 12
			})
		}),
		/* @__PURE__ */ jsx("g", {
			className: "art-drop",
			style: at(850),
			children: /* @__PURE__ */ jsx(Coin, {
				x: 174,
				y: 104,
				r: 12
			})
		})
	] }),
	economy: /* @__PURE__ */ jsxs(Fragment, { children: [
		[
			[36, 24],
			[66, 38],
			[96, 30],
			[126, 54],
			[156, 72]
		].map(([x, h], i) => /* @__PURE__ */ jsx("rect", {
			x: x - 11,
			y: 124 - h,
			width: "22",
			height: h,
			fill: "var(--art-b)",
			stroke: "var(--art-a)",
			strokeWidth: "3",
			className: "art-grow",
			style: at(i * 110, { transformOrigin: "0 124px" })
		}, x)),
		/* @__PURE__ */ jsx("path", {
			d: "M30 82L64 62L96 72L128 44L164 24",
			pathLength: 1,
			className: "art-draw",
			style: at(600)
		}),
		/* @__PURE__ */ jsx("circle", {
			cx: "164",
			cy: "24",
			r: "9",
			fill: "var(--art-c)",
			stroke: "var(--art-a)",
			strokeWidth: "3",
			className: "art-pop",
			style: at(1300, { transformOrigin: "164px 24px" })
		})
	] }),
	tips: /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("rect", {
		x: "54",
		y: "18",
		width: "92",
		height: "108",
		rx: "3",
		fill: "var(--art-b)",
		stroke: "var(--art-a)",
		strokeWidth: "3"
	}), [
		42,
		72,
		102
	].map((y, i) => /* @__PURE__ */ jsxs("g", { children: [/* @__PURE__ */ jsx("path", {
		d: `M68 ${y}L75 ${y + 7}L88 ${y - 9}`,
		pathLength: 1,
		className: "art-draw",
		style: at(i * 380, { stroke: "var(--art-c)" })
	}), /* @__PURE__ */ jsx("path", {
		d: `M100 ${y}H${132 - i * 6}`,
		pathLength: 1,
		className: "art-draw art-ink",
		style: at(i * 380 + 150)
	})] }, y))] }),
	books: /* @__PURE__ */ jsxs(Fragment, { children: [
		[
			[
				44,
				100,
				112,
				"var(--art-b)"
			],
			[
				56,
				76,
				96,
				"var(--art-c)"
			],
			[
				48,
				52,
				100,
				"var(--art-b)"
			]
		].map(([x, y, w, fill], i) => /* @__PURE__ */ jsxs("g", {
			className: "art-drop",
			style: at(i * 220),
			children: [/* @__PURE__ */ jsx("rect", {
				x,
				y,
				width: w,
				height: "24",
				rx: "2",
				fill,
				stroke: "var(--art-a)",
				strokeWidth: "3"
			}), /* @__PURE__ */ jsx("path", {
				d: `M${Number(x) + 14} ${y}v24`,
				className: "art-line",
				strokeWidth: "3"
			})]
		}, y)),
		/* @__PURE__ */ jsx("path", {
			d: "M100 48C88 36 72 34 58 38V14C72 10 88 12 100 24C112 12 128 10 142 14V38C128 34 112 36 100 48Z",
			fill: "var(--art-b)",
			stroke: "var(--art-a)",
			strokeWidth: "3",
			strokeLinejoin: "round",
			className: "art-pop",
			style: at(800, { transformOrigin: "100px 48px" })
		}),
		/* @__PURE__ */ jsx("path", {
			d: "M100 24V48",
			className: "art-line"
		})
	] }),
	stocks: /* @__PURE__ */ jsxs(Fragment, { children: [[
		1,
		2,
		3,
		4,
		5
	].map((i) => /* @__PURE__ */ jsx("path", {
		d: slice(i),
		fill: "var(--art-b)",
		stroke: "var(--art-a)",
		strokeWidth: "3",
		strokeLinejoin: "round",
		className: "art-pop",
		style: at(i * 80, { transformOrigin: "100px 72px" })
	}, i)), /* @__PURE__ */ jsx("g", {
		className: "art-slice",
		style: at(700),
		children: /* @__PURE__ */ jsx("path", {
			d: slice(0),
			fill: "var(--art-c)",
			stroke: "var(--art-a)",
			strokeWidth: "3",
			strokeLinejoin: "round"
		})
	})] }),
	funds: /* @__PURE__ */ jsxs(Fragment, { children: [
		[
			[72, 0],
			[100, 220],
			[128, 440]
		].map(([x, delay], i) => /* @__PURE__ */ jsx(Coin, {
			x,
			y: i === 1 ? 62 : 70,
			className: "art-drop",
			style: at(delay)
		}, x)),
		/* @__PURE__ */ jsx("path", {
			d: "M48 76H152L140 124H60Z",
			fill: "var(--art-c)",
			stroke: "var(--art-a)",
			strokeWidth: "3",
			strokeLinejoin: "round"
		}),
		/* @__PURE__ */ jsx("path", {
			d: "M56 92H144M60 108H140M80 78L84 122M120 78L116 122",
			stroke: "var(--art-a)",
			strokeWidth: "2",
			opacity: "0.5"
		})
	] }),
	bonds: /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx("rect", {
			x: "46",
			y: "22",
			width: "108",
			height: "96",
			rx: "3",
			fill: "var(--art-b)",
			stroke: "var(--art-a)",
			strokeWidth: "3"
		}),
		[
			44,
			58,
			72
		].map((y, i) => /* @__PURE__ */ jsx("path", {
			d: `M62 ${y}H${i === 2 ? 108 : 138}`,
			pathLength: 1,
			className: "art-draw art-ink",
			style: at(i * 220)
		}, y)),
		/* @__PURE__ */ jsx("circle", {
			cx: "126",
			cy: "96",
			r: "14",
			fill: "var(--art-c)",
			className: "art-stamp",
			style: at(800, { transformOrigin: "126px 96px" })
		}),
		/* @__PURE__ */ jsx("path", {
			d: "M62 100Q72 88 80 100T98 98",
			pathLength: 1,
			className: "art-draw art-ink",
			style: at(600)
		})
	] }),
	loans: /* @__PURE__ */ jsxs(Fragment, { children: [[
		88,
		70,
		52,
		34,
		16
	].map((h, i) => /* @__PURE__ */ jsx("rect", {
		x: 32 + i * 28,
		y: 122 - h,
		width: "24",
		height: h,
		fill: i === 4 ? "var(--art-c)" : "var(--art-b)",
		stroke: "var(--art-a)",
		strokeWidth: "3",
		className: "art-grow",
		style: at(i * 110, { transformOrigin: `0 122px` })
	}, h)), /* @__PURE__ */ jsx("g", {
		className: "art-steps",
		style: at(700),
		children: /* @__PURE__ */ jsx(Coin, {
			x: 156,
			y: 93,
			r: 11
		})
	})] }),
	insurance: /* @__PURE__ */ jsxs(Fragment, { children: [
		[
			34,
			62,
			90,
			118,
			146,
			170
		].map((x, i) => /* @__PURE__ */ jsx("path", {
			d: `M${x} ${14 + i % 3 * 7}v11`,
			className: "art-rain art-line",
			style: at(300 + i % 4 * 160)
		}, x)),
		/* @__PURE__ */ jsxs("g", {
			className: "art-open",
			style: { transformOrigin: "100px 78px" },
			children: [/* @__PURE__ */ jsx("path", {
				d: "M40 78A60 44 0 0 1 160 78Q150 68 140 78Q130 68 120 78Q110 68 100 78Q90 68 80 78Q70 68 60 78Q50 68 40 78Z",
				fill: "var(--art-b)",
				stroke: "var(--art-a)",
				strokeWidth: "3",
				strokeLinejoin: "round"
			}), /* @__PURE__ */ jsx("path", {
				d: "M80 78C82 52 90 40 100 34C110 40 118 52 120 78Q110 68 100 78Q90 68 80 78Z",
				fill: "var(--art-c)",
				stroke: "var(--art-a)",
				strokeWidth: "3",
				strokeLinejoin: "round"
			})]
		}),
		/* @__PURE__ */ jsx("path", {
			d: "M100 74V114Q100 124 91 124T82 115",
			className: "art-line"
		})
	] }),
	"real-estate": /* @__PURE__ */ jsxs(Fragment, { children: [[
		0,
		1,
		2,
		3
	].map((i) => /* @__PURE__ */ jsxs("g", {
		className: "art-floor",
		style: at(i * 200),
		children: [/* @__PURE__ */ jsx("rect", {
			x: "62",
			y: 98 - i * 25,
			width: "76",
			height: "25",
			fill: "var(--art-b)",
			stroke: "var(--art-a)",
			strokeWidth: "3"
		}), [
			74,
			95,
			116
		].map((x, k) => /* @__PURE__ */ jsx("rect", {
			x,
			y: 105 - i * 25,
			width: "11",
			height: "11",
			fill: (i + k) % 3 ? "var(--art-ink)" : "var(--art-c)"
		}, x))]
	}, i)), /* @__PURE__ */ jsx("path", {
		d: "M34 124H166",
		className: "art-line"
	})] }),
	commodities: /* @__PURE__ */ jsx(Fragment, { children: [
		[
			42,
			92,
			0
		],
		[
			82,
			92,
			120
		],
		[
			122,
			92,
			240
		],
		[
			62,
			62,
			420
		],
		[
			102,
			62,
			540
		],
		[
			82,
			32,
			760
		]
	].map(([x, y, delay], i) => /* @__PURE__ */ jsx("path", {
		d: `M${x + 7} ${y}h22l8 28h-38z`,
		fill: i === 5 ? "var(--art-c)" : "var(--art-b)",
		stroke: "var(--art-a)",
		strokeWidth: "3",
		strokeLinejoin: "round",
		className: "art-drop",
		style: at(delay)
	}, i)) }),
	forex: /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx("path", {
			d: "M62 38Q100 10 138 38M138 104Q100 132 62 104",
			pathLength: 1,
			className: "art-draw"
		}),
		/* @__PURE__ */ jsx("g", {
			className: "art-swap-a",
			children: /* @__PURE__ */ jsx(Coin, {
				x: 62,
				y: 71,
				r: 24
			})
		}),
		/* @__PURE__ */ jsx("g", {
			className: "art-swap-b",
			children: /* @__PURE__ */ jsx(Coin, {
				x: 138,
				y: 71,
				r: 24,
				sign: "$"
			})
		})
	] }),
	trading: /* @__PURE__ */ jsx(Fragment, { children: [
		[
			40,
			78,
			30,
			1
		],
		[
			64,
			62,
			34,
			1
		],
		[
			88,
			70,
			26,
			0
		],
		[
			112,
			46,
			36,
			1
		],
		[
			136,
			56,
			24,
			0
		],
		[
			160,
			28,
			40,
			1
		]
	].map(([x, y, h, up], i) => /* @__PURE__ */ jsxs("g", {
		className: "art-grow",
		style: at(i * 130, { transformOrigin: `${x}px ${y + h}px` }),
		children: [/* @__PURE__ */ jsx("path", {
			d: `M${x} ${y - 10}V${y + h + 10}`,
			className: "art-line"
		}), /* @__PURE__ */ jsx("rect", {
			x: x - 8,
			y,
			width: "16",
			height: h,
			fill: up ? "var(--art-b)" : "var(--art-c)",
			stroke: "var(--art-a)",
			strokeWidth: "3"
		})]
	}, x)) }),
	"investment-banking": /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("g", {
		className: "art-join-a",
		children: /* @__PURE__ */ jsx("path", {
			d: "M40 40H92V60A11 11 0 0 1 92 82V102H40Z",
			fill: "var(--art-b)",
			stroke: "var(--art-a)",
			strokeWidth: "3",
			strokeLinejoin: "round"
		})
	}), /* @__PURE__ */ jsx("g", {
		className: "art-join-b",
		children: /* @__PURE__ */ jsx("path", {
			d: "M160 40H92V60A11 11 0 0 1 92 82V102H160Z",
			fill: "var(--art-c)",
			stroke: "var(--art-a)",
			strokeWidth: "3",
			strokeLinejoin: "round"
		})
	})] }),
	tax: /* @__PURE__ */ jsx(Fragment, { children: [
		[
			36,
			92,
			12
		],
		[
			80,
			68,
			20
		],
		[
			124,
			44,
			26
		]
	].map(([x, y, fill], i) => /* @__PURE__ */ jsxs("g", { children: [
		/* @__PURE__ */ jsx("path", {
			d: `M${x - 4} ${y + 34}h48V126h-48z`,
			fill: "var(--art-a)",
			opacity: "0.22"
		}),
		/* @__PURE__ */ jsx("path", {
			d: `M${x + 3} ${y + 32}l-${(fill / 10).toFixed(1)} -${fill}h${(34 + fill / 5).toFixed(1)}l-${(fill / 10).toFixed(1)} ${fill}z`,
			fill: "var(--art-c)",
			className: "art-grow",
			style: at(i * 420, { transformOrigin: `0 ${y + 32}px` })
		}),
		/* @__PURE__ */ jsx("path", {
			d: `M${x} ${y}h40l-4 32h-32z`,
			className: "art-line"
		})
	] }, x)) })
};
/** The topic's drawing. It plays once when it comes into view, and again when pointed at. */
function TopicArt({ topic, className = "" }) {
	const svg = useRef(null);
	const [run, setRun] = useState(0);
	useEffect(() => {
		const element = svg.current;
		const play = () => setRun((n) => n + 1);
		const observer = new IntersectionObserver(([entry]) => {
			if (!entry.isIntersecting) return;
			observer.disconnect();
			play();
		}, { threshold: .5 });
		observer.observe(element);
		const host = element.closest("a") ?? element;
		host.addEventListener("pointerenter", play);
		return () => {
			observer.disconnect();
			host.removeEventListener("pointerenter", play);
		};
	}, [topic]);
	return /* @__PURE__ */ jsx("svg", {
		ref: svg,
		viewBox: "0 0 200 140",
		"aria-hidden": "true",
		className: "topic-art " + className,
		children: /* @__PURE__ */ jsx("g", {
			className: run ? "art-run" : void 0,
			children: DRAWINGS[topic]
		}, run)
	});
}
// src/components/home/TopicWall.tsx
var COUNT = guides.length + TOPICS.reduce((sum, topic) => sum + topic.notes.length, 0);
/** Every blog topic, each with a drawing that acts out its main idea. */
function TopicWall() {
	return /* @__PURE__ */ jsxs("section", {
		className: "wrap pt-20 sm:pt-28",
		"aria-labelledby": "topics-title",
		children: [
			/* @__PURE__ */ jsx("h2", {
				id: "topics-title",
				className: "max-w-3xl text-3xl font-extrabold sm:text-5xl",
				children: "From “what is money?” to options and mergers"
			}),
			/* @__PURE__ */ jsxs("p", {
				className: "mt-4 max-w-xl text-lg text-muted",
				children: [COUNT, " guides in plain words, with comparisons from daily life, and worked numbers in rupees."]
			}),
			/* @__PURE__ */ jsx("ul", {
				className: "mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4",
				children: TOPICS.map(({ slug, name, blurb, colour }) => /* @__PURE__ */ jsx("li", {
					"data-cat": colour,
					"data-reveal": true,
					className: "flex",
					children: /* @__PURE__ */ jsxs(Link, {
						to: "/blog/topic/" + slug,
						className: "group flex w-full flex-col justify-between rounded bg-cat p-4 text-on-cat sm:p-6",
						children: [/* @__PURE__ */ jsx(TopicArt, { topic: slug }), /* @__PURE__ */ jsxs("span", {
							className: "mt-4 block",
							children: [/* @__PURE__ */ jsx("span", {
								className: "block text-lg font-extrabold leading-tight tracking-[-0.02em] decoration-2 underline-offset-4 group-hover:underline sm:text-2xl",
								children: name
							}), /* @__PURE__ */ jsx("span", {
								className: "mt-1 hidden leading-snug sm:block",
								children: blurb
							})]
						})]
					})
				}, slug))
			})
		]
	});
}
// src/components/ui/Photo.tsx
/** An image that disappears if it can't load, including when it failed before React started. */
function Photo(props) {
	const image = useRef(null);
	const [failed, setFailed] = useState(false);
	useEffect(() => {
		if (image.current?.complete && !image.current.naturalWidth && props.loading !== "lazy") setFailed(true);
	}, [props.loading]);
	return failed ? null : /* @__PURE__ */ jsx("img", {
		ref: image,
		...props,
		onError: () => setFailed(true)
	});
}
// src/components/blog/PostRow.tsx
/** One post in a list. The photo shows from tablet width up. */
function PostRow({ post, heading: Heading = "h3", grouped = false }) {
	const photo = post.featuredImage?.url !== "/social.png" && post.featuredImage?.url;
	return /* @__PURE__ */ jsx("li", {
		"data-reveal": true,
		className: "border-b border-rule",
		children: /* @__PURE__ */ jsxs(Link, {
			to: `/blog/${post.slug}`,
			className: `group grid gap-x-8 gap-y-2 py-6 ${photo ? "sm:grid-cols-[1fr_12rem]" : ""}`,
			children: [/* @__PURE__ */ jsxs("span", {
				className: "block",
				children: [
					/* @__PURE__ */ jsx(Heading, {
						className: "max-w-2xl text-xl font-bold leading-snug decoration-2 underline-offset-4 group-hover:underline sm:text-2xl",
						children: post.title
					}),
					/* @__PURE__ */ jsx("span", {
						className: "mt-2 block max-w-2xl text-muted",
						children: post.excerpt
					}),
					!grouped && /* @__PURE__ */ jsxs("span", {
						className: "mt-3 block text-sm text-muted",
						children: [
							post.category.name,
							", ",
							post.readingTimeMinutes,
							" min read"
						]
					})
				]
			}), photo && /* @__PURE__ */ jsx(Photo, {
				src: photo,
				alt: "",
				loading: "lazy",
				width: 192,
				height: 128,
				className: "hidden aspect-[3/2] w-full rounded object-cover sm:block"
			})]
		})
	});
}
// src/hooks/useSeo.ts
var SITE = "https://www.rupeeuncle.com";
var SeoContext = createContext(null);
/** Search results cut long descriptions off mid-word, so keep the sentences that fit. */
function fit(text, limit = 158) {
	if (text.length <= limit) return text;
	let kept = "";
	for (const sentence of text.split(/(?<=[.?!]) /)) {
		if (kept.length + sentence.length > limit) break;
		kept += (kept && " ") + sentence;
	}
	return kept.length >= 70 ? kept : text.slice(0, text.lastIndexOf(" ", limit - 1)).replace(/[,;:.]$/, "") + "…";
}
/** Every page has its own preview image. scripts/prerender.mjs draws them at build time. */
var previewPath = (path) => path === "/" ? "/social.png" : "/preview" + path + ".png";
function pageTags({ title, description: full, canonicalPath, noindex, published }) {
	const url = canonicalPath && !noindex ? SITE + canonicalPath : "";
	const fullTitle = title.length > 52 ? title : title + " | RupeeUncle";
	const description = fit(full);
	const preview = SITE + previewPath(url ? canonicalPath : "/");
	const alt = url && canonicalPath !== "/" ? `${title}, on RupeeUncle` : "RupeeUncle, free financial calculators and guides for India";
	return {
		title: fullTitle,
		url,
		meta: {
			description,
			robots: noindex ? "noindex, follow" : "index, follow, max-image-preview:large",
			"og:type": published ? "article" : "website",
			"og:title": fullTitle,
			"og:description": description,
			"og:url": url,
			"og:image": preview,
			"og:image:type": "image/png",
			"og:image:width": "1200",
			"og:image:height": "630",
			"og:image:alt": alt,
			"article:published_time": published ?? "",
			"twitter:title": fullTitle,
			"twitter:description": description,
			"twitter:image": preview,
			"twitter:image:alt": alt
		}
	};
}
/** Open Graph names go in "property", all others in "name". */
var isProperty = (name) => /^(og|article):/.test(name);
function useSeo(props) {
	useContext(SeoContext)?.(props);
	const { title, description, canonicalPath, noindex, published } = props;
	useEffect(() => {
		const tags = pageTags({
			title,
			description,
			canonicalPath,
			noindex,
			published
		});
		document.title = tags.title;
		for (const [name, value] of Object.entries(tags.meta)) {
			const attr = isProperty(name) ? "property" : "name";
			const tag = document.head.querySelector(`meta[${attr}="${name}"]`) ?? document.createElement("meta");
			if (!value) {
				tag.remove();
				continue;
			}
			tag.setAttribute(attr, name);
			tag.setAttribute("content", value);
			if (!tag.isConnected) document.head.appendChild(tag);
		}
		const link = document.head.querySelector("link[rel=\"canonical\"]") ?? document.createElement("link");
		if (!tags.url) link.remove();
		else {
			link.setAttribute("rel", "canonical");
			link.setAttribute("href", tags.url);
			if (!link.isConnected) document.head.appendChild(link);
		}
	}, [
		title,
		description,
		canonicalPath,
		noindex,
		published
	]);
}
// src/components/JsonLd.tsx
function JsonLd({ data }) {
	const html = JSON.stringify({
		"@context": "https://schema.org",
		...data
	}).replace(/</g, "\\u003c");
	return /* @__PURE__ */ jsx("script", {
		type: "application/ld+json",
		dangerouslySetInnerHTML: { __html: html }
	});
}
function BreadcrumbData({ items }) {
	return /* @__PURE__ */ jsx(JsonLd, { data: {
		"@type": "BreadcrumbList",
		itemListElement: [["Home", "/"], ...items].map(([name, path], index) => ({
			"@type": "ListItem",
			position: index + 1,
			name,
			item: SITE + path
		}))
	} });
}
// src/pages/HomePage.tsx
function HomePage() {
	useSeo({
		title: "Free Financial Calculators and Guides for India",
		description: "Work out SIP returns, loan EMIs, FD maturity and income tax with 70 free calculators, and read plain guides on money. Made for India, with no sign-up.",
		canonicalPath: "/"
	});
	const { recent, clearRecent } = useRecentCalculations();
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(JsonLd, { data: {
			"@type": "WebSite",
			name: "RupeeUncle",
			url: SITE + "/",
			inLanguage: "en-IN"
		} }),
		/* @__PURE__ */ jsx(JsonLd, { data: {
			"@type": "Organization",
			name: "RupeeUncle",
			url: SITE + "/",
			logo: SITE + "/icon-512.png"
		} }),
		/* @__PURE__ */ jsx(SipHero, {}),
		recent.length > 0 && /* @__PURE__ */ jsx("section", {
			className: "border-b border-rule bg-tint",
			"aria-labelledby": "recent-title",
			children: /* @__PURE__ */ jsxs("div", {
				className: "wrap flex flex-wrap items-center gap-x-6 gap-y-1 py-4",
				children: [
					/* @__PURE__ */ jsx("h2", {
						id: "recent-title",
						className: "font-bold tracking-normal",
						children: "Pick up where you left off"
					}),
					recent.slice(0, 4).map((item) => /* @__PURE__ */ jsx(Link, {
						to: "/calculators/" + item.calculatorSlug + inputHash(item.inputs),
						className: "link py-2",
						children: item.calculatorName
					}, item.calculatorSlug)),
					/* @__PURE__ */ jsx("button", {
						onClick: clearRecent,
						className: "py-2 text-muted underline underline-offset-4 md:ml-auto",
						children: "Clear history"
					})
				]
			})
		}),
		/* @__PURE__ */ jsx(Directory, {}),
		/* @__PURE__ */ jsx(GrowthStory, {}),
		/* @__PURE__ */ jsx(TopicWall, {}),
		/* @__PURE__ */ jsxs("section", {
			className: "wrap pt-20 sm:pt-28",
			"aria-labelledby": "guides-title",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "mb-5 flex flex-wrap items-end justify-between gap-4",
				children: [/* @__PURE__ */ jsx("h2", {
					id: "guides-title",
					className: "text-3xl font-extrabold sm:text-5xl",
					children: "Worked examples, in rupees"
				}), /* @__PURE__ */ jsxs(Link, {
					to: "/blog",
					className: "link flex items-center gap-1.5 py-2",
					children: ["All posts ", /* @__PURE__ */ jsx(ArrowRight, { size: 17 })]
				})]
			}), /* @__PURE__ */ jsx("ul", {
				className: "border-t border-ink",
				children: guides.slice(0, 3).map((post) => /* @__PURE__ */ jsx(PostRow, { post }, post.slug))
			})]
		})
	] });
}
// src/App.tsx
function ScrollToTop() {
	const { pathname } = useLocation();
	useEffect(() => {
		window.scrollTo({
			top: 0,
			behavior: "instant"
		});
	}, [pathname]);
	return null;
}
var CalculatorsListPage = lazy(() => import("./assets/CalculatorsListPage-Df3EAfGV.js"));
var CalculatorPage = lazy(() => import("./assets/CalculatorPage-gHs07eLy.js"));
var BlogListPage = lazy(() => import("./assets/BlogListPage-CNBwdNB1.js"));
var BlogPostPage = lazy(() => import("./assets/BlogPostPage-CDaRHRUw.js"));
var AboutUsPage = lazy(() => import("./assets/AboutUsPage-D6jzeF30.js"));
var ContactUsPage = lazy(() => import("./assets/ContactUsPage-C-SUaL63.js"));
var PrivacyPolicyPage = lazy(() => import("./assets/PrivacyPolicyPage-DkIV494B.js"));
var TermsAndConditionsPage = lazy(() => import("./assets/TermsAndConditionsPage-BxibzwWf.js"));
var DisclaimerPage = lazy(() => import("./assets/DisclaimerPage-CElg-qsa.js"));
var CookiePolicyPage = lazy(() => import("./assets/CookiePolicyPage-Bn9zyiD0.js"));
var AffiliateDisclosurePage = lazy(() => import("./assets/AffiliateDisclosurePage-DXoCA2jR.js"));
var DmcaPolicyPage = lazy(() => import("./assets/DmcaPolicyPage-C55woH85.js"));
var NotFoundPage = lazy(() => import("./assets/NotFoundPage-6Puve-Gp.js"));
function App() {
	return /* @__PURE__ */ jsxs(Suspense, {
		fallback: /* @__PURE__ */ jsx("p", {
			role: "status",
			className: "p-10 text-center",
			children: "Loading…"
		}),
		children: [/* @__PURE__ */ jsx(ScrollToTop, {}), /* @__PURE__ */ jsx(Routes, { children: /* @__PURE__ */ jsxs(Route, {
			element: /* @__PURE__ */ jsx(Layout, {}),
			children: [
				/* @__PURE__ */ jsx(Route, {
					index: true,
					element: /* @__PURE__ */ jsx(HomePage, {})
				}),
				/* @__PURE__ */ jsx(Route, {
					path: "calculators",
					element: /* @__PURE__ */ jsx(CalculatorsListPage, {})
				}),
				/* @__PURE__ */ jsx(Route, {
					path: "calculators/category/:category",
					element: /* @__PURE__ */ jsx(CalculatorsListPage, {})
				}),
				/* @__PURE__ */ jsx(Route, {
					path: "calculators/:slug",
					element: /* @__PURE__ */ jsx(CalculatorPage, {})
				}),
				/* @__PURE__ */ jsx(Route, {
					path: "blog",
					element: /* @__PURE__ */ jsx(BlogListPage, {})
				}),
				/* @__PURE__ */ jsx(Route, {
					path: "blog/topic/:topic",
					element: /* @__PURE__ */ jsx(BlogListPage, {})
				}),
				/* @__PURE__ */ jsx(Route, {
					path: "blog/:slug",
					element: /* @__PURE__ */ jsx(BlogPostPage, {})
				}),
				/* @__PURE__ */ jsx(Route, {
					path: "about-us",
					element: /* @__PURE__ */ jsx(AboutUsPage, {})
				}),
				/* @__PURE__ */ jsx(Route, {
					path: "contact-us",
					element: /* @__PURE__ */ jsx(ContactUsPage, {})
				}),
				/* @__PURE__ */ jsx(Route, {
					path: "privacy-policy",
					element: /* @__PURE__ */ jsx(PrivacyPolicyPage, {})
				}),
				/* @__PURE__ */ jsx(Route, {
					path: "terms-and-conditions",
					element: /* @__PURE__ */ jsx(TermsAndConditionsPage, {})
				}),
				/* @__PURE__ */ jsx(Route, {
					path: "disclaimer",
					element: /* @__PURE__ */ jsx(DisclaimerPage, {})
				}),
				/* @__PURE__ */ jsx(Route, {
					path: "cookie-policy",
					element: /* @__PURE__ */ jsx(CookiePolicyPage, {})
				}),
				/* @__PURE__ */ jsx(Route, {
					path: "affiliate-disclosure",
					element: /* @__PURE__ */ jsx(AffiliateDisclosurePage, {})
				}),
				/* @__PURE__ */ jsx(Route, {
					path: "dmca-policy",
					element: /* @__PURE__ */ jsx(DmcaPolicyPage, {})
				}),
				/* @__PURE__ */ jsx(Route, {
					path: "*",
					element: /* @__PURE__ */ jsx(NotFoundPage, {})
				})
			]
		}) })]
	});
}
// src/data/blogPosts/noteIndex.ts
var noteIndex = {
	"what-is-money": {
		"title": "What is money, and where does it come from?",
		"definition": "Money is anything people accept as payment, use to compare prices and can save for later. Most money today is not notes and coins. It is numbers in bank accounts.",
		"keywords": [
			"Commodity money",
			"Fiat money",
			"Bank money",
			"Digital rupee"
		],
		"calculators": ["inflation-calculator", "savings-interest-calculator"],
		"minutes": 3
	},
	"how-to-make-a-budget": {
		"title": "How do you make a budget that works?",
		"definition": "A budget is a plan for your money, made before you spend it. It tells you how much can go to needs, wants and savings each month.",
		"keywords": [
			"50/30/20 rule",
			"Zero-based budget",
			"Envelope method",
			"Pay yourself first"
		],
		"calculators": [
			"budget-calculator",
			"savings-goal-calculator",
			"emergency-fund-calculator"
		],
		"minutes": 3
	},
	"what-is-inflation": {
		"title": "What is inflation?",
		"definition": "Inflation is a general rise in prices over time. The same money buys a little less each year.",
		"keywords": [
			"Demand-pull",
			"Cost-push",
			"Deflation",
			"Hyperinflation"
		],
		"calculators": ["inflation-calculator", "future-value-calculator"],
		"minutes": 3
	},
	"what-is-compound-interest": {
		"title": "What is compound interest?",
		"definition": "Compound interest is interest on your money and on the interest it has already earned.",
		"keywords": [
			"Simple interest",
			"Compound interest",
			"Compounding frequency",
			"Compounding against you"
		],
		"calculators": [
			"compound-interest-calculator",
			"sip-calculator",
			"simple-interest-calculator"
		],
		"minutes": 3
	},
	"time-value-of-money": {
		"title": "What is the time value of money?",
		"definition": "Money today is worth more than the same amount later, because you can put it to work in between, and because prices rise. This idea is behind every loan, bond and investment.",
		"keywords": [
			"Future value",
			"Present value",
			"Discount rate",
			"Annuity"
		],
		"calculators": [
			"present-value-calculator",
			"future-value-calculator",
			"inflation-calculator"
		],
		"minutes": 3
	},
	"assets-liabilities-and-net-worth": {
		"title": "What are assets, liabilities and net worth?",
		"definition": "Assets are things you own that have value. Liabilities are what you owe. Net worth is the first minus the second.",
		"keywords": [
			"Liquid assets",
			"Long-term assets",
			"Short-term liabilities",
			"Long-term liabilities"
		],
		"calculators": ["net-worth-calculator", "budget-calculator"],
		"minutes": 3
	},
	"risk-and-diversification": {
		"title": "What are risk and diversification?",
		"definition": "Risk is the chance that you get less than you expected. Diversification means spreading your money so that one bad result cannot do too much harm.",
		"keywords": [
			"Market risk",
			"Company risk",
			"Inflation risk",
			"Liquidity risk"
		],
		"calculators": ["wealth-calculator", "goal-planning-calculator"],
		"minutes": 3
	},
	"how-to-start-investing": {
		"title": "How do you start investing?",
		"definition": "Investing means putting money into something that you expect to grow or pay you over years. Saving keeps money safe. Investing accepts some risk in return for a better chance of beating inflation.",
		"keywords": [
			"Equity",
			"Debt",
			"Gold",
			"Real estate"
		],
		"calculators": [
			"goal-planning-calculator",
			"sip-calculator",
			"wealth-calculator"
		],
		"minutes": 4
	},
	"epf-ppf-and-nps": {
		"title": "What are EPF, PPF and NPS?",
		"definition": "These are three long-term savings schemes for retirement. EPF is for employees, PPF is open to any resident individual, and NPS invests in the markets for a pension.",
		"keywords": [
			"EPF",
			"VPF",
			"PPF",
			"NPS"
		],
		"calculators": [
			"epf-calculator",
			"ppf-calculator",
			"nps-calculator",
			"retirement-calculator"
		],
		"minutes": 4
	},
	"how-to-spot-financial-fraud": {
		"title": "How do you spot a financial fraud?",
		"definition": "A financial fraud is a trick to make you hand over money or information. Most of them use the same three tools: greed, fear and hurry.",
		"keywords": [
			"Investment fraud",
			"Digital arrest",
			"Phishing",
			"Loan app fraud"
		],
		"calculators": ["compound-interest-calculator", "cagr-calculator"],
		"minutes": 4
	},
	"how-a-bank-works": {
		"title": "How does a bank work?",
		"definition": "A bank takes deposits from people who have spare money, lends most of it to people who need money, and earns the difference between the two interest rates.",
		"keywords": [
			"Public sector bank",
			"Private bank",
			"Small finance and payments banks",
			"Co-operative and regional rural banks"
		],
		"calculators": [
			"savings-interest-calculator",
			"fd-calculator",
			"emi-calculator"
		],
		"minutes": 4
	},
	"types-of-bank-accounts": {
		"title": "What are the types of bank accounts?",
		"definition": "A bank account is a safe place for money with a record of everything that goes in and out. Different accounts suit daily spending, business payments and long-term saving.",
		"keywords": [
			"Savings account",
			"Current account",
			"Fixed and recurring deposits",
			"Salary account"
		],
		"calculators": [
			"savings-interest-calculator",
			"fd-calculator",
			"rd-calculator"
		],
		"minutes": 3
	},
	"how-upi-and-bank-transfers-work": {
		"title": "How do UPI, IMPS, NEFT and RTGS work?",
		"definition": "These are the systems that move money from one bank account to another in India. UPI and IMPS are instant, NEFT works in half-hourly batches, and RTGS is for large sums.",
		"keywords": [
			"UPI",
			"IMPS",
			"NEFT",
			"RTGS"
		],
		"calculators": ["budget-calculator", "gst-calculator"],
		"minutes": 4
	},
	"what-the-rbi-and-repo-rate-do": {
		"title": "What do the RBI and the repo rate do?",
		"definition": "The Reserve Bank of India, or RBI, is the country’s central bank. The repo rate is what it charges banks for short loans, and it influences every other interest rate.",
		"keywords": [
			"Repo rate",
			"Cash reserve ratio",
			"Statutory liquidity ratio",
			"Open market operations"
		],
		"calculators": ["home-loan-calculator", "home-loan-balance-transfer-calculator"],
		"minutes": 3
	},
	"what-happens-when-a-bank-fails": {
		"title": "What happens if a bank fails?",
		"definition": "When a bank cannot meet its promises, the RBI steps in. It may limit withdrawals, replace the management, or merge the bank with a stronger one. Deposit insurance pays you up to ₹5 lakh.",
		"keywords": [
			"Prompt corrective action",
			"Moratorium",
			"Merger",
			"Liquidation"
		],
		"calculators": ["fd-calculator", "emergency-fund-calculator"],
		"minutes": 4
	},
	"what-is-an-nbfc": {
		"title": "What is an NBFC?",
		"definition": "A non-banking financial company, or NBFC, lends money or finances purchases but is not a bank. It cannot offer savings accounts, and most NBFCs cannot take deposits from the public.",
		"keywords": [
			"Vehicle and equipment finance",
			"Gold loan company",
			"Housing finance company",
			"Microfinance and digital lenders"
		],
		"calculators": [
			"gold-loan-calculator",
			"personal-loan-calculator",
			"flat-vs-reducing-rate-calculator"
		],
		"minutes": 3
	},
	"what-is-gdp": {
		"title": "What is GDP?",
		"definition": "Gross domestic product, or GDP, is the value of all the finished goods and services a country produces in a year. It is the usual measure of the size of an economy.",
		"keywords": [
			"Nominal GDP",
			"Real GDP",
			"GDP per person",
			"GDP at purchasing power parity"
		],
		"calculators": ["cagr-calculator", "inflation-calculator"],
		"minutes": 4
	},
	"what-is-the-union-budget": {
		"title": "What is the Union Budget?",
		"definition": "The Union Budget is the central government’s yearly plan for what it will collect and spend. It also contains most changes to taxes, and is presented to Parliament on 1 February.",
		"keywords": [
			"Revenue receipts",
			"Capital receipts",
			"Revenue expenditure",
			"Capital expenditure"
		],
		"calculators": ["income-tax-calculator-new-regime", "old-vs-new-tax-regime-calculator"],
		"minutes": 3
	},
	"what-is-a-recession": {
		"title": "What is a recession?",
		"definition": "A recession is a period when an economy shrinks instead of growing. Many people use a simple rule: real GDP falls for two quarters in a row.",
		"keywords": [
			"Slowdown",
			"Recession",
			"Depression",
			"Stagflation"
		],
		"calculators": ["emergency-fund-calculator", "debt-payoff-calculator"],
		"minutes": 3
	},
	"what-is-equity": {
		"title": "What is equity?",
		"definition": "Equity is the part of something you own after taking away what is owed on it. In a company, it is the owners’ share.",
		"keywords": [
			"Shareholders’ equity",
			"Home equity",
			"Private equity",
			"Sweat equity"
		],
		"calculators": ["net-worth-calculator", "roi-calculator"],
		"minutes": 4
	},
	"what-are-stocks": {
		"title": "What are stocks and shares?",
		"definition": "A share is one small unit of ownership in a company. “Stocks” is the everyday word for shares in general.",
		"keywords": [
			"Common shares",
			"Preference shares",
			"Large, mid and small cap",
			"Growth and value"
		],
		"calculators": [
			"stock-average-calculator",
			"brokerage-calculator",
			"cagr-calculator"
		],
		"minutes": 4
	},
	"how-the-stock-market-works": {
		"title": "How does the stock market work?",
		"definition": "The stock market is where investors buy and sell shares of listed companies. An index, such as the Nifty 50, tracks a group of them in one number.",
		"keywords": [
			"Primary market",
			"Secondary market",
			"Sensex",
			"Nifty 50"
		],
		"calculators": ["lumpsum-calculator", "sip-calculator"],
		"minutes": 4
	},
	"how-to-buy-your-first-share": {
		"title": "How do you buy your first share?",
		"definition": "To buy a share in India you need a bank account, a demat account that holds your shares, and a trading account with a broker. After that, an order takes seconds. Choosing what to buy takes longer.",
		"keywords": [
			"Full-service broker",
			"Discount broker",
			"Market order",
			"Limit order"
		],
		"calculators": ["brokerage-calculator", "stock-average-calculator"],
		"minutes": 4
	},
	"what-is-market-capitalisation": {
		"title": "What is market capitalisation?",
		"definition": "Market capitalisation, or market cap, is what the stock market says a whole company is worth. It is the share price multiplied by the number of shares.",
		"keywords": [
			"Large-cap",
			"Mid-cap",
			"Small-cap",
			"Free-float market cap"
		],
		"calculators": ["cagr-calculator", "business-valuation-calculator"],
		"minutes": 3
	},
	"how-to-read-financial-statements": {
		"title": "How do you read a company’s financial statements?",
		"definition": "Every company publishes three main statements. The profit and loss account shows what it earned, the balance sheet shows what it owns and owes, and the cash flow statement shows where the money really went.",
		"keywords": [
			"Profit and loss account",
			"Balance sheet",
			"Cash flow statement",
			"Notes to the accounts"
		],
		"calculators": [
			"profit-margin-calculator",
			"roi-calculator",
			"business-valuation-calculator"
		],
		"minutes": 4
	},
	"how-to-value-a-share": {
		"title": "How do you know if a share is cheap or expensive?",
		"definition": "Valuation means comparing a share’s price with what the business earns, owns and may earn in future. A share is cheap only if you get more value than you pay for.",
		"keywords": [
			"P/E ratio",
			"P/B ratio",
			"EV/EBITDA",
			"PEG ratio"
		],
		"calculators": [
			"business-valuation-calculator",
			"cagr-calculator",
			"present-value-calculator"
		],
		"minutes": 4
	},
	"what-is-an-ipo": {
		"title": "What is an IPO?",
		"definition": "An initial public offering, or IPO, is the first time a company sells its shares to the public and lists them on a stock exchange.",
		"keywords": [
			"Fresh issue",
			"Offer for sale",
			"Book-built issue",
			"Fixed-price issue"
		],
		"calculators": ["cagr-calculator", "stock-average-calculator"],
		"minutes": 4
	},
	"what-is-a-dividend": {
		"title": "What is a dividend?",
		"definition": "A dividend is a part of a company’s profit that it pays out to its shareholders.",
		"keywords": [
			"Interim dividend",
			"Final dividend",
			"Special dividend",
			"Bonus shares"
		],
		"calculators": ["dividend-yield-calculator"],
		"minutes": 3
	},
	"bonus-splits-rights-and-buybacks": {
		"title": "What are bonus issues, splits, rights and buybacks?",
		"definition": "These are corporate actions: steps a company takes that change the number of its shares. Some change nothing about your wealth, and some ask you to make a decision.",
		"keywords": [
			"Bonus issue",
			"Stock split",
			"Rights issue",
			"Buyback"
		],
		"calculators": ["stock-average-calculator", "dividend-yield-calculator"],
		"minutes": 4
	},
	"bull-and-bear-markets": {
		"title": "What are bull and bear markets?",
		"definition": "A bull market is a long period of rising prices and confidence. A bear market is a long period of falling prices and fear, usually counted as a drop of 20% or more from the peak.",
		"keywords": [
			"Correction",
			"Bear market",
			"Crash",
			"Sideways market"
		],
		"calculators": [
			"sip-calculator",
			"lumpsum-calculator",
			"swp-calculator"
		],
		"minutes": 3
	},
	"what-is-a-mutual-fund": {
		"title": "What is a mutual fund?",
		"definition": "A mutual fund collects money from many people and invests it in shares, bonds or both. Each investor owns units of the whole basket.",
		"keywords": [
			"Equity funds",
			"Debt funds",
			"Hybrid funds",
			"ELSS"
		],
		"calculators": [
			"sip-calculator",
			"mutual-fund-comparison-calculator",
			"expense-ratio-impact-calculator"
		],
		"minutes": 4
	},
	"index-funds-and-etfs": {
		"title": "What are index funds and ETFs?",
		"definition": "An index fund copies a market index, such as the Nifty 50, instead of trying to beat it. An exchange-traded fund, or ETF, does much the same but trades like a share.",
		"keywords": [
			"Index mutual fund",
			"Equity ETF",
			"Gold ETF",
			"Bond ETF"
		],
		"calculators": ["expense-ratio-impact-calculator", "lumpsum-calculator"],
		"minutes": 3
	},
	"how-a-sip-works": {
		"title": "How does a SIP work?",
		"definition": "A systematic investment plan, or SIP, puts a fixed amount into a mutual fund on a fixed day, usually every month. It is a way of investing, and not a product or a guarantee.",
		"keywords": [
			"Regular SIP",
			"Step-up SIP",
			"Flexible SIP",
			"SWP"
		],
		"calculators": [
			"sip-calculator",
			"step-up-sip-calculator",
			"swp-calculator"
		],
		"minutes": 3
	},
	"how-to-choose-a-mutual-fund": {
		"title": "How do you choose a mutual fund?",
		"definition": "Choosing a fund means first deciding what the money is for, then the type of fund, and only then the name. The type decides most of your result. The name decides much less.",
		"keywords": [
			"Liquid and overnight funds",
			"Short-term debt funds",
			"Hybrid funds",
			"Equity funds"
		],
		"calculators": [
			"mutual-fund-comparison-calculator",
			"expense-ratio-impact-calculator",
			"sip-calculator"
		],
		"minutes": 4
	},
	"pms-aif-and-hedge-funds": {
		"title": "What are PMS, AIFs and hedge funds?",
		"definition": "These are investment services for wealthy people and institutions. They have high minimum amounts, fewer rules than mutual funds, higher fees and more room for the manager to take risks.",
		"keywords": [
			"PMS",
			"AIF Category I and II",
			"AIF Category III",
			"SIF"
		],
		"calculators": [
			"roi-calculator",
			"cagr-calculator",
			"xirr-calculator"
		],
		"minutes": 4
	},
	"what-is-a-bond": {
		"title": "What is a bond?",
		"definition": "A bond is a loan you give to a government or a company. It pays you interest and returns your money on a fixed date.",
		"keywords": [
			"Government securities",
			"Treasury bills",
			"Corporate bonds",
			"Zero-coupon bonds"
		],
		"calculators": ["present-value-calculator", "fd-calculator"],
		"minutes": 4
	},
	"bond-yields-and-interest-rates": {
		"title": "Why do bond prices fall when interest rates rise?",
		"definition": "A bond’s yield is the return you earn at the price you pay for it. When rates in the market rise, older bonds with lower interest must become cheaper, so that a buyer earns the new rate.",
		"keywords": [
			"Coupon rate",
			"Current yield",
			"Yield to maturity",
			"Duration"
		],
		"calculators": ["present-value-calculator", "fd-calculator"],
		"minutes": 4
	},
	"what-is-a-fixed-deposit": {
		"title": "What is a fixed deposit?",
		"definition": "A fixed deposit, or FD, is money you leave with a bank for a set time at an interest rate that does not change.",
		"keywords": [
			"Cumulative FD",
			"Non-cumulative FD",
			"Tax-saver FD",
			"Recurring deposit"
		],
		"calculators": [
			"fd-calculator",
			"rd-calculator",
			"nsc-calculator"
		],
		"minutes": 4
	},
	"post-office-savings-schemes": {
		"title": "Which post office savings scheme suits you?",
		"definition": "Post office schemes, also called small savings schemes, are run by the government of India. They pay fixed rates that are usually a little above bank deposits, and the government itself stands behind them.",
		"keywords": [
			"NSC and KVP",
			"SCSS",
			"Monthly Income Scheme",
			"PPF and Sukanya Samriddhi"
		],
		"calculators": [
			"scss-calculator",
			"post-office-mis-calculator",
			"nsc-calculator",
			"kvp-calculator",
			"ppf-calculator",
			"sukanya-samriddhi-yojana-calculator"
		],
		"minutes": 3
	},
	"what-is-a-loan": {
		"title": "What is a loan?",
		"definition": "A loan is money you borrow now and pay back later with interest, usually in equal monthly instalments called EMIs.",
		"keywords": [
			"Secured loan",
			"Unsecured loan",
			"Fixed rate",
			"Floating rate"
		],
		"calculators": [
			"emi-calculator",
			"loan-eligibility-calculator",
			"flat-vs-reducing-rate-calculator"
		],
		"minutes": 4
	},
	"how-home-loans-work": {
		"title": "How do home loans work?",
		"definition": "A home loan is a long, secured loan for buying or building a home. The home itself is the security, so the rate is low, but the lender can sell it if you stop paying.",
		"keywords": [
			"Purchase loan",
			"Construction loan",
			"Balance transfer",
			"Overdraft-linked loan"
		],
		"calculators": [
			"home-loan-calculator",
			"loan-prepayment-calculator",
			"home-loan-balance-transfer-calculator",
			"loan-eligibility-calculator"
		],
		"minutes": 4
	},
	"what-is-a-credit-score": {
		"title": "What is a credit score?",
		"definition": "A credit score is a number, usually from 300 to 900, that shows how reliably you have repaid loans and cards. Higher is better.",
		"keywords": [
			"Payment history",
			"Credit use",
			"Credit age",
			"New applications"
		],
		"calculators": ["loan-eligibility-calculator", "debt-payoff-calculator"],
		"minutes": 3
	},
	"how-credit-cards-work": {
		"title": "How does a credit card work?",
		"definition": "A credit card lets you spend the bank’s money and pay it back by a due date. Pay in full and it costs no interest. Pay less and it is one of the most expensive loans there is.",
		"keywords": [
			"Rewards and cashback cards",
			"Travel cards",
			"Fuel and store cards",
			"Secured cards"
		],
		"calculators": ["credit-card-payoff-calculator", "debt-payoff-calculator"],
		"minutes": 3
	},
	"how-to-get-out-of-debt": {
		"title": "How do you get out of debt?",
		"definition": "Getting out of debt means stopping new borrowing, listing what you owe, and paying one loan down fast while keeping up the minimum on the others. With a plan it takes months or a few years, and not a lifetime.",
		"keywords": [
			"Avalanche",
			"Snowball",
			"Consolidation",
			"Settlement"
		],
		"calculators": [
			"debt-payoff-calculator",
			"credit-card-payoff-calculator",
			"budget-calculator"
		],
		"minutes": 4
	},
	"what-is-insurance": {
		"title": "What is insurance?",
		"definition": "Insurance is a contract. You pay a small, certain amount called the premium, and the insurer pays for a large loss if it happens.",
		"keywords": [
			"Life insurance",
			"Health insurance",
			"Motor insurance",
			"Home and travel insurance"
		],
		"calculators": ["term-insurance-calculator", "health-insurance-calculator"],
		"minutes": 4
	},
	"types-of-life-insurance": {
		"title": "What is life insurance?",
		"definition": "Life insurance pays money to the people you name if you die while the policy is active. It replaces the income they relied on.",
		"keywords": [
			"Term insurance",
			"Endowment and money-back",
			"ULIP",
			"Whole life"
		],
		"calculators": [
			"term-insurance-calculator",
			"human-life-value-calculator",
			"premium-payment-comparison-calculator"
		],
		"minutes": 4
	},
	"how-health-insurance-works": {
		"title": "How does health insurance work?",
		"definition": "Health insurance pays hospital costs up to a yearly limit, so an illness does not empty your savings.",
		"keywords": [
			"Individual plan",
			"Family floater",
			"Top-up plan",
			"Critical illness plan"
		],
		"calculators": ["health-insurance-calculator", "emergency-fund-calculator"],
		"minutes": 3
	},
	"how-motor-insurance-works": {
		"title": "How does motor insurance work?",
		"definition": "Motor insurance pays for harm that your vehicle causes to other people, and, if you choose, for damage to your own vehicle. The first part is required by law in India.",
		"keywords": [
			"Third-party liability",
			"Liability to passengers",
			"Personal accident cover",
			"Own-damage cover"
		],
		"calculators": ["car-loan-calculator", "budget-calculator"],
		"minutes": 4
	},
	"what-is-real-estate": {
		"title": "What is real estate?",
		"definition": "Real estate is land and anything fixed to it, such as homes, shops and warehouses. It can give you a place to live, rent, or a gain when you sell.",
		"keywords": [
			"Residential",
			"Commercial",
			"Industrial",
			"Land"
		],
		"calculators": [
			"rent-vs-buy-calculator",
			"home-loan-calculator",
			"real-estate-capital-gains-calculator"
		],
		"minutes": 4
	},
	"how-to-buy-property-safely": {
		"title": "How do you buy a property safely in India?",
		"definition": "Buying safely means proving three things before you pay: the seller really owns the property, nobody else has a claim on it, and the building is legal.",
		"keywords": [
			"Ready to move in",
			"Under construction",
			"Resale",
			"Plot"
		],
		"calculators": [
			"home-loan-calculator",
			"rent-vs-buy-calculator",
			"real-estate-capital-gains-calculator"
		],
		"minutes": 4
	},
	"what-is-a-reit": {
		"title": "What is a REIT?",
		"definition": "A real estate investment trust, or REIT, owns buildings that earn rent. You buy its units on the stock exchange and receive part of that rent.",
		"keywords": [
			"Office REIT",
			"Retail REIT",
			"SM REIT",
			"InvIT"
		],
		"calculators": ["dividend-yield-calculator", "cagr-calculator"],
		"minutes": 3
	},
	"what-are-commodities": {
		"title": "What are commodities?",
		"definition": "Commodities are basic goods that are much the same whoever produces them, such as gold, crude oil, wheat and copper.",
		"keywords": [
			"Precious metals",
			"Energy",
			"Base metals",
			"Farm goods"
		],
		"calculators": ["cagr-calculator", "gold-capital-gains-calculator"],
		"minutes": 3
	},
	"ways-to-invest-in-gold": {
		"title": "What are the ways to invest in gold?",
		"definition": "Gold is a metal people use to store value. You can hold it as jewellery and coins, or on paper through funds that track its price.",
		"keywords": [
			"Jewellery",
			"Coins and bars",
			"Gold ETFs and funds",
			"Sovereign Gold Bonds"
		],
		"calculators": ["gold-loan-calculator", "gold-capital-gains-calculator"],
		"minutes": 4
	},
	"how-crude-oil-prices-work": {
		"title": "How do crude oil prices work?",
		"definition": "Crude oil is unrefined petroleum. Its price is set in world markets by supply and demand, and it reaches you through petrol, transport, plastics, food and the value of the rupee.",
		"keywords": [
			"Brent",
			"WTI",
			"Indian basket",
			"OPEC+"
		],
		"calculators": ["inflation-calculator", "fno-margin-estimator"],
		"minutes": 4
	},
	"what-is-forex": {
		"title": "What is forex?",
		"definition": "Forex, or foreign exchange, is the swapping of one currency for another. The exchange rate is the price of one currency in terms of the other.",
		"keywords": [
			"Spot",
			"Forward",
			"Futures and options",
			"Travel forex"
		],
		"calculators": ["future-value-calculator", "child-education-calculator"],
		"minutes": 4
	},
	"why-the-rupee-rises-and-falls": {
		"title": "Why does the rupee rise and fall?",
		"definition": "The rupee’s value changes with how much people want rupees compared with other currencies. More demand makes it stronger, and less makes it weaker.",
		"keywords": [
			"Depreciation",
			"Appreciation",
			"Floating rate",
			"Pegged rate"
		],
		"calculators": ["inflation-calculator", "future-value-calculator"],
		"minutes": 4
	},
	"sending-money-abroad": {
		"title": "How do you send money abroad from India?",
		"definition": "Residents of India can send up to $2,50,000 a year abroad under the RBI’s Liberalised Remittance Scheme, or LRS. It covers studies, travel, treatment, gifts and investments.",
		"keywords": [
			"Education and medical",
			"Education paid with a loan",
			"Investments, gifts and others",
			"Overseas tour packages"
		],
		"calculators": [
			"education-loan-calculator",
			"child-education-calculator",
			"future-value-calculator"
		],
		"minutes": 4
	},
	"what-is-trading": {
		"title": "What is trading?",
		"definition": "Trading is buying and selling shares, currencies or commodities over short periods to profit from price changes. Investing means holding for years.",
		"keywords": [
			"Intraday",
			"Swing trading",
			"Positional trading",
			"Algorithmic trading"
		],
		"calculators": ["brokerage-calculator", "stock-average-calculator"],
		"minutes": 4
	},
	"types-of-orders": {
		"title": "What are the types of orders in trading?",
		"definition": "An order tells your broker what to buy or sell, how much, at what price and for how long. Choosing the right type protects you from bad prices and big losses.",
		"keywords": [
			"Market order",
			"Limit order",
			"Stop-loss order",
			"GTT order"
		],
		"calculators": ["brokerage-calculator", "stock-average-calculator"],
		"minutes": 4
	},
	"fundamental-vs-technical-analysis": {
		"title": "What are fundamental and technical analysis?",
		"definition": "Fundamental analysis studies a business to judge what its shares are worth. Technical analysis studies price and volume charts to judge where the price may go next.",
		"keywords": [
			"P/E ratio",
			"Return on equity",
			"Moving average",
			"Support and resistance"
		],
		"calculators": ["cagr-calculator", "business-valuation-calculator"],
		"minutes": 3
	},
	"how-to-read-candlestick-charts": {
		"title": "How do you read a candlestick chart?",
		"definition": "A candlestick shows four prices for one period: where trading opened and closed, and the highest and lowest points in between. A row of candles shows how the mood of buyers and sellers changed.",
		"keywords": [
			"Long body",
			"Doji",
			"Hammer",
			"Engulfing pattern"
		],
		"calculators": ["stock-average-calculator", "brokerage-calculator"],
		"minutes": 4
	},
	"margin-leverage-and-short-selling": {
		"title": "What are margin, leverage and short selling?",
		"definition": "Leverage means trading with more money than you have. Margin is the deposit you put down for it. Short selling means selling something you do not own first, in the hope of buying it back cheaper.",
		"keywords": [
			"Intraday margin",
			"Margin trading facility (MTF)",
			"Futures margin",
			"Short selling"
		],
		"calculators": ["fno-margin-estimator", "brokerage-calculator"],
		"minutes": 4
	},
	"risk-management-in-trading": {
		"title": "How do traders manage risk?",
		"definition": "Risk management means deciding how much you can lose before thinking about how much you can win. It keeps a run of bad luck from ending your trading for good.",
		"keywords": [
			"Position sizing",
			"Stop-loss",
			"Risk-reward ratio",
			"Drawdown limit"
		],
		"calculators": [
			"brokerage-calculator",
			"stock-average-calculator",
			"fno-margin-estimator"
		],
		"minutes": 4
	},
	"futures-and-options": {
		"title": "What are futures and options?",
		"definition": "Futures and options, or F&O, are contracts whose value depends on something else, such as a share or an index. They are also called derivatives.",
		"keywords": [
			"Futures",
			"Call option",
			"Put option",
			"Hedging"
		],
		"calculators": ["fno-margin-estimator", "brokerage-calculator"],
		"minutes": 4
	},
	"options-explained": {
		"title": "What are the Greeks and basic option strategies?",
		"definition": "The Greeks are numbers that show how an option’s price reacts to changes in the share price, time and nervousness in the market. Strategies combine options to limit cost or risk.",
		"keywords": [
			"Delta",
			"Theta",
			"Vega",
			"Gamma"
		],
		"calculators": ["fno-margin-estimator", "brokerage-calculator"],
		"minutes": 4
	},
	"what-is-cryptocurrency": {
		"title": "What is cryptocurrency?",
		"definition": "A cryptocurrency is digital money recorded on a shared computer network instead of by a bank. Bitcoin was the first.",
		"keywords": [
			"Coins",
			"Tokens",
			"Stablecoins",
			"e-Rupee"
		],
		"calculators": ["roi-calculator", "capital-gains-calculator"],
		"minutes": 4
	},
	"what-is-investment-banking": {
		"title": "What is investment banking?",
		"definition": "Investment banks help companies and governments raise large sums of money and buy, sell or merge businesses. They do not take deposits from the public for this work.",
		"keywords": [
			"Capital raising",
			"Mergers and acquisitions",
			"Sales, trading and research",
			"Restructuring"
		],
		"calculators": ["business-valuation-calculator", "present-value-calculator"],
		"minutes": 4
	},
	"how-companies-are-valued": {
		"title": "How is a company valued?",
		"definition": "Valuing a company means estimating what its future cash is worth today. Bankers use several methods, get several answers, and settle on a range instead of one number.",
		"keywords": [
			"Discounted cash flow",
			"Comparable companies",
			"Past deals",
			"Asset value"
		],
		"calculators": [
			"business-valuation-calculator",
			"present-value-calculator",
			"break-even-calculator"
		],
		"minutes": 4
	},
	"debt-vs-equity-funding": {
		"title": "Should a company raise debt or equity?",
		"definition": "A company that needs money can borrow it, which is debt, or sell a part of itself, which is equity. Debt must be repaid with interest. Equity never has to be repaid, but the new owners share in everything for good.",
		"keywords": [
			"Bank loan",
			"Bonds and debentures",
			"Equity",
			"Convertible notes"
		],
		"calculators": [
			"business-loan-calculator",
			"break-even-calculator",
			"business-valuation-calculator"
		],
		"minutes": 4
	},
	"mergers-and-acquisitions": {
		"title": "What are mergers and acquisitions?",
		"definition": "In a merger, two companies join to become one. In an acquisition, one company buys another. Together they are called M&A.",
		"keywords": [
			"Horizontal",
			"Vertical",
			"Conglomerate",
			"Hostile takeover"
		],
		"calculators": ["business-valuation-calculator", "roi-calculator"],
		"minutes": 4
	},
	"venture-capital-and-private-equity": {
		"title": "What are venture capital and private equity?",
		"definition": "Both buy stakes in companies that are not listed. Venture capital backs young companies that may grow fast. Private equity usually buys larger, established ones.",
		"keywords": [
			"Angel and seed",
			"Series A, B and later",
			"Growth equity",
			"Buyout"
		],
		"calculators": ["business-valuation-calculator", "break-even-calculator"],
		"minutes": 4
	},
	"how-income-tax-works": {
		"title": "How does income tax work in India?",
		"definition": "Income tax is a yearly tax on what you earn. It rises in steps called slabs, so only the money inside each step is taxed at that step’s rate.",
		"keywords": [
			"New regime",
			"Old regime",
			"Direct tax",
			"Indirect tax"
		],
		"calculators": [
			"income-tax-calculator-new-regime",
			"old-vs-new-tax-regime-calculator",
			"tds-calculator"
		],
		"minutes": 4
	},
	"how-tds-works": {
		"title": "What is TDS and how do you get it back?",
		"definition": "Tax deducted at source, or TDS, is tax that someone takes off before paying you and sends to the government in your name. It is an advance on your yearly tax, and not an extra tax.",
		"keywords": [
			"On salary",
			"On interest",
			"On rent and property",
			"On professional fees"
		],
		"calculators": [
			"tds-calculator",
			"income-tax-calculator-new-regime",
			"advance-tax-calculator"
		],
		"minutes": 4
	},
	"how-to-file-your-income-tax-return": {
		"title": "How do you file an income tax return?",
		"definition": "An income tax return, or ITR, is a yearly form in which you tell the tax department what you earned, what tax was already paid, and whether you owe more or should get a refund.",
		"keywords": [
			"ITR-1 (Sahaj)",
			"ITR-2",
			"ITR-3",
			"ITR-4 (Sugam)"
		],
		"calculators": [
			"income-tax-calculator-new-regime",
			"old-vs-new-tax-regime-calculator",
			"capital-gains-calculator"
		],
		"minutes": 4
	},
	"what-is-capital-gains-tax": {
		"title": "What is capital gains tax?",
		"definition": "Capital gains tax is charged on the profit you make when you sell an asset such as shares, property or gold.",
		"keywords": [
			"Short-term, listed shares",
			"Long-term, listed shares",
			"Property and physical gold",
			"Debt funds"
		],
		"calculators": [
			"capital-gains-calculator",
			"real-estate-capital-gains-calculator",
			"debt-fund-capital-gains-calculator"
		],
		"minutes": 4
	},
	"what-is-gst": {
		"title": "What is GST?",
		"definition": "The goods and services tax, or GST, is a tax included in the price of most things you buy. Shops collect it and pass it to the government.",
		"keywords": [
			"Nil",
			"5%",
			"18%",
			"40%"
		],
		"calculators": ["gst-calculator", "profit-margin-calculator"],
		"minutes": 4
	},
	"investment-tips": {
		"title": "25 investment tips that hold up over time",
		"definition": "Good investing is mostly a short list of habits: spend less than you earn, own a broad mix, keep costs low, and leave it alone for a long time. These 25 tips turn that into steps you can take.",
		"keywords": [
			"Protect first",
			"Plan",
			"Choose",
			"Behave"
		],
		"calculators": [
			"goal-planning-calculator",
			"sip-calculator",
			"expense-ratio-impact-calculator"
		],
		"minutes": 5
	},
	"insurance-tips": {
		"title": "20 insurance tips before you buy or renew",
		"definition": "Buy insurance for losses you could not survive financially, buy enough of it, tell the truth on the form, and keep it separate from investing. These 20 tips cover life, health, motor and home.",
		"keywords": [
			"Life",
			"Health",
			"Motor",
			"Home and accident"
		],
		"calculators": [
			"term-insurance-calculator",
			"health-insurance-calculator",
			"premium-payment-comparison-calculator"
		],
		"minutes": 5
	},
	"how-to-make-an-insurance-claim": {
		"title": "How do you make an insurance claim without trouble?",
		"definition": "A claim is your request to the insurer to pay what the policy promised. It goes smoothly when you inform them early, keep every paper and never guess on a form.",
		"keywords": [
			"Cashless claim",
			"Reimbursement claim",
			"Death claim",
			"Motor claim"
		],
		"calculators": ["health-insurance-calculator", "term-insurance-calculator"],
		"minutes": 4
	},
	"tax-saving-tips": {
		"title": "15 tax-saving tips for 2026–27",
		"definition": "Saving tax legally means choosing the right regime, using the deductions you really qualify for, and timing sales with care. These tips are for the tax year 2026–27.",
		"keywords": [
			"Regime choice",
			"Salary structure",
			"Investments",
			"Family and paperwork"
		],
		"calculators": [
			"old-vs-new-tax-regime-calculator",
			"income-tax-calculator-new-regime",
			"hra-exemption-calculator"
		],
		"minutes": 4
	},
	"lets-talk-money-summary": {
		"title": "Let’s Talk Money: summary and lessons",
		"definition": "Let’s Talk Money is a practical guide for Indian families. It builds a complete system: how to handle cash, emergencies, insurance and investments, and how to avoid products that serve the seller.",
		"keywords": [
			"Monika Halan, 2018",
			"Three bank accounts",
			"Safety first",
			"Never mix",
			"Beware of incentives"
		],
		"calculators": [
			"budget-calculator",
			"emergency-fund-calculator",
			"retirement-calculator"
		],
		"minutes": 4
	},
	"the-psychology-of-money-summary": {
		"title": "The Psychology of Money: summary and lessons",
		"definition": "The Psychology of Money says that doing well with money has less to do with intelligence than with behaviour. In about twenty short chapters, Housel shows how fear, envy, luck and patience shape results.",
		"keywords": [
			"Morgan Housel, 2020",
			"Tails drive everything",
			"Room for error",
			"Wealth is what you do not see",
			"Enough"
		],
		"calculators": [
			"compound-interest-calculator",
			"sip-calculator",
			"emergency-fund-calculator"
		],
		"minutes": 4
	},
	"rich-dad-poor-dad-summary": {
		"title": "Rich Dad Poor Dad: summary and lessons",
		"definition": "Rich Dad Poor Dad argues that wealth comes from owning things that pay you, and not from a high salary. Kiyosaki tells it through two father figures who gave him opposite advice about money.",
		"keywords": [
			"Robert T. Kiyosaki, 1997",
			"Assets and liabilities",
			"The rat race",
			"Mind your own business",
			"Work to learn"
		],
		"calculators": [
			"sip-calculator",
			"net-worth-calculator",
			"rent-vs-buy-calculator"
		],
		"minutes": 4
	},
	"the-richest-man-in-babylon-summary": {
		"title": "The Richest Man in Babylon: summary and lessons",
		"definition": "The Richest Man in Babylon teaches the basics of money through stories set in an ancient city. Its core rule is to keep at least a tenth of all you earn, and put it to work.",
		"keywords": [
			"George S. Clason, 1926",
			"Pay yourself first",
			"Control your spending",
			"Make gold multiply",
			"Guard against loss"
		],
		"calculators": [
			"sip-calculator",
			"savings-goal-calculator",
			"debt-payoff-calculator"
		],
		"minutes": 4
	},
	"your-money-or-your-life-summary": {
		"title": "Your Money or Your Life: summary and lessons",
		"definition": "Your Money or Your Life treats money as something you trade your life energy for. Its nine steps help you to see where the hours go, spend in line with your values, and reach a point where work is a choice.",
		"keywords": [
			"Vicki Robin and Joe Dominguez, 1992",
			"Life energy",
			"Real hourly wage",
			"The fulfilment curve",
			"Crossover point"
		],
		"calculators": [
			"budget-calculator",
			"fire-calculator",
			"savings-goal-calculator"
		],
		"minutes": 4
	},
	"the-little-book-of-common-sense-investing-summary": {
		"title": "The Little Book of Common Sense Investing: summary",
		"definition": "This book makes one argument: buy the whole share market through a low-cost index fund, and keep it for ever. Bogle, who founded Vanguard and opened the first index fund for ordinary people, shows with arithmetic why most people cannot do better.",
		"keywords": [
			"John C. Bogle, 2007",
			"Costs compound too",
			"Before costs, a zero-sum game",
			"Performance comes and goes",
			"Stay the course"
		],
		"calculators": [
			"lumpsum-calculator",
			"sip-calculator",
			"expense-ratio-impact-calculator"
		],
		"minutes": 4
	},
	"coffee-can-investing-summary": {
		"title": "Coffee Can Investing: summary and lessons",
		"definition": "Coffee Can Investing applies an old American idea to India: buy a small number of consistently good companies, put them away for ten years, and do not touch them.",
		"keywords": [
			"Saurabh Mukherjea, Rakshit Ranjan and Pranab Uniyal, 2018",
			"Consistency",
			"Two filters",
			"Patience",
			"Low cost"
		],
		"calculators": [
			"cagr-calculator",
			"lumpsum-calculator",
			"inflation-calculator"
		],
		"minutes": 4
	},
	"one-up-on-wall-street-summary": {
		"title": "One Up on Wall Street: summary and lessons",
		"definition": "One Up on Wall Street says that ordinary people can find great companies before the professionals do, because they see them at work and in shops. But Lynch insists that noticing a product is only the start. The homework comes next.",
		"keywords": [
			"Peter Lynch with John Rothchild, 1989",
			"Invest in what you know",
			"Six types of company",
			"Tenbagger",
			"The two-minute story"
		],
		"calculators": [
			"cagr-calculator",
			"brokerage-calculator",
			"capital-gains-calculator"
		],
		"minutes": 4
	},
	"the-intelligent-investor-summary": {
		"title": "The Intelligent Investor: summary and lessons",
		"definition": "The Intelligent Investor teaches value investing: work out what a business is worth, and buy only when the price is well below that. Warren Buffett, who studied under Graham, has called it by far the best book on investing.",
		"keywords": [
			"Benjamin Graham, 1949",
			"Mr Market",
			"Margin of safety",
			"Investor or speculator",
			"Know yourself"
		],
		"calculators": [
			"cagr-calculator",
			"stock-average-calculator",
			"dividend-yield-calculator"
		],
		"minutes": 4
	},
	"common-stocks-and-uncommon-profits-summary": {
		"title": "Common Stocks and Uncommon Profits: summary",
		"definition": "Fisher shows how to find companies that can grow for decades, by looking at their people, research and customers and not only at their accounts. If you choose well, he says, the time to sell is almost never.",
		"keywords": [
			"Philip A. Fisher, 1958",
			"Scuttlebutt",
			"Fifteen points",
			"Hold for the long term",
			"Few but well known"
		],
		"calculators": [
			"cagr-calculator",
			"lumpsum-calculator",
			"capital-gains-calculator"
		],
		"minutes": 4
	},
	"a-random-walk-down-wall-street-summary": {
		"title": "A Random Walk Down Wall Street: summary and lessons",
		"definition": "Malkiel, an economist at Princeton, argues that share prices move so unpredictably that very few people can beat the market for long. His advice is a mix of low-cost index funds that suits your age.",
		"keywords": [
			"Burton G. Malkiel, 1973",
			"Efficient markets",
			"Castles in the air",
			"Firm foundation",
			"Life-cycle investing"
		],
		"calculators": [
			"sip-calculator",
			"lumpsum-calculator",
			"mutual-fund-comparison-calculator"
		],
		"minutes": 4
	},
	"thinking-fast-and-slow-summary": {
		"title": "Thinking, Fast and Slow: summary for investors",
		"definition": "Thinking, Fast and Slow explains how we decide, and why we make the same mistakes again and again. Kahneman, a psychologist, received the Nobel Prize in economics in 2002 for the research behind it, much of it done with Amos Tversky.",
		"keywords": [
			"Daniel Kahneman, 2011",
			"Loss aversion",
			"Anchoring",
			"Availability",
			"Outside view"
		],
		"calculators": [
			"emergency-fund-calculator",
			"lumpsum-calculator",
			"sip-calculator"
		],
		"minutes": 4
	}
};
// src/data/blogPosts/posts.ts
function toPost(slug, note, topic) {
	return {
		isNote: true,
		slug,
		title: note.title,
		excerpt: note.definition,
		category: {
			slug: topic.slug,
			name: topic.name
		},
		tags: [topic.name, ...note.keywords],
		author: { name: "RupeeUncle" },
		publishedAt: "2026-12-23T00:00:00+05:30",
		readingTimeMinutes: note.minutes,
		featuredImage: { url: "/social.png" },
		content: "",
		tableOfContents: [],
		faqs: [],
		relatedPosts: [],
		relatedCalculators: note.calculators.map((calculator) => {
			const config = sampleCalculatorConfigs[calculator];
			if (!config) throw new Error(`${slug} points to a missing calculator: ${calculator}`);
			return {
				slug: calculator,
				name: config.name,
				shortDescription: config.shortDescription
			};
		})
	};
}
var posts = [...TOPICS.flatMap((topic) => topic.notes.map((slug) => toPost(slug, noteIndex[slug], topic))), ...guides];
var findPost = (slug) => posts.find((post) => post.slug === slug);
var files = /* #__PURE__ */ Object.assign({
	"./notes/a-random-walk-down-wall-street-summary.ts": () => import("./assets/a-random-walk-down-wall-street-summary-CzFlk8fv.js").then((m) => m["default"]),
	"./notes/assets-liabilities-and-net-worth.ts": () => import("./assets/assets-liabilities-and-net-worth-B2QOcySS.js").then((m) => m["default"]),
	"./notes/bond-yields-and-interest-rates.ts": () => import("./assets/bond-yields-and-interest-rates-BndKzCyl.js").then((m) => m["default"]),
	"./notes/bonus-splits-rights-and-buybacks.ts": () => import("./assets/bonus-splits-rights-and-buybacks-DmWNTmhs.js").then((m) => m["default"]),
	"./notes/bull-and-bear-markets.ts": () => import("./assets/bull-and-bear-markets-bbIUOiYz.js").then((m) => m["default"]),
	"./notes/coffee-can-investing-summary.ts": () => import("./assets/coffee-can-investing-summary-DfuLrVZo.js").then((m) => m["default"]),
	"./notes/common-stocks-and-uncommon-profits-summary.ts": () => import("./assets/common-stocks-and-uncommon-profits-summary-B5hoY001.js").then((m) => m["default"]),
	"./notes/debt-vs-equity-funding.ts": () => import("./assets/debt-vs-equity-funding-erCKOw1G.js").then((m) => m["default"]),
	"./notes/epf-ppf-and-nps.ts": () => import("./assets/epf-ppf-and-nps-C35CjeL9.js").then((m) => m["default"]),
	"./notes/fundamental-vs-technical-analysis.ts": () => import("./assets/fundamental-vs-technical-analysis-j71vVCtA.js").then((m) => m["default"]),
	"./notes/futures-and-options.ts": () => import("./assets/futures-and-options-DFF9zwqp.js").then((m) => m["default"]),
	"./notes/how-a-bank-works.ts": () => import("./assets/how-a-bank-works-CKRG0BPE.js").then((m) => m["default"]),
	"./notes/how-a-sip-works.ts": () => import("./assets/how-a-sip-works-QzmD3M8x.js").then((m) => m["default"]),
	"./notes/how-companies-are-valued.ts": () => import("./assets/how-companies-are-valued-D3bbovMo.js").then((m) => m["default"]),
	"./notes/how-credit-cards-work.ts": () => import("./assets/how-credit-cards-work-DvwQZFIc.js").then((m) => m["default"]),
	"./notes/how-crude-oil-prices-work.ts": () => import("./assets/how-crude-oil-prices-work-BpIMcXCm.js").then((m) => m["default"]),
	"./notes/how-health-insurance-works.ts": () => import("./assets/how-health-insurance-works-DAkheqfd.js").then((m) => m["default"]),
	"./notes/how-home-loans-work.ts": () => import("./assets/how-home-loans-work-UTkF3uAd.js").then((m) => m["default"]),
	"./notes/how-income-tax-works.ts": () => import("./assets/how-income-tax-works-QlguxR_G.js").then((m) => m["default"]),
	"./notes/how-motor-insurance-works.ts": () => import("./assets/how-motor-insurance-works-ljw85xEv.js").then((m) => m["default"]),
	"./notes/how-tds-works.ts": () => import("./assets/how-tds-works-DHJL1Jec.js").then((m) => m["default"]),
	"./notes/how-the-stock-market-works.ts": () => import("./assets/how-the-stock-market-works-GEr66LhR.js").then((m) => m["default"]),
	"./notes/how-to-buy-property-safely.ts": () => import("./assets/how-to-buy-property-safely-CbPKkxqO.js").then((m) => m["default"]),
	"./notes/how-to-buy-your-first-share.ts": () => import("./assets/how-to-buy-your-first-share-BAzfg5Or.js").then((m) => m["default"]),
	"./notes/how-to-choose-a-mutual-fund.ts": () => import("./assets/how-to-choose-a-mutual-fund-DdLWyfoy.js").then((m) => m["default"]),
	"./notes/how-to-file-your-income-tax-return.ts": () => import("./assets/how-to-file-your-income-tax-return-Bz3ID6gf.js").then((m) => m["default"]),
	"./notes/how-to-get-out-of-debt.ts": () => import("./assets/how-to-get-out-of-debt-DCu9d7ih.js").then((m) => m["default"]),
	"./notes/how-to-make-a-budget.ts": () => import("./assets/how-to-make-a-budget-3FEgVz-j.js").then((m) => m["default"]),
	"./notes/how-to-make-an-insurance-claim.ts": () => import("./assets/how-to-make-an-insurance-claim-RIExl91b.js").then((m) => m["default"]),
	"./notes/how-to-read-candlestick-charts.ts": () => import("./assets/how-to-read-candlestick-charts-B3d-Jo_C.js").then((m) => m["default"]),
	"./notes/how-to-read-financial-statements.ts": () => import("./assets/how-to-read-financial-statements-CIvMm5NH.js").then((m) => m["default"]),
	"./notes/how-to-spot-financial-fraud.ts": () => import("./assets/how-to-spot-financial-fraud-CbGPQIgB.js").then((m) => m["default"]),
	"./notes/how-to-start-investing.ts": () => import("./assets/how-to-start-investing-Bd7-bNIB.js").then((m) => m["default"]),
	"./notes/how-to-value-a-share.ts": () => import("./assets/how-to-value-a-share-BKPM6Zbr.js").then((m) => m["default"]),
	"./notes/how-upi-and-bank-transfers-work.ts": () => import("./assets/how-upi-and-bank-transfers-work-Cq38ORPb.js").then((m) => m["default"]),
	"./notes/index-funds-and-etfs.ts": () => import("./assets/index-funds-and-etfs-CfusBOik.js").then((m) => m["default"]),
	"./notes/insurance-tips.ts": () => import("./assets/insurance-tips-DLUIscZJ.js").then((m) => m["default"]),
	"./notes/investment-tips.ts": () => import("./assets/investment-tips-8CHSL8ub.js").then((m) => m["default"]),
	"./notes/lets-talk-money-summary.ts": () => import("./assets/lets-talk-money-summary-NRclvN2D.js").then((m) => m["default"]),
	"./notes/margin-leverage-and-short-selling.ts": () => import("./assets/margin-leverage-and-short-selling-vS-WtzM-.js").then((m) => m["default"]),
	"./notes/mergers-and-acquisitions.ts": () => import("./assets/mergers-and-acquisitions-GjTWygWc.js").then((m) => m["default"]),
	"./notes/one-up-on-wall-street-summary.ts": () => import("./assets/one-up-on-wall-street-summary-5eEXB5SX.js").then((m) => m["default"]),
	"./notes/options-explained.ts": () => import("./assets/options-explained-Bb4xtZCb.js").then((m) => m["default"]),
	"./notes/pms-aif-and-hedge-funds.ts": () => import("./assets/pms-aif-and-hedge-funds-DxCbrc9d.js").then((m) => m["default"]),
	"./notes/post-office-savings-schemes.ts": () => import("./assets/post-office-savings-schemes-DO23NxZF.js").then((m) => m["default"]),
	"./notes/rich-dad-poor-dad-summary.ts": () => import("./assets/rich-dad-poor-dad-summary-Cki6Bu8F.js").then((m) => m["default"]),
	"./notes/risk-and-diversification.ts": () => import("./assets/risk-and-diversification-DzIrQ-IN.js").then((m) => m["default"]),
	"./notes/risk-management-in-trading.ts": () => import("./assets/risk-management-in-trading-DLm62tJO.js").then((m) => m["default"]),
	"./notes/sending-money-abroad.ts": () => import("./assets/sending-money-abroad-IvlSUTzy.js").then((m) => m["default"]),
	"./notes/tax-saving-tips.ts": () => import("./assets/tax-saving-tips-CXrlTt1v.js").then((m) => m["default"]),
	"./notes/the-intelligent-investor-summary.ts": () => import("./assets/the-intelligent-investor-summary-C9d9rnlq.js").then((m) => m["default"]),
	"./notes/the-little-book-of-common-sense-investing-summary.ts": () => import("./assets/the-little-book-of-common-sense-investing-summary-BZxqCB13.js").then((m) => m["default"]),
	"./notes/the-psychology-of-money-summary.ts": () => import("./assets/the-psychology-of-money-summary-CIPnpV7_.js").then((m) => m["default"]),
	"./notes/the-richest-man-in-babylon-summary.ts": () => import("./assets/the-richest-man-in-babylon-summary-K31w_J9-.js").then((m) => m["default"]),
	"./notes/thinking-fast-and-slow-summary.ts": () => import("./assets/thinking-fast-and-slow-summary-BWFwjrS2.js").then((m) => m["default"]),
	"./notes/time-value-of-money.ts": () => import("./assets/time-value-of-money-BBPEDUa2.js").then((m) => m["default"]),
	"./notes/types-of-bank-accounts.ts": () => import("./assets/types-of-bank-accounts-X1pzkbkr.js").then((m) => m["default"]),
	"./notes/types-of-life-insurance.ts": () => import("./assets/types-of-life-insurance-DbxChTf8.js").then((m) => m["default"]),
	"./notes/types-of-orders.ts": () => import("./assets/types-of-orders-C-armdLf.js").then((m) => m["default"]),
	"./notes/venture-capital-and-private-equity.ts": () => import("./assets/venture-capital-and-private-equity-Ct3n4ZkT.js").then((m) => m["default"]),
	"./notes/ways-to-invest-in-gold.ts": () => import("./assets/ways-to-invest-in-gold-DPJRwId-.js").then((m) => m["default"]),
	"./notes/what-are-commodities.ts": () => import("./assets/what-are-commodities-BYS-BOtT.js").then((m) => m["default"]),
	"./notes/what-are-stocks.ts": () => import("./assets/what-are-stocks-D_tG1XDF.js").then((m) => m["default"]),
	"./notes/what-happens-when-a-bank-fails.ts": () => import("./assets/what-happens-when-a-bank-fails-BywspMl5.js").then((m) => m["default"]),
	"./notes/what-is-a-bond.ts": () => import("./assets/what-is-a-bond-Dqx27Bv1.js").then((m) => m["default"]),
	"./notes/what-is-a-credit-score.ts": () => import("./assets/what-is-a-credit-score-DKaP17TZ.js").then((m) => m["default"]),
	"./notes/what-is-a-dividend.ts": () => import("./assets/what-is-a-dividend-C27D9cmM.js").then((m) => m["default"]),
	"./notes/what-is-a-fixed-deposit.ts": () => import("./assets/what-is-a-fixed-deposit-CWLA3IBL.js").then((m) => m["default"]),
	"./notes/what-is-a-loan.ts": () => import("./assets/what-is-a-loan-DkCXqiJe.js").then((m) => m["default"]),
	"./notes/what-is-a-mutual-fund.ts": () => import("./assets/what-is-a-mutual-fund-B4v-Fkma.js").then((m) => m["default"]),
	"./notes/what-is-a-recession.ts": () => import("./assets/what-is-a-recession-BRNLUtbX.js").then((m) => m["default"]),
	"./notes/what-is-a-reit.ts": () => import("./assets/what-is-a-reit-BM5fsJB8.js").then((m) => m["default"]),
	"./notes/what-is-an-ipo.ts": () => import("./assets/what-is-an-ipo-fwmjb9CI.js").then((m) => m["default"]),
	"./notes/what-is-an-nbfc.ts": () => import("./assets/what-is-an-nbfc-D_juaOm5.js").then((m) => m["default"]),
	"./notes/what-is-capital-gains-tax.ts": () => import("./assets/what-is-capital-gains-tax-B1DVy1eq.js").then((m) => m["default"]),
	"./notes/what-is-compound-interest.ts": () => import("./assets/what-is-compound-interest-BYEleLhr.js").then((m) => m["default"]),
	"./notes/what-is-cryptocurrency.ts": () => import("./assets/what-is-cryptocurrency-CDQaIHCE.js").then((m) => m["default"]),
	"./notes/what-is-equity.ts": () => import("./assets/what-is-equity-BL-ttXxH.js").then((m) => m["default"]),
	"./notes/what-is-forex.ts": () => import("./assets/what-is-forex-CK21XjJa.js").then((m) => m["default"]),
	"./notes/what-is-gdp.ts": () => import("./assets/what-is-gdp-BuTJGdVg.js").then((m) => m["default"]),
	"./notes/what-is-gst.ts": () => import("./assets/what-is-gst-BNS-DfEu.js").then((m) => m["default"]),
	"./notes/what-is-inflation.ts": () => import("./assets/what-is-inflation-BkzoSFBD.js").then((m) => m["default"]),
	"./notes/what-is-insurance.ts": () => import("./assets/what-is-insurance-D0RGqXgb.js").then((m) => m["default"]),
	"./notes/what-is-investment-banking.ts": () => import("./assets/what-is-investment-banking-CjpHTFYj.js").then((m) => m["default"]),
	"./notes/what-is-market-capitalisation.ts": () => import("./assets/what-is-market-capitalisation-C98t5mMj.js").then((m) => m["default"]),
	"./notes/what-is-money.ts": () => import("./assets/what-is-money-BSY6nHg8.js").then((m) => m["default"]),
	"./notes/what-is-real-estate.ts": () => import("./assets/what-is-real-estate-CzNQ7fEc.js").then((m) => m["default"]),
	"./notes/what-is-the-union-budget.ts": () => import("./assets/what-is-the-union-budget-mo_dVE2s.js").then((m) => m["default"]),
	"./notes/what-is-trading.ts": () => import("./assets/what-is-trading-681K0PNc.js").then((m) => m["default"]),
	"./notes/what-the-rbi-and-repo-rate-do.ts": () => import("./assets/what-the-rbi-and-repo-rate-do-Bjl7XPPP.js").then((m) => m["default"]),
	"./notes/why-the-rupee-rises-and-falls.ts": () => import("./assets/why-the-rupee-rises-and-falls-DzPtELtn.js").then((m) => m["default"]),
	"./notes/your-money-or-your-life-summary.ts": () => import("./assets/your-money-or-your-life-summary-CXIuidrK.js").then((m) => m["default"])
});
var loading = /* @__PURE__ */ new Map();
/** Loads the full text of a guide. Returns the same promise each time, as React's use() needs. */
function loadNote(slug) {
	let note = loading.get(slug);
	if (!note) {
		note = files[`./notes/${slug}.ts`]();
		loading.set(slug, note);
		note.catch(() => loading.delete(slug));
	}
	return note;
}
/** Up to three others: the rest of the same topic first, then the topics that follow it. */
function relatedTo(post) {
	const at = posts.indexOf(post);
	const others = [...posts.slice(at + 1), ...posts.slice(0, at)];
	const same = others.filter((other) => other.category.slug === post.category.slug);
	return [...same, ...others.filter((other) => !same.includes(other))].slice(0, 3);
}
// src/components/brand/Engraving.tsx
/** The woven line work printed on banknotes. Every category has its own rosette. */
var FIGURES = {
	investment: [12, 8],
	loans: [8, 6],
	banking: [16, 10],
	tax: [10, 5],
	"personal-finance": [9, 7],
	insurance: [14, 6],
	business: [7, 9]
};
/** One wave wrapped round a circle. Copies at evenly spaced phases weave into a lattice. */
function wave(radius, height, lobes, phase) {
	let d = "";
	for (let i = 0; i <= 540; i++) {
		const a = i / 540 * Math.PI * 2;
		const r = radius + height * Math.sin(a * lobes + phase) + height * .35 * Math.sin(a * lobes * 2 - phase);
		d += (i ? "L" : "M") + (200 + r * Math.cos(a)).toFixed(1) + " " + (200 + r * Math.sin(a)).toFixed(1);
	}
	return d;
}
function engraving(figure) {
	const [outer, inner] = FIGURES[figure] ?? FIGURES.investment;
	const phases = (n) => Array.from({ length: n }, (_, i) => i / n * Math.PI * 2);
	return [...phases(12).map((phase) => wave(150, 34, outer, phase)), ...phases(9).map((phase) => wave(68, 26, inner, phase))];
}
function Engraving({ figure, className = "" }) {
	const [paths, setPaths] = useState([]);
	useEffect(() => setPaths(engraving(figure)), [figure]);
	return /* @__PURE__ */ jsx("svg", {
		viewBox: "0 0 400 400",
		"aria-hidden": "true",
		className: "engraving pointer-events-none " + className,
		children: paths.map((d, i) => /* @__PURE__ */ jsx("path", {
			d,
			pathLength: 1,
			strokeWidth: .8,
			style: { animationDelay: i * 40 + "ms" }
		}, i))
	}, figure);
}
// src/engine/formulas/emi.ts
/**
* EMI (Equated Monthly Installment) calculator with full amortization schedule.
*
* Standard EMI formula:
*   EMI = P × r × (1 + r)^n / [(1 + r)^n − 1]
* where:
*   P = loan principal
*   r = monthly interest rate (annual rate / 12 / 100)
*   n = loan tenure in months
*/
var emiFormula = (inputs) => {
	const loanAmount = inputs.loanAmount ?? 0;
	const annualInterestRate = inputs.annualInterestRate ?? 0;
	const loanTenureYears = inputs.loanTenureYears ?? 0;
	const monthlyRate = annualInterestRate / 12 / 100;
	const totalMonths = Math.round(loanTenureYears * 12);
	let emi = 0;
	if (monthlyRate === 0) emi = totalMonths > 0 ? loanAmount / totalMonths : 0;
	else {
		const factor = Math.pow(1 + monthlyRate, totalMonths);
		emi = loanAmount * monthlyRate * factor / (factor - 1);
	}
	const yearlyData = [];
	let outstandingPrincipal = loanAmount;
	let cumulativeInterest = 0;
	let cumulativePrincipalPaid = 0;
	for (let month = 1; month <= totalMonths; month++) {
		const interestForMonth = outstandingPrincipal * monthlyRate;
		const principalForMonth = emi - interestForMonth;
		outstandingPrincipal = Math.max(0, outstandingPrincipal - principalForMonth);
		cumulativeInterest += interestForMonth;
		cumulativePrincipalPaid += principalForMonth;
		if (month % 12 === 0 || month === totalMonths) {
			const year = Math.ceil(month / 12);
			yearlyData.push({
				year,
				invested: Math.round(cumulativePrincipalPaid),
				returns: Math.round(cumulativeInterest),
				balance: Math.round(outstandingPrincipal),
				principalPaid: Math.round(cumulativePrincipalPaid),
				interestPaid: Math.round(cumulativeInterest),
				outstandingBalance: Math.round(outstandingPrincipal)
			});
		}
	}
	const totalPayment = Math.round(emi * totalMonths);
	const totalInterest = totalPayment - Math.round(loanAmount);
	const pieData = [{
		name: "Principal Amount",
		value: Math.round(loanAmount)
	}, {
		name: "Total Interest",
		value: totalInterest
	}];
	const insights = [`Your monthly EMI is ₹${Math.round(emi).toLocaleString("en-IN")} for a tenure of ${loanTenureYears} years.`, `Over the full tenure, you will pay ₹${totalInterest.toLocaleString("en-IN")} in interest on a principal of ₹${loanAmount.toLocaleString("en-IN")}.`];
	return {
		outputs: {
			emi: Math.round(emi),
			totalInterest,
			totalPayment
		},
		yearlyData,
		pieData,
		insights
	};
};
// src/engine/formulas/fd.ts
/**
* Fixed Deposit (FD) maturity calculator.
*
* Standard compound interest formula for FDs (quarterly compounding, the convention
* most Indian banks use):
*   A = P × (1 + r/n)^(n×t)
* where:
*   P = principal deposit
*   r = annual interest rate (decimal)
*   n = compounding frequency per year (4 for quarterly)
*   t = tenure in years
*/
var fdFormula = (inputs) => {
	const principal = inputs.principal ?? 0;
	const annualInterestRate = inputs.annualInterestRate ?? 0;
	const tenureYears = inputs.tenureYears ?? 0;
	const compoundingFrequency = inputs.compoundingFrequency ?? 4;
	const r = annualInterestRate / 100;
	const n = compoundingFrequency;
	const yearlyData = [];
	const wholeYears = Math.ceil(tenureYears);
	for (let year = 1; year <= wholeYears; year++) {
		const t = Math.min(year, tenureYears);
		const balance = principal * Math.pow(1 + r / n, n * t);
		yearlyData.push({
			year,
			invested: Math.round(principal),
			returns: Math.round(balance - principal),
			balance: Math.round(balance)
		});
	}
	const maturityAmount = Math.round(principal * Math.pow(1 + r / n, n * tenureYears));
	const totalInterest = maturityAmount - Math.round(principal);
	const pieData = [{
		name: "Principal Amount",
		value: Math.round(principal)
	}, {
		name: "Interest Earned",
		value: totalInterest
	}];
	const insights = [`A deposit of ₹${principal.toLocaleString("en-IN")} at ${annualInterestRate}% per annum (compounded quarterly) grows to ₹${maturityAmount.toLocaleString("en-IN")} in ${tenureYears} years.`, `Total interest earned: ₹${totalInterest.toLocaleString("en-IN")}.`];
	return {
		outputs: {
			maturityAmount,
			totalInterest,
			principalAmount: Math.round(principal)
		},
		yearlyData,
		pieData,
		insights
	};
};
// src/engine/formulas/newRegimeTax.ts
/**
* New tax regime, resident individuals. Same slabs for FY 2025-26 and FY 2026-27.
* Income up to ₹12 lakh after the standard deduction is tax-free (Section 87A rebate).
* Just above it, marginal relief limits the tax to the income over ₹12 lakh.
* Surcharge, which starts above ₹50 lakh, is not included.
*/
var NEW_REGIME_SLABS = [
	{
		upTo: 4e5,
		rate: 0
	},
	{
		upTo: 8e5,
		rate: .05
	},
	{
		upTo: 12e5,
		rate: .1
	},
	{
		upTo: 16e5,
		rate: .15
	},
	{
		upTo: 2e6,
		rate: .2
	},
	{
		upTo: 24e5,
		rate: .25
	},
	{
		upTo: 1e400,
		rate: .3
	}
];
var NEW_REGIME_STANDARD_DEDUCTION = 75e3;
var CESS_RATE = .04;
var REBATE_THRESHOLD = 12e5;
function slabTax(income, slabs) {
	let tax = 0;
	let lower = 0;
	for (const slab of slabs) {
		if (income <= lower) break;
		tax += (Math.min(income, slab.upTo) - lower) * slab.rate;
		lower = slab.upTo;
	}
	return tax;
}
function newRegimeTax(taxableIncome) {
	const beforeRelief = slabTax(taxableIncome, NEW_REGIME_SLABS);
	const beforeCess = Math.min(beforeRelief, Math.max(0, taxableIncome - REBATE_THRESHOLD));
	return {
		relief: beforeRelief - beforeCess,
		total: beforeCess * 1.04
	};
}
// src/engine/formulas/incomeTaxNew.ts
/**
* Income Tax Calculator — New Tax Regime (Section 115BAC), FY 2025-26 (AY 2026-27).
* Slabs confirmed unchanged for FY 2026-27 per Union Budget 2026.
*
* Slabs (annual taxable income, after standard deduction):
*   ₹0 – ₹4,00,000        : Nil
*   ₹4,00,000 – ₹8,00,000  : 5%
*   ₹8,00,000 – ₹12,00,000 : 10%
*   ₹12,00,000 – ₹16,00,000: 15%
*   ₹16,00,000 – ₹20,00,000: 20%
*   ₹20,00,000 – ₹24,00,000: 25%
*   above ₹24,00,000       : 30%
*
* Standard deduction for salaried individuals: ₹75,000
* Section 87A rebate: full tax rebate (up to ₹60,000) if taxable income ≤ ₹12,00,000,
*   making effective tax-free threshold ₹12,75,000 gross salary for salaried taxpayers.
* Health & education cess: 4% on tax after rebate.
*
* Surcharge (only above ₹50 lakh) is not modelled; the calculator page says so.
*/
var incomeTaxNewRegimeFormula = (inputs) => {
	const grossAnnualIncome = inputs.grossAnnualIncome ?? 0;
	const employerNpsContribution = inputs.employerNpsContribution ?? 0;
	const taxableIncome = Math.max(0, grossAnnualIncome - NEW_REGIME_STANDARD_DEDUCTION - employerNpsContribution);
	const { relief: rebateApplied, total } = newRegimeTax(taxableIncome);
	const totalTaxPayable = Math.round(total);
	const inHandIncome = Math.round(grossAnnualIncome - totalTaxPayable);
	const yearlyData = [];
	let lowerBound = 0;
	let cumulativeTax = 0;
	for (const slab of NEW_REGIME_SLABS) {
		if (taxableIncome <= lowerBound) break;
		const taxableInThisSlab = Math.min(taxableIncome, slab.upTo) - lowerBound;
		const taxInThisSlab = taxableInThisSlab * slab.rate;
		cumulativeTax += taxInThisSlab;
		yearlyData.push({
			year: yearlyData.length + 1,
			invested: Math.round(lowerBound),
			returns: Math.round(taxInThisSlab),
			balance: Math.round(cumulativeTax),
			slabRate: slab.rate * 100,
			slabUpTo: slab.upTo === 1e400 ? lowerBound + taxableInThisSlab : slab.upTo
		});
		lowerBound = slab.upTo;
	}
	const pieData = [{
		name: "In-Hand Income",
		value: inHandIncome
	}, {
		name: "Total Tax Payable",
		value: totalTaxPayable
	}];
	const insights = [];
	if (rebateApplied > 0 && totalTaxPayable > 0) insights.push(`Your taxable income is just over ₹12,00,000, so marginal relief takes ₹${Math.round(rebateApplied).toLocaleString("en-IN")} off the slab tax.`);
	else if (rebateApplied > 0) insights.push(`Your taxable income of ₹${taxableIncome.toLocaleString("en-IN")} qualifies for a full Section 87A rebate, making your tax liability nil.`);
	insights.push(`On a gross annual income of ₹${grossAnnualIncome.toLocaleString("en-IN")}, your taxable income after standard deduction is ₹${taxableIncome.toLocaleString("en-IN")}, resulting in a total tax payable of ₹${totalTaxPayable.toLocaleString("en-IN")} (including 4% cess).`);
	return {
		outputs: {
			taxableIncome: Math.round(taxableIncome),
			totalTaxPayable,
			inHandIncome,
			rebateApplied: Math.round(rebateApplied)
		},
		yearlyData,
		pieData,
		insights
	};
};
// src/engine/formulas/ppf.ts
/**
* PPF (Public Provident Fund) maturity calculator.
*
* This is an APPROXIMATION using the annuity-due formula (deposit made at the start of
* each year, full year's interest applied):
*   F = P × [((1 + i)^n − 1) / i] × (1 + i)
* where P = annual contribution, i = annual interest rate (decimal), n = number of years.
*
* IMPORTANT — this does not exactly match real PPF accounts: actual PPF interest is
* calculated MONTHLY on the lowest balance between the 5th and last day of each month,
* then credited annually. That means the real maturity value depends on exactly which
* day of the month/year each deposit is made (e.g. depositing on the 4th vs the 6th of
* April changes that year's interest). For a ₹1,50,000/year deposit at 7.1% over 15 years,
* this formula gives a result within ~0.5% of widely-cited reference figures (~₹40.47L) —
* close enough for planning purposes, but the calculator UI should disclose that it's an
* estimate, not bank-grade precision. A more exact version would need a monthly-balance
* simulation driven by an assumed deposit date.
*
* Current rate: 7.1% p.a. (Q1 FY 2026-27, per Ministry of Finance quarterly announcement).
* PPF rates are revised quarterly — verify the current rate before relying on this for
* real decisions.
*/
var ppfFormula = (inputs) => {
	const annualContribution = inputs.annualContribution ?? 0;
	const interestRate = inputs.interestRate ?? 7.1;
	const tenureYears = inputs.tenureYears ?? 15;
	const i = interestRate / 100;
	const yearlyData = [];
	let balance = 0;
	let totalInvested = 0;
	for (let year = 1; year <= tenureYears; year++) {
		balance = (balance + annualContribution) * (1 + i);
		totalInvested += annualContribution;
		yearlyData.push({
			year,
			invested: Math.round(totalInvested),
			returns: Math.round(balance - totalInvested),
			balance: Math.round(balance)
		});
	}
	const maturityAmount = Math.round(balance);
	const totalInvestedAmount = Math.round(totalInvested);
	const totalInterestEarned = maturityAmount - totalInvestedAmount;
	const pieData = [{
		name: "Total Invested",
		value: totalInvestedAmount
	}, {
		name: "Interest Earned",
		value: totalInterestEarned
	}];
	const insights = [
		`An annual PPF contribution of ₹${annualContribution.toLocaleString("en-IN")} at ${interestRate}% for ${tenureYears} years grows to approximately ₹${maturityAmount.toLocaleString("en-IN")}.`,
		"PPF interest and maturity amount are fully tax-exempt under the EEE (Exempt-Exempt-Exempt) status.",
		"This is an estimate. Real PPF interest is calculated monthly on your lowest balance between the 5th and last day of each month, so your actual maturity value depends on the exact dates you deposit."
	];
	if (tenureYears < 15) insights.push("Note: PPF has a mandatory 15-year lock-in period. This projection covers a shorter period than the standard minimum tenure.");
	return {
		outputs: {
			maturityAmount,
			totalInvestedAmount,
			totalInterestEarned
		},
		yearlyData,
		pieData,
		insights
	};
};
// src/engine/formulas/rd.ts
/**
* Recurring Deposit (RD) maturity calculator.
*
* Each monthly installment earns interest for a different remaining duration (the first
* installment earns interest for the full tenure, the last installment earns very little).
* Most Indian banks compound RD interest quarterly. This simulates installment-by-installment:
* each deposit grows at the quarterly-compounded rate for its own remaining months in the scheme.
*
* Verified against three independent published reference calculations (Groww, Angel One, HDFC
* Bank): results match to the rupee for whole-year tenures and within normal bank rounding
* tolerance otherwise.
*/
var rdFormula = (inputs) => {
	const monthlyInstallment = inputs.monthlyInstallment ?? 0;
	const annualInterestRate = inputs.annualInterestRate ?? 0;
	const tenureMonths = Math.round(inputs.tenureMonths ?? 12);
	const quarterlyRate = annualInterestRate / 4 / 100;
	const effectiveAnnualRate = Math.pow(1 + quarterlyRate, 4) - 1;
	const effectiveMonthlyRate = Math.pow(1 + effectiveAnnualRate, 1 / 12) - 1;
	const yearlyData = [];
	let totalInvested = 0;
	let maturityValue = 0;
	for (let installmentMonth = 1; installmentMonth <= tenureMonths; installmentMonth++) {
		const monthsOfGrowth = tenureMonths - installmentMonth + 1;
		maturityValue += monthlyInstallment * Math.pow(1 + effectiveMonthlyRate, monthsOfGrowth);
	}
	totalInvested = monthlyInstallment * tenureMonths;
	for (let month = 12; month <= tenureMonths; month += 12) {
		let partialValue = 0;
		for (let installmentMonth = 1; installmentMonth <= month; installmentMonth++) {
			const monthsOfGrowth = month - installmentMonth + 1;
			partialValue += monthlyInstallment * Math.pow(1 + effectiveMonthlyRate, monthsOfGrowth);
		}
		const investedSoFar = monthlyInstallment * month;
		yearlyData.push({
			year: Math.round(month / 12),
			invested: Math.round(investedSoFar),
			returns: Math.round(partialValue - investedSoFar),
			balance: Math.round(partialValue)
		});
	}
	if (tenureMonths % 12 !== 0) yearlyData.push({
		year: Math.ceil(tenureMonths / 12),
		invested: Math.round(totalInvested),
		returns: Math.round(maturityValue - totalInvested),
		balance: Math.round(maturityValue)
	});
	const roundedMaturity = Math.round(maturityValue);
	const roundedInvested = Math.round(totalInvested);
	const interestEarned = roundedMaturity - roundedInvested;
	const pieData = [{
		name: "Total Deposited",
		value: roundedInvested
	}, {
		name: "Interest Earned",
		value: interestEarned
	}];
	const tenureYearsDisplay = (tenureMonths / 12).toFixed(1);
	const insights = [`Depositing ₹${monthlyInstallment.toLocaleString("en-IN")} every month for ${tenureMonths} months (${tenureYearsDisplay} years) at ${annualInterestRate}% grows to ₹${roundedMaturity.toLocaleString("en-IN")}.`, "RD interest is compounded quarterly by Indian banks; each installment earns interest only for its own remaining months in the scheme."];
	return {
		outputs: {
			maturityAmount: roundedMaturity,
			totalDeposited: roundedInvested,
			interestEarned
		},
		yearlyData,
		pieData,
		insights
	};
};
// src/engine/formulas/hra.ts
/**
* HRA (House Rent Allowance) Exemption Calculator — Section 10(13A), Rule 2A.
* Only available under the Old Tax Regime.
*
* Exempt HRA = minimum of:
*   1. Actual HRA received from employer
*   2. 50% of salary (metro city) or 40% of salary (non-metro city)
*   3. Rent paid − 10% of salary
* where "salary" = Basic Salary + Dearness Allowance (DA forming part of retirement benefits).
*
* Metro city rule for FY 2025-26 (AY 2026-27): only Delhi, Mumbai, Kolkata, Chennai count as
* metro (50%). The expansion to include Bengaluru, Pune, Hyderabad, Ahmedabad applies from
* FY 2026-27 onward, per the Income Tax Act 2025 — NOT yet applicable for FY 2025-26 filings.
*
* This is a single-period (annual) calculation, not a multi-year projection, so the
* "yearlyData" output here represents the three comparison amounts rather than years.
*/
var hraFormula = (inputs) => {
	const basicSalaryAnnual = inputs.basicSalaryAnnual ?? 0;
	const dearnessAllowanceAnnual = inputs.dearnessAllowanceAnnual ?? 0;
	const hraReceivedAnnual = inputs.hraReceivedAnnual ?? 0;
	const rentPaidAnnual = inputs.rentPaidAnnual ?? 0;
	const isMetroCity = (inputs.isMetroCity ?? 1) === 1;
	const salary = basicSalaryAnnual + dearnessAllowanceAnnual;
	const salaryPercentage = isMetroCity ? .5 : .4;
	const condition1_actualHra = hraReceivedAnnual;
	const condition2_salaryPercent = salary * salaryPercentage;
	const condition3_rentMinusTenPercent = Math.max(0, rentPaidAnnual - salary * .1);
	const exemptHra = Math.round(Math.min(condition1_actualHra, condition2_salaryPercent, condition3_rentMinusTenPercent));
	const taxableHra = Math.max(0, Math.round(hraReceivedAnnual - exemptHra));
	const conditions = [
		{
			label: "Actual HRA Received",
			value: condition1_actualHra
		},
		{
			label: `${isMetroCity ? "50%" : "40%"} of Salary (${isMetroCity ? "Metro" : "Non-Metro"})`,
			value: condition2_salaryPercent
		},
		{
			label: "Rent Paid − 10% of Salary",
			value: condition3_rentMinusTenPercent
		}
	];
	const binding = conditions.reduce((min, c) => c.value < min.value ? c : min);
	const yearlyData = conditions.map((c, i) => ({
		year: i + 1,
		invested: Math.round(c.value),
		returns: 0,
		balance: Math.round(c.value)
	}));
	const pieData = [{
		name: "Exempt HRA",
		value: exemptHra
	}, {
		name: "Taxable HRA",
		value: taxableHra
	}];
	const insights = [
		`Your HRA exemption is ₹${exemptHra.toLocaleString("en-IN")} per year, determined by the lowest of the three conditions: "${binding.label}".`,
		`The remaining ₹${taxableHra.toLocaleString("en-IN")} of your HRA is taxable and added to your income under the old tax regime.`,
		"HRA exemption is only available under the Old Tax Regime — it cannot be claimed under the New Tax Regime."
	];
	return {
		outputs: {
			exemptHra,
			taxableHra,
			actualHraReceived: Math.round(hraReceivedAnnual)
		},
		yearlyData,
		pieData,
		insights
	};
};
// src/engine/formulas/lumpsum.ts
/**
* Lumpsum Investment Calculator.
*
* A single one-time investment grows via compound interest:
*   FV = P × (1 + r)^n
* where P = principal (one-time investment), r = annual rate of return (decimal),
* n = number of years.
*
* This is the simplest possible compounding formula — used as the baseline reference
* for comparing against SIP (regular contributions) in investment planning content.
*/
var lumpsumFormula = (inputs) => {
	const investmentAmount = inputs.investmentAmount ?? 0;
	const annualReturnRate = inputs.annualReturnRate ?? 0;
	const investmentPeriodYears = inputs.investmentPeriodYears ?? 0;
	const r = annualReturnRate / 100;
	const yearlyData = [];
	const wholeYears = Math.ceil(investmentPeriodYears);
	for (let year = 1; year <= wholeYears; year++) {
		const t = Math.min(year, investmentPeriodYears);
		const balance = investmentAmount * Math.pow(1 + r, t);
		yearlyData.push({
			year,
			invested: Math.round(investmentAmount),
			returns: Math.round(balance - investmentAmount),
			balance: Math.round(balance)
		});
	}
	const maturityAmount = Math.round(investmentAmount * Math.pow(1 + r, investmentPeriodYears));
	const estimatedReturns = maturityAmount - Math.round(investmentAmount);
	const pieData = [{
		name: "Investment Amount",
		value: Math.round(investmentAmount)
	}, {
		name: "Estimated Returns",
		value: estimatedReturns
	}];
	const insights = [`A one-time investment of ₹${investmentAmount.toLocaleString("en-IN")} at ${annualReturnRate}% annual return grows to ₹${maturityAmount.toLocaleString("en-IN")} in ${investmentPeriodYears} years.`, `That's ${(maturityAmount / Math.max(investmentAmount, 1)).toFixed(2)}x your original investment.`];
	return {
		outputs: {
			investmentAmount: Math.round(investmentAmount),
			estimatedReturns,
			maturityAmount
		},
		yearlyData,
		pieData,
		insights
	};
};
// src/engine/formulas/cagr.ts
/**
* CAGR (Compound Annual Growth Rate) Calculator.
*
* Unlike most calculators here, this solves for the RATE given a known start/end value,
* rather than solving for a future value given a rate:
*   CAGR = (Final Value / Initial Value)^(1 / Years) − 1
*
* Used to compare investments with different time horizons and to find the "smoothed"
* annual growth rate even when actual year-to-year returns were volatile.
*/
var cagrFormula = (inputs) => {
	const initialValue = inputs.initialValue ?? 0;
	const finalValue = inputs.finalValue ?? 0;
	const years = inputs.years ?? 1;
	let cagrPercent = 0;
	if (initialValue > 0 && years > 0) cagrPercent = (Math.pow(finalValue / initialValue, 1 / years) - 1) * 100;
	const absoluteReturnPercent = initialValue > 0 ? (finalValue - initialValue) / initialValue * 100 : 0;
	const yearlyData = [];
	const wholeYears = Math.ceil(years);
	const rateDecimal = cagrPercent / 100;
	for (let year = 1; year <= wholeYears; year++) {
		const t = Math.min(year, years);
		const impliedValue = initialValue * Math.pow(1 + rateDecimal, t);
		yearlyData.push({
			year,
			invested: Math.round(initialValue),
			returns: Math.round(impliedValue - initialValue),
			balance: Math.round(impliedValue)
		});
	}
	const pieData = [{
		name: "Initial Value",
		value: Math.round(initialValue)
	}, {
		name: "Growth",
		value: Math.round(finalValue - initialValue)
	}];
	const insights = [`Your investment grew from ₹${initialValue.toLocaleString("en-IN")} to ₹${finalValue.toLocaleString("en-IN")} over ${years} years — a compound annual growth rate of ${cagrPercent.toFixed(2)}%.`, `The total absolute return over the period was ${absoluteReturnPercent.toFixed(2)}%, but CAGR smooths this into a single comparable annual figure.`];
	return {
		outputs: {
			cagrPercent: Math.round(cagrPercent * 100) / 100,
			absoluteReturnPercent: Math.round(absoluteReturnPercent * 100) / 100,
			totalGrowth: Math.round(finalValue - initialValue)
		},
		yearlyData,
		pieData,
		insights
	};
};
// src/engine/formulas/xirr.ts
function npv(rate, cashFlows) {
	return cashFlows.reduce((sum, cf) => sum + cf.amount / Math.pow(1 + rate, cf.daysFromStart / 365), 0);
}
function npvDerivative(rate, cashFlows) {
	return cashFlows.reduce((sum, cf) => {
		const t = cf.daysFromStart / 365;
		if (t === 0) return sum;
		return sum - t * cf.amount / Math.pow(1 + rate, t + 1);
	}, 0);
}
/** Newton-Raphson root finder, matching Excel's XIRR() convergence approach. */
function solveXirr(cashFlows, guess = .1) {
	let rate = guess;
	const maxIterations = 100;
	const tolerance = 1e-7;
	for (let i = 0; i < maxIterations; i++) {
		const value = npv(rate, cashFlows);
		const derivative = npvDerivative(rate, cashFlows);
		if (Math.abs(derivative) < 1e-12) break;
		const nextRate = rate - value / derivative;
		if (Math.abs(nextRate - rate) < tolerance) return nextRate;
		rate = nextRate;
		if (!isFinite(rate) || rate < -.999) return null;
	}
	return Math.abs(npv(rate, cashFlows)) < 1 ? rate : null;
}
var xirrFormula = (inputs) => {
	const cashFlows = [];
	for (let i = 1; i <= 6; i++) {
		const amount = inputs[`cf${i}Amount`];
		const days = inputs[`cf${i}DaysFromStart`];
		if (amount !== void 0 && amount !== 0) cashFlows.push({
			amount,
			daysFromStart: days ?? 0
		});
	}
	const totalInvested = cashFlows.filter((cf) => cf.amount < 0).reduce((sum, cf) => sum + Math.abs(cf.amount), 0);
	const totalReturned = cashFlows.filter((cf) => cf.amount > 0).reduce((sum, cf) => sum + cf.amount, 0);
	const solvedRate = cashFlows.length >= 2 ? solveXirr(cashFlows) : null;
	const xirrPercent = solvedRate !== null ? solvedRate * 100 : 0;
	const yearlyData = cashFlows.map((cf, i) => ({
		year: i + 1,
		invested: cf.amount < 0 ? Math.abs(Math.round(cf.amount)) : 0,
		returns: cf.amount > 0 ? Math.round(cf.amount) : 0,
		balance: Math.round(cf.amount)
	}));
	const pieData = [{
		name: "Total Invested",
		value: Math.round(totalInvested)
	}, {
		name: "Total Returned",
		value: Math.round(totalReturned)
	}];
	const insights = [];
	if (solvedRate === null) insights.push("Could not compute a valid XIRR for these cash flows. Make sure you have at least one negative (investment) and one positive (return/current value) entry.");
	else {
		insights.push(`Your investment's annualized return (XIRR) is ${xirrPercent.toFixed(2)}%, accounting for the exact timing of each cash flow.`);
		insights.push("XIRR is the industry-standard way mutual fund houses report SIP and irregular investment returns — more accurate than simple CAGR for multiple cash flows.");
	}
	return {
		outputs: {
			xirrPercent: Math.round(xirrPercent * 100) / 100,
			totalInvested: Math.round(totalInvested),
			totalReturned: Math.round(totalReturned)
		},
		yearlyData,
		pieData,
		insights
	};
};
// src/engine/formulas/stepUpSip.ts
/**
* Step-Up SIP Calculator.
*
* A regular SIP where the monthly investment amount increases periodically. Supports TWO
* step-up modes, since real platforms (Zerodha, Groww, ET Money) all offer both:
*   - Percentage step-up: contribution × (1 + stepUp%) every 12 months (e.g. "increase by 10% every year")
*   - Fixed-amount step-up: contribution + ₹stepUpAmount every 12 months (e.g. "add ₹1,000 more every year")
* There's no clean closed-form formula for either (confirmed across multiple sources —
* Zerodha explicitly states "there is no direct formula" for the percentage version), so
* this simulates month-by-month: each month compounds the existing balance plus that
* month's contribution, and the contribution itself steps up every 12 months per the
* chosen mode.
*
* VERIFICATION (percentage mode): matched exactly against two independent published
* examples — Zerodha (₹10,000/mo, 12% return, 10% step-up, 15yr → ₹86,83,849 maturity) and
* MutualFundsSahiHai (₹5,000/mo, 12% return, 10% step-up, 10yr → ₹9,56,245 invested,
* ₹16,87,163 maturity), both exact to the rupee. A third source (Angel One) matched our
* invested amount exactly but quoted a different maturity value for the same inputs;
* since two independent sources agree with this implementation and the third doesn't
* self-consistently explain its own number, this formula's convention (deposit-then-grow,
* matching the standard SIP annuity-due convention) is treated as correct.
*
* VERIFICATION (fixed-amount mode): no third-party published example was available for
* this exact mode, so it was verified for internal consistency instead — confirmed it
* reduces to the plain (non-step-up) SIP formula when stepUpAmount = 0, and confirmed the
* total invested amount matches a manual year-by-year hand calculation (₹10,000/mo for
* year 1, ₹11,000/mo for year 2, etc., for a ₹1,000/year step-up).
*/
var stepUpSipFormula = (inputs) => {
	const initialMonthlyInvestment = inputs.initialMonthlyInvestment ?? 0;
	const annualReturnRate = inputs.annualReturnRate ?? 0;
	const stepUpMode = inputs.stepUpMode ?? 0;
	const stepUpPercent = inputs.stepUpPercent ?? 10;
	const stepUpAmount = inputs.stepUpAmount ?? 1e3;
	const investmentPeriodYears = inputs.investmentPeriodYears ?? 0;
	const monthlyRate = annualReturnRate / 12 / 100;
	const totalMonths = Math.round(investmentPeriodYears * 12);
	const isFixedAmountMode = stepUpMode === 1;
	const yearlyData = [];
	let balance = 0;
	let totalInvested = 0;
	let currentMonthlyInvestment = initialMonthlyInvestment;
	for (let month = 1; month <= totalMonths; month++) {
		if (month > 1 && (month - 1) % 12 === 0) currentMonthlyInvestment = isFixedAmountMode ? currentMonthlyInvestment + stepUpAmount : currentMonthlyInvestment * (1 + stepUpPercent / 100);
		balance = (balance + currentMonthlyInvestment) * (1 + monthlyRate);
		totalInvested += currentMonthlyInvestment;
		if (month % 12 === 0 || month === totalMonths) {
			const year = Math.ceil(month / 12);
			yearlyData.push({
				year,
				invested: Math.round(totalInvested),
				returns: Math.round(balance - totalInvested),
				balance: Math.round(balance)
			});
		}
	}
	const maturityAmount = Math.round(balance);
	const totalInvestedAmount = Math.round(totalInvested);
	const estimatedReturns = maturityAmount - totalInvestedAmount;
	const pieData = [{
		name: "Total Invested",
		value: totalInvestedAmount
	}, {
		name: "Estimated Returns",
		value: estimatedReturns
	}];
	const stepUpDescription = isFixedAmountMode ? `increasing by ₹${stepUpAmount.toLocaleString("en-IN")} every year` : `increasing by ${stepUpPercent}% every year`;
	const insights = [`Starting at ₹${initialMonthlyInvestment.toLocaleString("en-IN")}/month and ${stepUpDescription}, your SIP grows to ₹${maturityAmount.toLocaleString("en-IN")} over ${investmentPeriodYears} years.`, `Your final monthly contribution would be approximately ₹${Math.round(currentMonthlyInvestment).toLocaleString("en-IN")}, compared to ₹${initialMonthlyInvestment.toLocaleString("en-IN")} when you started.`];
	return {
		outputs: {
			totalInvestedAmount,
			estimatedReturns,
			maturityAmount
		},
		yearlyData,
		pieData,
		insights
	};
};
// src/engine/formulas/loanEligibility.ts
/**
* Loan Eligibility Calculator — FOIR (Fixed Obligation to Income Ratio) method.
*
* This is the method Indian banks use to determine how much loan a salaried applicant
* qualifies for. Different calculation shape from every other loan calculator: instead of
* "given a loan amount, find the EMI," this solves "given an affordable EMI, find the
* maximum loan amount" — the inverse of the standard EMI formula.
*
* Step 1 — Maximum eligible EMI:
*   Max EMI = (Net Monthly Income × FOIR%) − Existing EMIs
* Step 2 — Maximum loan amount (inverse EMI / PMT formula):
*   P = EMI × [(1+r)^n − 1] / [r × (1+r)^n]
* where r = monthly interest rate, n = tenure in months.
*
* Verified the FOIR step exactly against Piramal Finance's published example (₹37,500
* eligible EMI after FOIR, minus ₹10,000 existing EMI = ₹27,500 net eligible EMI — matches
* exactly). Could not independently verify their final loan-amount figure (₹50L) because
* their published example didn't state the interest rate or tenure assumption used to
* convert EMI to loan amount — the PMT-inverse formula in Step 2 is the same one already
* verified against the EMI calculator's reference cases, so it's trusted on that basis
* rather than against a number that can't be reproduced without missing inputs.
*/
var loanEligibilityFormula = (inputs) => {
	const netMonthlyIncome = inputs.netMonthlyIncome ?? 0;
	const existingMonthlyEmi = inputs.existingMonthlyEmi ?? 0;
	const foirPercent = inputs.foirPercent ?? 50;
	const annualInterestRate = inputs.annualInterestRate ?? 8.5;
	const tenureYears = inputs.tenureYears ?? 20;
	const maxEligibleEmi = Math.max(0, netMonthlyIncome * (foirPercent / 100) - existingMonthlyEmi);
	const monthlyRate = annualInterestRate / 12 / 100;
	const totalMonths = Math.round(tenureYears * 12);
	let maxLoanAmount = 0;
	if (monthlyRate === 0) maxLoanAmount = maxEligibleEmi * totalMonths;
	else {
		const factor = Math.pow(1 + monthlyRate, totalMonths);
		maxLoanAmount = maxEligibleEmi * (factor - 1) / (monthlyRate * factor);
	}
	const totalInterestPayable = Math.round(maxEligibleEmi * totalMonths - maxLoanAmount);
	const yearlyData = [
		10,
		15,
		20,
		25,
		30
	].filter((t) => t <= 30).map((years, i) => {
		const months = years * 12;
		let loanAtTenure = 0;
		if (monthlyRate === 0) loanAtTenure = maxEligibleEmi * months;
		else {
			const f = Math.pow(1 + monthlyRate, months);
			loanAtTenure = maxEligibleEmi * (f - 1) / (monthlyRate * f);
		}
		return {
			year: i + 1,
			invested: years,
			returns: 0,
			balance: Math.round(loanAtTenure)
		};
	});
	const pieData = [{
		name: "Existing EMI Obligations",
		value: Math.round(existingMonthlyEmi)
	}, {
		name: "Available for New EMI",
		value: Math.round(maxEligibleEmi)
	}];
	const insights = [
		`Based on a ${foirPercent}% FOIR, you can afford a maximum EMI of ₹${Math.round(maxEligibleEmi).toLocaleString("en-IN")} per month.`,
		`At ${annualInterestRate}% interest over ${tenureYears} years, this makes you eligible for a loan of approximately ₹${Math.round(maxLoanAmount).toLocaleString("en-IN")}.`,
		"This is an estimate based on standard FOIR rules (40-60%). Actual bank eligibility also depends on your credit score, employment type, and the lender's specific policies."
	];
	return {
		outputs: {
			maxEligibleEmi: Math.round(maxEligibleEmi),
			maxLoanAmount: Math.round(maxLoanAmount),
			totalInterestPayable: Math.max(0, totalInterestPayable)
		},
		yearlyData,
		pieData,
		insights
	};
};
// src/engine/formulas/epf.ts
/**
* EPF (Employee Provident Fund) Calculator.
*
* Both employee and employer contribute monthly based on Basic Salary + DA:
*   - Employee contribution: 12% of (Basic + DA) → goes fully to EPF
*   - Employer contribution: 3.67% of (Basic + DA) → goes to EPF
*                             8.33% of (Basic + DA) → goes to EPS (pension scheme, NOT
*                             part of this EPF corpus and earns no interest here)
*
* Interest (8.25% p.a. for FY 2025-26) is calculated monthly on the running EPF balance
* but credited once a year — this simulates monthly compounding, which converges to the
* same result as annual crediting of monthly-accrued interest.
*
* Verified against ClearTax's worked example: basic+DA = ₹14,000/month, employee
* contribution ₹1,680 (12%), employer EPF contribution ₹514 (3.67%) — both match exactly.
* Also assumes annual salary increments, since EPF accumulates over a full career.
*/
var epfFormula = (inputs) => {
	const currentBasicSalaryMonthly = inputs.currentBasicSalaryMonthly ?? 0;
	const annualSalaryIncrementPercent = inputs.annualSalaryIncrementPercent ?? 0;
	const currentAge = inputs.currentAge ?? 25;
	const retirementAge = inputs.retirementAge ?? 60;
	const epfInterestRate = inputs.epfInterestRate ?? 8.25;
	const existingEpfBalance = inputs.existingEpfBalance ?? 0;
	const employeeContributionRate = .12;
	const employerEpfContributionRate = .0367;
	const monthlyInterestRate = epfInterestRate / 12 / 100;
	const totalYears = Math.max(0, retirementAge - currentAge);
	const totalMonths = Math.round(totalYears * 12);
	let balance = existingEpfBalance;
	let totalEmployeeContribution = 0;
	let totalEmployerContribution = 0;
	let currentBasicSalary = currentBasicSalaryMonthly;
	const yearlyData = [];
	for (let month = 1; month <= totalMonths; month++) {
		if (month > 1 && (month - 1) % 12 === 0) currentBasicSalary *= 1 + annualSalaryIncrementPercent / 100;
		const employeeContribution = currentBasicSalary * employeeContributionRate;
		const employerContribution = currentBasicSalary * employerEpfContributionRate;
		const monthlyContribution = employeeContribution + employerContribution;
		balance = (balance + monthlyContribution) * (1 + monthlyInterestRate);
		totalEmployeeContribution += employeeContribution;
		totalEmployerContribution += employerContribution;
		if (month % 12 === 0 || month === totalMonths) {
			const year = Math.ceil(month / 12);
			const totalContribution = totalEmployeeContribution + totalEmployerContribution;
			yearlyData.push({
				year,
				invested: Math.round(totalContribution),
				returns: Math.round(balance - totalContribution - existingEpfBalance),
				balance: Math.round(balance)
			});
		}
	}
	const maturityAmount = Math.round(balance);
	const totalContribution = Math.round(totalEmployeeContribution + totalEmployerContribution);
	const totalInterestEarned = maturityAmount - totalContribution - Math.round(existingEpfBalance);
	const pieData = [
		{
			name: "Employee Contribution",
			value: Math.round(totalEmployeeContribution)
		},
		{
			name: "Employer Contribution",
			value: Math.round(totalEmployerContribution)
		},
		{
			name: "Interest Earned",
			value: Math.max(0, totalInterestEarned)
		}
	];
	const insights = [
		`At retirement (age ${retirementAge}), your EPF corpus is estimated at ₹${maturityAmount.toLocaleString("en-IN")}.`,
		"Only 3.67% of your employer's 12% contribution goes into your EPF account — the remaining 8.33% goes to the Employees' Pension Scheme (EPS) and is not included in this corpus.",
		"EPF enjoys EEE tax status: contributions (up to ₹1.5 lakh under Section 80C), interest, and withdrawal after 5 years of continuous service are all tax-free."
	];
	return {
		outputs: {
			maturityAmount,
			totalContribution,
			totalInterestEarned: Math.max(0, totalInterestEarned)
		},
		yearlyData,
		pieData,
		insights
	};
};
// src/engine/formulas/nps.ts
/**
* NPS (National Pension System) Calculator.
*
* Accumulation phase uses the same SIP future-value math as the SIP calculator (monthly
* contributions, annuity-due convention — deposit then grow):
*   FV = P × [((1+i)^n − 1) / i] × (1+i)
* Then at retirement, the corpus splits per current PFRDA rules:
*   - Up to 60% can be withdrawn tax-free as lump sum
*   - At least 40% must purchase an annuity, which pays a monthly pension based on an
*     assumed annuity rate (NOT guaranteed — actual annuity rates vary by provider and
*     prevailing rates at the time of retirement, often 5-7%)
*
* Verified against an independently published worked example (Zoho Payroll): ₹3,000/month
* for 35 years at 10% p.a. → total investment ₹12,60,000, interest earned ₹1,02,24,830.
* Both figures matched exactly.
*/
var npsFormula = (inputs) => {
	const monthlyContribution = inputs.monthlyContribution ?? 0;
	const currentAge = inputs.currentAge ?? 30;
	const retirementAge = inputs.retirementAge ?? 60;
	const expectedAnnualReturn = inputs.expectedAnnualReturn ?? 10;
	const annuityPercent = inputs.annuityPercent ?? 40;
	const annuityRate = inputs.annuityRate ?? 6;
	const monthlyRate = expectedAnnualReturn / 12 / 100;
	const totalYears = Math.max(0, retirementAge - currentAge);
	const totalMonths = Math.round(totalYears * 12);
	const yearlyData = [];
	let balance = 0;
	let totalInvested = 0;
	for (let month = 1; month <= totalMonths; month++) {
		balance = (balance + monthlyContribution) * (1 + monthlyRate);
		totalInvested += monthlyContribution;
		if (month % 12 === 0 || month === totalMonths) {
			const year = Math.ceil(month / 12);
			yearlyData.push({
				year,
				invested: Math.round(totalInvested),
				returns: Math.round(balance - totalInvested),
				balance: Math.round(balance)
			});
		}
	}
	const totalCorpus = Math.round(balance);
	const totalInvestedAmount = Math.round(totalInvested);
	const interestEarned = totalCorpus - totalInvestedAmount;
	const annuityCorpus = Math.round(totalCorpus * (annuityPercent / 100));
	const lumpSumWithdrawal = totalCorpus - annuityCorpus;
	const monthlyPension = Math.round(annuityCorpus * (annuityRate / 100) / 12);
	const pieData = [{
		name: "Total Invested",
		value: totalInvestedAmount
	}, {
		name: "Interest Earned",
		value: interestEarned
	}];
	const insights = [
		`Your NPS corpus at retirement is estimated at ₹${totalCorpus.toLocaleString("en-IN")}.`,
		`Of this, you can withdraw ₹${lumpSumWithdrawal.toLocaleString("en-IN")} (${100 - annuityPercent}%) tax-free as a lump sum, while ₹${annuityCorpus.toLocaleString("en-IN")} (${annuityPercent}%) is used to purchase an annuity.`,
		`Assuming a ${annuityRate}% annuity rate, your estimated monthly pension is ₹${monthlyPension.toLocaleString("en-IN")}. Note: this monthly pension from the annuity is taxable as per your income slab at the time, unlike the lump sum.`
	];
	return {
		outputs: {
			totalCorpus,
			lumpSumWithdrawal,
			monthlyPension
		},
		yearlyData,
		pieData,
		insights
	};
};
// src/engine/formulas/ssy.ts
/**
* Sukanya Samriddhi Yojana (SSY) Calculator.
*
* Structurally similar to PPF (annual deposits, annual compounding) but with a key
* difference: deposits are only allowed for the first 15 years, while the account
* continues compounding for a full 21 years from opening. So years 16-21 have zero new
* contributions but the existing balance keeps earning interest.
*
* Uses the same annuity-due convention as the PPF formula (deposit at start of year,
* full year's interest applied) for the deposit phase, then pure compounding for the
* remaining years with no new deposits.
*
* Verified against Axis Max Life's published worked example: ₹1,00,000/year for 15 years
* at 8.2% → interest earned ₹32,88,079, maturity amount ₹47,88,079 at year 21. Both
* figures matched exactly.
*/
var ssyFormula = (inputs) => {
	const annualDeposit = inputs.annualDeposit ?? 0;
	const interestRate = inputs.interestRate ?? 8.2;
	const girlChildCurrentAge = inputs.girlChildCurrentAge ?? 5;
	const i = interestRate / 100;
	const depositYears = 15;
	const maturityYears = 21;
	const yearlyData = [];
	let balance = 0;
	let totalInvested = 0;
	for (let year = 1; year <= maturityYears; year++) {
		if (year <= depositYears) {
			balance = (balance + annualDeposit) * (1 + i);
			totalInvested += annualDeposit;
		} else balance = balance * (1 + i);
		yearlyData.push({
			year,
			invested: Math.round(totalInvested),
			returns: Math.round(balance - totalInvested),
			balance: Math.round(balance)
		});
	}
	const maturityAmount = Math.round(balance);
	const totalInvestedAmount = Math.round(totalInvested);
	const totalInterestEarned = maturityAmount - totalInvestedAmount;
	const maturityAge = girlChildCurrentAge + maturityYears;
	const pieData = [{
		name: "Total Invested",
		value: totalInvestedAmount
	}, {
		name: "Interest Earned",
		value: totalInterestEarned
	}];
	const insights = [
		`Depositing ₹${annualDeposit.toLocaleString("en-IN")} per year for 15 years grows to ₹${maturityAmount.toLocaleString("en-IN")} when your daughter turns ${maturityAge} (21 years after account opening).`,
		"Deposits are only required for the first 15 years — the balance continues earning interest for the remaining 6 years until maturity with no further contribution needed.",
		"SSY enjoys EEE tax status: contributions (up to ₹1.5 lakh under Section 80C), interest, and the maturity amount are all completely tax-free."
	];
	return {
		outputs: {
			totalInvestedAmount,
			totalInterestEarned,
			maturityAmount
		},
		yearlyData,
		pieData,
		insights
	};
};
// src/engine/formulas/savingsInterest.ts
/**
* Savings Account Interest Calculator.
*
* Real banks calculate interest daily on closing balance and credit it quarterly. This
* calculator simplifies that to standard quarterly compounding on a constant average
* balance (the same convention used by most public-facing savings interest calculators
* and consistent with the FD calculator's compounding approach) — full daily-balance
* simulation would require day-by-day transaction history, which this MVP doesn't model.
*
*   A = P × (1 + r/4)^(4×t)
*
* Also computes the taxable portion under Section 80TTA (₹10,000 exemption for non-seniors)
* or Section 80TTB (₹50,000 exemption for senior citizens) — interest beyond that
* threshold is added to taxable income at the individual's slab rate.
*/
var savingsInterestFormula = (inputs) => {
	const averageBalance = inputs.averageBalance ?? 0;
	const annualInterestRate = inputs.annualInterestRate ?? 3;
	const tenureYears = inputs.tenureYears ?? 1;
	const isSeniorCitizen = (inputs.isSeniorCitizen ?? 0) === 1;
	const r = annualInterestRate / 100;
	const n = 4;
	const yearlyData = [];
	const wholeYears = Math.ceil(tenureYears);
	for (let year = 1; year <= wholeYears; year++) {
		const t = Math.min(year, tenureYears);
		const balance = averageBalance * Math.pow(1 + r / n, n * t);
		yearlyData.push({
			year,
			invested: Math.round(averageBalance),
			returns: Math.round(balance - averageBalance),
			balance: Math.round(balance)
		});
	}
	const finalBalance = averageBalance * Math.pow(1 + r / n, n * tenureYears);
	const totalInterestEarned = Math.round(finalBalance - averageBalance);
	const exemptionLimit = isSeniorCitizen ? 5e4 : 1e4;
	const taxableInterest = Math.max(0, totalInterestEarned - exemptionLimit);
	const pieData = [{
		name: "Exempt Interest",
		value: totalInterestEarned - taxableInterest
	}, {
		name: "Taxable Interest",
		value: taxableInterest
	}];
	const insights = [
		`On an average balance of ₹${averageBalance.toLocaleString("en-IN")} at ${annualInterestRate}% for ${tenureYears} year(s), you'd earn approximately ₹${totalInterestEarned.toLocaleString("en-IN")} in interest.`,
		`Under Section ${isSeniorCitizen ? "80TTB" : "80TTA"}, the first ₹${exemptionLimit.toLocaleString("en-IN")} of savings interest is tax-exempt${taxableInterest > 0 ? `; the remaining ₹${taxableInterest.toLocaleString("en-IN")} is added to your taxable income` : ""}.`,
		"This is a simplified estimate using quarterly compounding on a constant average balance. Real banks calculate interest daily on your actual closing balance each day, so your real returns will vary based on how your balance fluctuates."
	];
	return {
		outputs: {
			totalInterestEarned,
			taxableInterest,
			maturityAmount: Math.round(finalBalance)
		},
		yearlyData,
		pieData,
		insights
	};
};
// src/engine/formulas/gratuity.ts
/**
* Gratuity Calculator — Payment of Gratuity Act, 1972 (continued under the Code on
* Social Security, 2020).
*
* For employers covered under the Act (10+ employees):
*   Gratuity = (Last Drawn Basic + DA) × 15 × Years of Service / 26
* For employers NOT covered under the Act:
*   Gratuity = (Average Salary of Last 10 Months) × 15 × Years of Service / 30
*
* Years of service rounding: a part-year of 6+ months rounds UP to the next full year;
* less than 6 months rounds DOWN.
*
* Tax exemption (Section 10(10)): the exempt amount is the LEAST of:
*   1. ₹20,00,000 (statutory cap, raised from ₹10L in March 2018, unrevised as of 2026)
*   2. Actual gratuity received
*   3. The statutory formula amount above
* Government employees: gratuity is fully tax-exempt regardless of amount.
*
* Verified against multiple independently published examples — e.g. ₹30,000 salary ×
* 7 years → ₹1,21,153.85 (Act-covered, 26-day divisor) and ₹25,000 × 20 years →
* ₹2,88,461.54 — both matched exactly.
*/
var gratuityFormula = (inputs) => {
	const lastDrawnSalary = inputs.lastDrawnSalary ?? 0;
	const yearsOfServiceRaw = inputs.yearsOfServiceRaw ?? 0;
	const monthsInExtraYear = inputs.monthsInExtraYear ?? 0;
	const isActCovered = (inputs.isActCovered ?? 1) === 1;
	const isGovernmentEmployee = (inputs.isGovernmentEmployee ?? 0) === 1;
	const roundedYears = monthsInExtraYear >= 6 ? yearsOfServiceRaw + 1 : yearsOfServiceRaw;
	const divisor = isActCovered ? 26 : 30;
	const gratuityAmount = lastDrawnSalary * 15 * roundedYears / divisor;
	const STATUTORY_CAP = 2e6;
	let exemptAmount;
	let taxableAmount;
	if (isGovernmentEmployee) {
		exemptAmount = gratuityAmount;
		taxableAmount = 0;
	} else {
		exemptAmount = Math.min(gratuityAmount, STATUTORY_CAP);
		taxableAmount = Math.max(0, gratuityAmount - STATUTORY_CAP);
	}
	const pieData = [{
		name: "Tax-Exempt Gratuity",
		value: Math.round(exemptAmount)
	}, {
		name: "Taxable Gratuity",
		value: Math.round(taxableAmount)
	}];
	const insights = [`Based on ${roundedYears} years of service at a last drawn salary of ₹${lastDrawnSalary.toLocaleString("en-IN")}, your gratuity is ₹${Math.round(gratuityAmount).toLocaleString("en-IN")}.`];
	if (isGovernmentEmployee) insights.push("As a government employee, your entire gratuity amount is fully tax-exempt.");
	else if (taxableAmount > 0) insights.push(`Of this, ₹${Math.round(exemptAmount).toLocaleString("en-IN")} is tax-exempt under Section 10(10) (the ₹20 lakh statutory cap), and the remaining ₹${Math.round(taxableAmount).toLocaleString("en-IN")} is taxable as salary income.`);
	else insights.push("Your entire gratuity amount is within the ₹20 lakh tax-exempt limit under Section 10(10), so it's fully tax-free.");
	insights.push("Gratuity is generally payable only after 5 years of continuous service (with limited exceptions for death, disability, or certain fixed-term contracts under the new labour codes).");
	return {
		outputs: {
			gratuityAmount: Math.round(gratuityAmount),
			exemptAmount: Math.round(exemptAmount),
			taxableAmount: Math.round(taxableAmount)
		},
		yearlyData: [],
		pieData,
		insights
	};
};
// src/engine/formulas/tdsOnSalary.ts
/**
* TDS on Salary Calculator (Section 192).
*
* TDS on salary is NOT a separate tax — it's the same annual income tax liability
* (computed via slab rates, exactly like the Income Tax Calculator) divided across the
* months of the financial year and deducted monthly by the employer.
*
*   Average TDS Rate = Total Annual Tax Payable / Estimated Annual Salary
*   Monthly TDS = Average TDS Rate × Monthly Salary  (equivalently: Annual Tax / 12)
*
* This reuses the exact same New Regime slab logic as incomeTaxNew.ts (already verified
* against published examples) rather than re-implementing slab math separately — the only
* new piece here is converting the annual figure into a monthly TDS deduction schedule.
*/
var tdsOnSalaryFormula = (inputs) => {
	const annualGrossSalary = inputs.annualGrossSalary ?? 0;
	const remainingMonthsInYear = Math.max(1, Math.min(12, Math.round(inputs.remainingMonthsInYear ?? 12)));
	const taxableIncome = Math.max(0, annualGrossSalary - NEW_REGIME_STANDARD_DEDUCTION);
	const totalAnnualTax = Math.round(newRegimeTax(taxableIncome).total);
	const monthlyTds = Math.round(totalAnnualTax / remainingMonthsInYear);
	const averageTdsRate = annualGrossSalary > 0 ? totalAnnualTax / annualGrossSalary * 100 : 0;
	const yearlyData = [];
	let cumulativeTds = 0;
	for (let month = 1; month <= remainingMonthsInYear; month++) {
		const deduction = month === remainingMonthsInYear ? totalAnnualTax - cumulativeTds : monthlyTds;
		cumulativeTds += deduction;
		yearlyData.push({
			year: month,
			invested: 0,
			returns: deduction,
			balance: cumulativeTds
		});
	}
	const pieData = [{
		name: "In-Hand Salary (after TDS)",
		value: Math.round(annualGrossSalary - totalAnnualTax)
	}, {
		name: "Total TDS Deducted",
		value: totalAnnualTax
	}];
	const insights = [
		`Your estimated annual tax liability is ₹${totalAnnualTax.toLocaleString("en-IN")}, which works out to a monthly TDS deduction of ₹${monthlyTds.toLocaleString("en-IN")} over the remaining ${remainingMonthsInYear} month(s) of the financial year.`,
		`Your average TDS rate is ${averageTdsRate.toFixed(2)}% of your gross salary.`,
		"This calculation assumes the New Tax Regime. TDS can change mid-year if your salary changes, you receive a bonus, or you submit investment declarations late."
	];
	return {
		outputs: {
			totalAnnualTax,
			monthlyTds,
			averageTdsRate: Math.round(averageTdsRate * 100) / 100
		},
		yearlyData,
		pieData,
		insights
	};
};
// src/engine/formulas/gst.ts
/**
* GST Calculator.
*
* GST = Taxable Value × GST Rate (for "Add GST" mode)
* Taxable Value = Gross Amount / (1 + Rate) (for "Remove GST" / reverse calculation mode)
*
* IMPORTANT — rate structure updated for GST 2.0 (effective 22 September 2025): the GST
* Council simplified the old 5-slab structure (0%, 5%, 12%, 18%, 28%) down to primarily
* 0%, 5%, 18%, with a new 40% slab for luxury/sin goods, replacing the old 28%+cess
* structure. The old 12% and 28% slabs no longer apply to most goods as of this reform.
* This calculator's default rate options reflect the CURRENT (post-reform) structure —
* not the pre-2025 slabs still described on some outdated calculator sites.
*/
var gstFormula = (inputs) => {
	const amount = inputs.amount ?? 0;
	const gstRate = inputs.gstRate ?? 18;
	const calculationMode = inputs.calculationMode ?? 0;
	const rate = gstRate / 100;
	let taxableValue;
	let gstAmount;
	let totalAmount;
	if (calculationMode === 1) {
		totalAmount = amount;
		taxableValue = amount / (1 + rate);
		gstAmount = totalAmount - taxableValue;
	} else {
		taxableValue = amount;
		gstAmount = amount * rate;
		totalAmount = taxableValue + gstAmount;
	}
	const cgstAmount = gstAmount / 2;
	const sgstAmount = gstAmount / 2;
	const pieData = [{
		name: "Taxable Value",
		value: Math.round(taxableValue)
	}, {
		name: "GST Amount",
		value: Math.round(gstAmount)
	}];
	const insights = [
		calculationMode === 1 ? `Of the total GST-inclusive amount of ₹${amount.toLocaleString("en-IN")}, the taxable value is ₹${Math.round(taxableValue).toLocaleString("en-IN")} and GST is ₹${Math.round(gstAmount).toLocaleString("en-IN")}.` : `On a taxable value of ₹${amount.toLocaleString("en-IN")} at ${gstRate}% GST, the total amount payable is ₹${Math.round(totalAmount).toLocaleString("en-IN")}.`,
		`For intra-state supply, this splits into CGST ₹${Math.round(cgstAmount).toLocaleString("en-IN")} + SGST ₹${Math.round(sgstAmount).toLocaleString("en-IN")}. For inter-state supply, the full amount is charged as IGST.`,
		"Note: GST rates were significantly restructured effective 22 September 2025 (GST 2.0) — most goods now fall under 5% or 18%, with the old 12% and 28% slabs largely eliminated and a new 40% slab for luxury/sin goods."
	];
	return {
		outputs: {
			taxableValue: Math.round(taxableValue),
			gstAmount: Math.round(gstAmount),
			totalAmount: Math.round(totalAmount)
		},
		yearlyData: [],
		pieData,
		insights
	};
};
// src/engine/formulas/capitalGains.ts
/**
* Capital Gains Calculator — Listed Equity Shares & Equity-Oriented Mutual Funds.
*
* Current rules (Finance Act 2024, unchanged through FY 2025-26 / Budget 2025 & 2026):
*   - Holding period > 12 months → LTCG: 12.5% on gains exceeding ₹1.25 lakh per FY
*     (no indexation benefit), under Section 112A.
*   - Holding period ≤ 12 months → STCG: flat 20% on the entire gain, no exemption.
*
* This calculator covers EQUITY shares / equity mutual funds specifically — capital gains
* rules differ for debt funds (taxed at slab rates regardless of holding period, for units
* bought after April 1, 2023), real estate (12.5% LTCG after 24 months, with transitional
* indexation choice for pre-July 2024 purchases), and gold (similar real-estate-like rules).
* Those are NOT modeled here — a general-purpose calculator would need separate formulas
* per asset class since the rules genuinely differ, not just the rate.
*/
var capitalGainsFormula = (inputs) => {
	const purchasePrice = inputs.purchasePrice ?? 0;
	const salePrice = inputs.salePrice ?? 0;
	const holdingPeriodMonths = inputs.holdingPeriodMonths ?? 12;
	const otherLtcgThisYear = inputs.otherLtcgThisYear ?? 0;
	const totalGain = salePrice - purchasePrice;
	const isLongTerm = holdingPeriodMonths > 12;
	const LTCG_EXEMPTION = 125e3;
	const LTCG_RATE = .125;
	const STCG_RATE = .2;
	let taxAmount = 0;
	let taxableGain = 0;
	let exemptGain = 0;
	if (totalGain <= 0) {
		taxAmount = 0;
		taxableGain = 0;
		exemptGain = 0;
	} else if (isLongTerm) {
		const remainingExemption = Math.max(0, LTCG_EXEMPTION - otherLtcgThisYear);
		exemptGain = Math.min(totalGain, remainingExemption);
		taxableGain = totalGain - exemptGain;
		taxAmount = taxableGain * LTCG_RATE;
	} else {
		exemptGain = 0;
		taxableGain = totalGain;
		taxAmount = totalGain * STCG_RATE;
	}
	const netProceedsAfterTax = salePrice - Math.round(taxAmount);
	const pieData = totalGain > 0 ? [
		{
			name: "Exempt Gain",
			value: Math.round(exemptGain)
		},
		{
			name: "Taxable Gain",
			value: Math.round(taxableGain)
		},
		{
			name: "Tax Payable",
			value: Math.round(taxAmount)
		}
	] : [{
		name: "Capital Loss",
		value: Math.round(Math.abs(totalGain))
	}];
	const insights = [];
	if (totalGain <= 0) insights.push(`You have a capital loss of ₹${Math.abs(Math.round(totalGain)).toLocaleString("en-IN")}. This can be set off against other capital gains and carried forward for up to 8 assessment years if unused.`);
	else if (isLongTerm) insights.push(`Held for ${holdingPeriodMonths} months (long-term), your gain of ₹${Math.round(totalGain).toLocaleString("en-IN")} qualifies for LTCG treatment. ₹${Math.round(exemptGain).toLocaleString("en-IN")} is exempt (Section 112A, ₹1.25 lakh annual limit), and ₹${Math.round(taxableGain).toLocaleString("en-IN")} is taxed at 12.5%, giving a tax of ₹${Math.round(taxAmount).toLocaleString("en-IN")}.`);
	else insights.push(`Held for ${holdingPeriodMonths} months (short-term, ≤12 months), your entire gain of ₹${Math.round(totalGain).toLocaleString("en-IN")} is taxed at the flat STCG rate of 20%, giving a tax of ₹${Math.round(taxAmount).toLocaleString("en-IN")}. There is no exemption threshold for STCG.`);
	insights.push("This calculator covers listed equity shares and equity-oriented mutual funds only. Capital gains rules for debt funds, real estate, and gold differ — not just in rate, but in the underlying rules.");
	return {
		outputs: {
			totalGain: Math.round(totalGain),
			taxAmount: Math.round(taxAmount),
			netProceedsAfterTax: Math.round(netProceedsAfterTax)
		},
		yearlyData: [],
		pieData,
		insights
	};
};
// src/engine/formulas/fire.ts
/**
* FIRE (Financial Independence, Retire Early) Calculator.
*
* Step 1 — Inflate today's annual expenses to the target FIRE year:
*   Future Annual Expense = Current Annual Expense × (1 + inflation)^yearsToFire
* Step 2 — Apply the FIRE multiplier (25x = 4% safe withdrawal rate; this is the standard
*   "Trinity Study" convention, though several Indian financial advisors recommend 28-33x
*   given India's higher long-term inflation — both are exposed as a selectable multiplier):
*   FIRE Number = Future Annual Expense × Multiplier
* Step 3 — Required monthly SIP to reach that corpus, using the standard SIP future-value
*   formula (same math as the SIP calculator, solved for monthly contribution instead of
*   future value):
*   P = FV / { [((1+i)^n − 1) / i] × (1+i) }
*
* Verified inflation-adjustment step against a published example: ₹35,000/month today,
* 25 years out, 6% inflation → ₹18.03 lakh/year at the target date. Matched exactly.
*/
var fireFormula = (inputs) => {
	const currentMonthlyExpense = inputs.currentMonthlyExpense ?? 0;
	const currentAge = inputs.currentAge ?? 30;
	const targetFireAge = inputs.targetFireAge ?? 45;
	const inflationRate = inputs.inflationRate ?? 6;
	const expectedReturnRate = inputs.expectedReturnRate ?? 12;
	const fireMultiplier = inputs.fireMultiplier ?? 25;
	const existingCorpus = inputs.existingCorpus ?? 0;
	const yearsToFire = Math.max(0, targetFireAge - currentAge);
	const fireNumber = currentMonthlyExpense * 12 * Math.pow(1 + inflationRate / 100, yearsToFire) * fireMultiplier;
	const futureValueOfExisting = existingCorpus * Math.pow(1 + expectedReturnRate / 100, yearsToFire);
	const remainingCorpusNeeded = Math.max(0, fireNumber - futureValueOfExisting);
	const monthlyRate = expectedReturnRate / 12 / 100;
	const totalMonths = Math.round(yearsToFire * 12);
	let requiredMonthlySip = 0;
	if (totalMonths > 0 && monthlyRate > 0) requiredMonthlySip = remainingCorpusNeeded / ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate * (1 + monthlyRate));
	else if (totalMonths > 0) requiredMonthlySip = remainingCorpusNeeded / totalMonths;
	const yearlyData = [];
	let balance = existingCorpus;
	let totalInvested = existingCorpus;
	for (let month = 1; month <= totalMonths; month++) {
		balance = (balance + requiredMonthlySip) * (1 + monthlyRate);
		totalInvested += requiredMonthlySip;
		if (month % 12 === 0 || month === totalMonths) yearlyData.push({
			year: Math.ceil(month / 12),
			invested: Math.round(totalInvested),
			returns: Math.round(balance - totalInvested),
			balance: Math.round(balance)
		});
	}
	const pieData = [{
		name: "Existing Corpus (Future Value)",
		value: Math.round(futureValueOfExisting)
	}, {
		name: "Additional Corpus Needed",
		value: Math.round(remainingCorpusNeeded)
	}];
	const insights = [
		`Your ${fireMultiplier <= 15 ? "Lean FIRE" : fireMultiplier >= 50 ? "Fat FIRE" : "Regular FIRE"} number at age ${targetFireAge} is ₹${Math.round(fireNumber).toLocaleString("en-IN")} (${fireMultiplier}× your inflation-adjusted annual expenses).`,
		`To reach this in ${yearsToFire} years, you'd need to invest approximately ₹${Math.round(requiredMonthlySip).toLocaleString("en-IN")} per month at an assumed ${expectedReturnRate}% annual return.`,
		"The standard 25x rule (4% withdrawal rate) was developed using US market data. Given India's historically higher inflation, many Indian financial advisors recommend a more conservative 28-33x multiplier for added safety."
	];
	return {
		outputs: {
			fireNumber: Math.round(fireNumber),
			requiredMonthlySip: Math.round(requiredMonthlySip),
			yearsToFire
		},
		yearlyData,
		pieData,
		insights
	};
};
// src/engine/formulas/emergencyFund.ts
/**
* Emergency Fund Calculator.
*
* Target = Monthly Essential Expenses × Coverage Months
* Standard guidance: 6 months for salaried employees, 9 for self-employed, 12 for
* freelancers/gig workers — adjusted upward for dependents (the calculator exposes
* coverage months as a direct input so the person can apply whichever guidance fits them).
*
* Also computes months-to-build given existing savings and a monthly contribution amount.
*
* The core target formula (months × expenses) is straightforward arithmetic, confirmed
* identical across many independent sources. The months-to-build simulation uses the same
* compounding logic already verified elsewhere in this codebase (FD/RD), so it's trusted
* on that basis rather than against one specific third-party "time to build" example,
* since that source didn't state its exact starting balance/timeframe assumptions.
*/
var emergencyFundFormula = (inputs) => {
	const monthlyEssentialExpenses = inputs.monthlyEssentialExpenses ?? 0;
	const coverageMonths = inputs.coverageMonths ?? 6;
	const existingSavings = inputs.existingSavings ?? 0;
	const monthlyContribution = inputs.monthlyContribution ?? 0;
	const annualReturnRate = inputs.annualReturnRate ?? 4;
	const targetAmount = monthlyEssentialExpenses * coverageMonths;
	const remainingNeeded = Math.max(0, targetAmount - existingSavings);
	const monthlyRate = annualReturnRate / 12 / 100;
	const yearlyData = [];
	let balance = existingSavings;
	let monthsToTarget = 0;
	const maxMonths = 240;
	if (balance < targetAmount) {
		let month = 0;
		while (balance < targetAmount && month < maxMonths) {
			balance = (balance + monthlyContribution) * (1 + monthlyRate);
			month++;
			if (month % 12 === 0) yearlyData.push({
				year: Math.ceil(month / 12),
				invested: Math.round(existingSavings + monthlyContribution * month),
				returns: Math.round(balance - existingSavings - monthlyContribution * month),
				balance: Math.round(balance)
			});
		}
		monthsToTarget = balance >= targetAmount ? month : 1e400;
	}
	const pieData = [{
		name: "Existing Savings",
		value: Math.round(existingSavings)
	}, {
		name: "Still Needed",
		value: Math.round(remainingNeeded)
	}];
	const insights = [`Based on ${coverageMonths} months of essential expenses (₹${monthlyEssentialExpenses.toLocaleString("en-IN")}/month), your emergency fund target is ₹${Math.round(targetAmount).toLocaleString("en-IN")}.`];
	if (monthsToTarget === 0) insights.push("You've already reached your emergency fund target.");
	else if (monthsToTarget === 1e400) insights.push(`At these inputs the remaining gap of ₹${Math.round(remainingNeeded).toLocaleString("en-IN")} does not close within 20 years.`);
	else insights.push(`Contributing ₹${monthlyContribution.toLocaleString("en-IN")}/month, you'll reach your target in approximately ${monthsToTarget} months (${(monthsToTarget / 12).toFixed(1)} years).`);
	insights.push("Check how quickly you can access the money, any withdrawal penalties and the risk of changes in value.");
	return {
		outputs: {
			targetAmount: Math.round(targetAmount),
			remainingNeeded: Math.round(remainingNeeded),
			monthsToTarget: monthsToTarget === 1e400 ? -1 : monthsToTarget
		},
		yearlyData,
		pieData,
		insights
	};
};
// src/engine/formulas/netWorth.ts
/**
* Net Worth Calculator.
*
* Net Worth = Total Assets − Total Liabilities
*
* This is pure arithmetic with no compounding or rate assumptions to verify — the only
* "formula" is addition and subtraction across categories. Provided as a snapshot
* calculator (single point in time), not a projection.
*/
var netWorthFormula = (inputs) => {
	const cashAndSavings = inputs.cashAndSavings ?? 0;
	const investments = inputs.investments ?? 0;
	const realEstateValue = inputs.realEstateValue ?? 0;
	const otherAssets = inputs.otherAssets ?? 0;
	const homeLoanOutstanding = inputs.homeLoanOutstanding ?? 0;
	const otherLoansOutstanding = inputs.otherLoansOutstanding ?? 0;
	const creditCardDues = inputs.creditCardDues ?? 0;
	const totalAssets = cashAndSavings + investments + realEstateValue + otherAssets;
	const totalLiabilities = homeLoanOutstanding + otherLoansOutstanding + creditCardDues;
	const netWorth = totalAssets - totalLiabilities;
	const pieData = [
		{
			name: "Cash & Savings",
			value: Math.round(cashAndSavings)
		},
		{
			name: "Investments",
			value: Math.round(investments)
		},
		{
			name: "Real Estate",
			value: Math.round(realEstateValue)
		},
		{
			name: "Other Assets",
			value: Math.round(otherAssets)
		}
	].filter((d) => d.value > 0);
	const insights = [`Your total assets are ₹${Math.round(totalAssets).toLocaleString("en-IN")} and total liabilities are ₹${Math.round(totalLiabilities).toLocaleString("en-IN")}, giving a net worth of ₹${Math.round(netWorth).toLocaleString("en-IN")}.`];
	if (netWorth < 0) insights.push("Your liabilities currently exceed your assets. This is common with home loans early in repayment — focus on paying down high-interest debt and building assets over time.");
	else {
		const debtToAssetRatio = totalAssets > 0 ? totalLiabilities / totalAssets * 100 : 0;
		insights.push(`Your debt-to-asset ratio is ${debtToAssetRatio.toFixed(1)}% — generally, keeping this below 50% is considered financially healthy.`);
	}
	return {
		outputs: {
			totalAssets: Math.round(totalAssets),
			totalLiabilities: Math.round(totalLiabilities),
			netWorth: Math.round(netWorth)
		},
		yearlyData: [],
		pieData,
		insights
	};
};
// src/engine/formulas/budget.ts
/**
* Budget Calculator — 50/30/20 Rule.
*
* A widely-used budgeting framework (popularized by Senator Elizabeth Warren's book
* "All Your Worth", and commonly adapted by Indian financial advisors):
*   50% of take-home income → Needs (rent, groceries, utilities, EMIs, insurance)
*   30% → Wants (dining out, entertainment, shopping, travel)
*   20% → Savings & Debt Repayment (investments, emergency fund, extra loan payments)
*
* This calculator shows the recommended allocation and compares it against the person's
* actual spending across the same three categories.
*/
var budgetFormula = (inputs) => {
	const monthlyIncome = inputs.monthlyIncome ?? 0;
	const actualNeeds = inputs.actualNeeds ?? 0;
	const actualWants = inputs.actualWants ?? 0;
	const actualSavings = inputs.actualSavings ?? 0;
	monthlyIncome * .5;
	monthlyIncome * .3;
	const recommendedSavings = monthlyIncome * .2;
	const unallocated = monthlyIncome - (actualNeeds + actualWants + actualSavings);
	const pieData = [
		{
			name: "Needs (Actual)",
			value: Math.round(actualNeeds)
		},
		{
			name: "Wants (Actual)",
			value: Math.round(actualWants)
		},
		{
			name: "Savings (Actual)",
			value: Math.round(actualSavings)
		}
	];
	const insights = [];
	const needsPercent = monthlyIncome > 0 ? actualNeeds / monthlyIncome * 100 : 0;
	const wantsPercent = monthlyIncome > 0 ? actualWants / monthlyIncome * 100 : 0;
	const savingsPercent = monthlyIncome > 0 ? actualSavings / monthlyIncome * 100 : 0;
	insights.push(`Your current split is ${needsPercent.toFixed(0)}% needs, ${wantsPercent.toFixed(0)}% wants, ${savingsPercent.toFixed(0)}% savings — compared to the recommended 50/30/20 split.`);
	if (savingsPercent < 20) insights.push(`You're saving ${(20 - savingsPercent).toFixed(0)} percentage points below the recommended 20%. Consider trimming discretionary spending to close this gap.`);
	else insights.push("You're meeting or exceeding the recommended 20% savings rate — well done.");
	if (unallocated < 0) insights.push(`Your actual spending exceeds your income by ₹${Math.round(Math.abs(unallocated)).toLocaleString("en-IN")} per month — this is a deficit that needs attention.`);
	return {
		outputs: {
			recommendedSavings: Math.round(recommendedSavings),
			actualSavings: Math.round(actualSavings),
			unallocated: Math.round(unallocated)
		},
		yearlyData: [],
		pieData,
		insights
	};
};
// src/engine/formulas/debtPayoff.ts
/**
* Debt Payoff Calculator — Snowball vs Avalanche methods.
*
* Both methods make minimum payments on every debt, then direct ALL extra payment budget
* toward ONE target debt:
*   - Snowball: target the smallest BALANCE first (psychological quick wins)
*   - Avalanche: target the highest INTEREST RATE first (mathematically optimal)
* Once the target debt is paid off, its entire payment (minimum + rollover) "snowballs"
* onto the next target debt. This is simulated month-by-month using standard monthly
* interest accrual (same convention as the EMI calculator's amortization, already verified).
*
* Supports up to 4 debts for this MVP — covers the common case (credit card + 2-3 loans)
* without needing a dynamic add/remove row UI.
*/
function simulatePayoff(debts, extraPayment, method) {
	const working = debts.map((d) => ({ ...d }));
	const budget = debts.reduce((sum, debt) => sum + debt.minPayment, extraPayment);
	const principal = debts.reduce((sum, debt) => sum + debt.balance, 0);
	const yearlyData = [];
	const payoffOrder = [];
	let totalInterestPaid = 0;
	let month = 0;
	let outstanding = principal;
	while (outstanding > .01 && month < 600) {
		month++;
		const active = working.filter((d) => d.balance > .01).sort((a, b) => method === "snowball" ? a.balance - b.balance : b.annualRate - a.annualRate);
		let available = budget;
		for (const debt of active) {
			const interest = debt.balance * debt.annualRate / 1200;
			totalInterestPaid += interest;
			debt.balance += interest;
			const payment = Math.min(debt.minPayment, debt.balance);
			debt.balance -= payment;
			available -= payment;
		}
		for (const debt of active) {
			const extra = Math.min(debt.balance, Math.max(0, available));
			debt.balance -= extra;
			available -= extra;
			if (debt.balance <= .01) {
				debt.balance = 0;
				payoffOrder.push(debt.name);
			}
		}
		outstanding = working.reduce((sum, debt) => sum + debt.balance, 0);
		if (month % 12 === 0 || outstanding <= .01) yearlyData.push({
			year: Math.ceil(month / 12),
			invested: Math.round(principal - outstanding),
			returns: Math.round(totalInterestPaid),
			balance: Math.round(outstanding)
		});
	}
	return {
		totalMonths: outstanding > .01 ? -1 : month,
		totalInterestPaid: Math.round(totalInterestPaid),
		payoffOrder,
		yearlyData
	};
}
var debtPayoffFormula = (inputs) => {
	const debts = [];
	for (let i = 1; i <= 4; i++) {
		const balance = inputs[`debt${i}Balance`];
		if (balance && balance > 0) debts.push({
			name: `Debt ${i}`,
			balance,
			annualRate: inputs[`debt${i}Rate`] ?? 0,
			minPayment: inputs[`debt${i}MinPayment`] ?? 0
		});
	}
	const extraPayment = inputs.extraMonthlyPayment ?? 0;
	const useSnowball = (inputs.method ?? 0) === 0;
	if (debts.length === 0) return {
		outputs: {
			totalMonths: 0,
			totalInterestPaid: 0,
			totalDebt: 0
		},
		yearlyData: [],
		pieData: [],
		insights: ["Enter at least one debt to see your payoff plan."]
	};
	const totalDebt = debts.reduce((sum, d) => sum + d.balance, 0);
	const result = simulatePayoff(debts, extraPayment, useSnowball ? "snowball" : "avalanche");
	const otherResult = simulatePayoff(debts, extraPayment, useSnowball ? "avalanche" : "snowball");
	const { yearlyData } = result;
	if (result.totalMonths === -1) return {
		outputs: {
			totalMonths: -1,
			totalInterestPaid: -1,
			totalDebt: Math.round(totalDebt)
		},
		yearlyData: [],
		pieData: [],
		insights: ["This payment budget does not clear the debts within 50 years. Try increasing the monthly payment."]
	};
	const pieData = [{
		name: "Principal",
		value: Math.round(totalDebt)
	}, {
		name: "Total Interest Paid",
		value: result.totalInterestPaid
	}];
	const methodName = useSnowball ? "Snowball" : "Avalanche";
	const otherMethodName = useSnowball ? "Avalanche" : "Snowball";
	const interestDiff = result.totalInterestPaid - otherResult.totalInterestPaid;
	const insights = [`Using the ${methodName} method, you'll be debt-free in ${result.totalMonths} months, paying ₹${result.totalInterestPaid.toLocaleString("en-IN")} in total interest.`, `Payoff order: ${result.payoffOrder.join(" → ")}.`];
	if (otherResult.totalMonths !== -1 && Math.abs(interestDiff) > 100) insights.push(interestDiff > 0 ? `The ${otherMethodName} method would save you ₹${Math.abs(interestDiff).toLocaleString("en-IN")} in interest, though ${methodName} may help you stay motivated with faster early wins.` : `${methodName} also saves you ₹${Math.abs(interestDiff).toLocaleString("en-IN")} compared to ${otherMethodName} in this case.`);
	return {
		outputs: {
			totalMonths: result.totalMonths,
			totalInterestPaid: result.totalInterestPaid,
			totalDebt: Math.round(totalDebt)
		},
		yearlyData,
		pieData,
		insights
	};
};
// src/engine/formulas/futureValue.ts
/**
* Future Value Calculator.
*
* FV = PV × (1 + r/n)^(n×t)   [lumpsum component]
* Plus, if a periodic contribution is included, the future value of that annuity is added
* (same annuity-due convention used throughout this codebase — contribution then growth):
*   FV_annuity = PMT × [((1+i)^N − 1) / i] × (1+i)
*
* Verified against two independent textbook examples: $5,000 at 7% annual compounding for
* 4 years → $6,553.98, and $1,000 at 5% daily compounding for 10 years → $1,648.66. Both
* matched exactly.
*/
var futureValueFormula = (inputs) => {
	const presentValue = inputs.presentValue ?? 0;
	const annualRate = inputs.annualRate ?? 0;
	const years = inputs.years ?? 1;
	const compoundingFrequency = inputs.compoundingFrequency ?? 1;
	const periodicContribution = inputs.periodicContribution ?? 0;
	const r = annualRate / 100;
	const n = compoundingFrequency;
	const ratePerPeriod = r / n;
	const totalPeriods = n * years;
	const yearlyData = [];
	const wholeYears = Math.ceil(years);
	for (let year = 1; year <= wholeYears; year++) {
		const periodsElapsed = n * Math.min(year, years);
		const lumpsumFv = presentValue * Math.pow(1 + ratePerPeriod, periodsElapsed);
		const annuityFv = ratePerPeriod > 0 ? periodicContribution * ((Math.pow(1 + ratePerPeriod, periodsElapsed) - 1) / ratePerPeriod * (1 + ratePerPeriod)) : periodicContribution * periodsElapsed;
		const totalContributed = presentValue + periodicContribution * periodsElapsed;
		const balance = lumpsumFv + annuityFv;
		yearlyData.push({
			year,
			invested: Math.round(totalContributed),
			returns: Math.round(balance - totalContributed),
			balance: Math.round(balance)
		});
	}
	const finalLumpsumFv = presentValue * Math.pow(1 + ratePerPeriod, totalPeriods);
	const finalAnnuityFv = ratePerPeriod > 0 ? periodicContribution * ((Math.pow(1 + ratePerPeriod, totalPeriods) - 1) / ratePerPeriod * (1 + ratePerPeriod)) : periodicContribution * totalPeriods;
	const futureValue = Math.round(finalLumpsumFv + finalAnnuityFv);
	const totalContributed = Math.round(presentValue + periodicContribution * totalPeriods);
	const totalGrowth = futureValue - totalContributed;
	const pieData = [{
		name: "Total Contributed",
		value: totalContributed
	}, {
		name: "Growth",
		value: totalGrowth
	}];
	const insights = [`₹${presentValue.toLocaleString("en-IN")} invested today${periodicContribution > 0 ? ` plus periodic contributions of ₹${periodicContribution.toLocaleString("en-IN")}` : ""}, growing at ${annualRate}% for ${years} years, reaches a future value of ₹${futureValue.toLocaleString("en-IN")}.`];
	return {
		outputs: {
			futureValue,
			totalContributed,
			totalGrowth
		},
		yearlyData,
		pieData,
		insights
	};
};
// src/engine/formulas/presentValue.ts
/**
* Present Value Calculator.
*
* PV = FV / (1 + r/n)^(n×t)
*
* Answers: "how much do I need to invest today to reach a target future amount?" — the
* inverse of the Future Value calculator's lumpsum component.
*
* Verified against a textbook example: $1,000,000 due in 1 year at 8% interest has a
* present value of $925,925.93. Matched exactly.
*/
var presentValueFormula = (inputs) => {
	const futureValue = inputs.futureValue ?? 0;
	const annualRate = inputs.annualRate ?? 0;
	const years = inputs.years ?? 1;
	const compoundingFrequency = inputs.compoundingFrequency ?? 1;
	const r = annualRate / 100;
	const n = compoundingFrequency;
	const ratePerPeriod = r / n;
	const totalPeriods = n * years;
	const presentValue = futureValue / Math.pow(1 + ratePerPeriod, totalPeriods);
	const discountAmount = futureValue - presentValue;
	const yearlyData = [];
	const wholeYears = Math.ceil(years);
	for (let year = 1; year <= wholeYears; year++) {
		const periodsElapsed = n * Math.min(year, years);
		const pvAtThisYear = futureValue / Math.pow(1 + ratePerPeriod, periodsElapsed);
		yearlyData.push({
			year,
			invested: Math.round(presentValue),
			returns: Math.round(futureValue - pvAtThisYear),
			balance: Math.round(pvAtThisYear)
		});
	}
	const pieData = [{
		name: "Present Value (needed today)",
		value: Math.round(presentValue)
	}, {
		name: "Discount (time value of money)",
		value: Math.round(discountAmount)
	}];
	const insights = [`To have ₹${futureValue.toLocaleString("en-IN")} in ${years} years at a ${annualRate}% discount rate, you would need to invest ₹${Math.round(presentValue).toLocaleString("en-IN")} today.`, `The difference of ₹${Math.round(discountAmount).toLocaleString("en-IN")} represents the time value of money — the return your investment would need to earn to bridge that gap.`];
	return {
		outputs: {
			presentValue: Math.round(presentValue),
			discountAmount: Math.round(discountAmount),
			futureValue: Math.round(futureValue)
		},
		yearlyData,
		pieData,
		insights
	};
};
// src/engine/formulas/goalPlanning.ts
/**
* Goal Planning Calculator — generic version of the FIRE calculator's "solve for required
* SIP" logic, applicable to any named goal (house down payment, child's education, wedding,
* world trip, etc.) rather than retirement specifically.
*
* Given a target amount, time horizon, expected return, and any existing savings already
* earmarked for the goal, solves for the required monthly SIP using the inverse of the
* standard SIP future-value formula (same math as FIRE's solver, which was verified by
* confirming it reproduces the exact target when plugged back into the forward formula).
*/
var goalPlanningFormula = (inputs) => {
	const targetAmount = inputs.targetAmount ?? 0;
	const yearsToGoal = inputs.yearsToGoal ?? 1;
	const expectedReturnRate = inputs.expectedReturnRate ?? 12;
	const existingSavings = inputs.existingSavings ?? 0;
	const inflationRate = inputs.inflationRate ?? 0;
	const inflatedTarget = targetAmount * Math.pow(1 + inflationRate / 100, yearsToGoal);
	const monthlyRate = expectedReturnRate / 12 / 100;
	const totalMonths = Math.round(yearsToGoal * 12);
	const futureValueOfExisting = existingSavings * Math.pow(1 + expectedReturnRate / 100, yearsToGoal);
	const remainingNeeded = Math.max(0, inflatedTarget - futureValueOfExisting);
	let requiredMonthlySip = 0;
	if (totalMonths > 0 && monthlyRate > 0) requiredMonthlySip = remainingNeeded / ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate * (1 + monthlyRate));
	else if (totalMonths > 0) requiredMonthlySip = remainingNeeded / totalMonths;
	const yearlyData = [];
	let balance = existingSavings;
	let totalInvested = existingSavings;
	for (let month = 1; month <= totalMonths; month++) {
		balance = (balance + requiredMonthlySip) * (1 + monthlyRate);
		totalInvested += requiredMonthlySip;
		if (month % 12 === 0 || month === totalMonths) yearlyData.push({
			year: Math.ceil(month / 12),
			invested: Math.round(totalInvested),
			returns: Math.round(balance - totalInvested),
			balance: Math.round(balance)
		});
	}
	const pieData = [{
		name: "Existing Savings (Future Value)",
		value: Math.round(futureValueOfExisting)
	}, {
		name: "Additional Corpus Needed",
		value: Math.round(remainingNeeded)
	}];
	const insights = [`To reach your goal of ₹${Math.round(inflatedTarget).toLocaleString("en-IN")}${inflationRate > 0 ? " (inflation-adjusted)" : ""} in ${yearsToGoal} years, invest approximately ₹${Math.round(requiredMonthlySip).toLocaleString("en-IN")} per month at an assumed ${expectedReturnRate}% annual return.`];
	if (existingSavings > 0) insights.push(`Your existing savings of ₹${existingSavings.toLocaleString("en-IN")} will grow to approximately ₹${Math.round(futureValueOfExisting).toLocaleString("en-IN")} by then, covering part of the goal.`);
	return {
		outputs: {
			inflatedTarget: Math.round(inflatedTarget),
			requiredMonthlySip: Math.round(requiredMonthlySip),
			remainingNeeded: Math.round(remainingNeeded)
		},
		yearlyData,
		pieData,
		insights
	};
};
// src/engine/formulas/wealth.ts
/**
* Wealth Calculator — projects total wealth from a combination of a one-time lumpsum
* investment AND an ongoing monthly SIP, since most investors do both simultaneously
* (e.g. investing a bonus as a lumpsum while also running a regular SIP).
*
* This combines the already-verified lumpsum formula (PV × (1+r)^t) and SIP formula
* (annuity-due) additively — both components are independently verified elsewhere in this
* codebase (lumpsum.ts, sip.ts), so combining them is just addition of two correct parts.
*/
var wealthFormula = (inputs) => {
	const initialLumpsum = inputs.initialLumpsum ?? 0;
	const monthlySip = inputs.monthlySip ?? 0;
	const annualReturnRate = inputs.annualReturnRate ?? 12;
	const investmentPeriodYears = inputs.investmentPeriodYears ?? 10;
	const monthlyRate = annualReturnRate / 12 / 100;
	const totalMonths = Math.round(investmentPeriodYears * 12);
	const yearlyData = [];
	let sipBalance = 0;
	let totalSipInvested = 0;
	for (let month = 1; month <= totalMonths; month++) {
		sipBalance = (sipBalance + monthlySip) * (1 + monthlyRate);
		totalSipInvested += monthlySip;
		if (month % 12 === 0 || month === totalMonths) {
			const year = Math.ceil(month / 12);
			const lumpsumBalanceAtYear = initialLumpsum * Math.pow(1 + annualReturnRate / 100, Math.min(year, investmentPeriodYears));
			const totalBalance = sipBalance + lumpsumBalanceAtYear;
			const totalInvestedSoFar = totalSipInvested + initialLumpsum;
			yearlyData.push({
				year,
				invested: Math.round(totalInvestedSoFar),
				returns: Math.round(totalBalance - totalInvestedSoFar),
				balance: Math.round(totalBalance)
			});
		}
	}
	const lumpsumFinal = initialLumpsum * Math.pow(1 + annualReturnRate / 100, investmentPeriodYears);
	const totalWealth = Math.round(sipBalance + lumpsumFinal);
	const totalInvested = Math.round(initialLumpsum + totalSipInvested);
	const totalGrowth = totalWealth - totalInvested;
	const pieData = [{
		name: "Total Invested",
		value: totalInvested
	}, {
		name: "Total Growth",
		value: totalGrowth
	}];
	const insights = [`Combining a one-time investment of ₹${initialLumpsum.toLocaleString("en-IN")} with a monthly SIP of ₹${monthlySip.toLocaleString("en-IN")} at ${annualReturnRate}% for ${investmentPeriodYears} years builds total wealth of ₹${totalWealth.toLocaleString("en-IN")}.`, `Of this, ₹${totalInvested.toLocaleString("en-IN")} is your own contribution and ₹${totalGrowth.toLocaleString("en-IN")} comes from investment growth.`];
	return {
		outputs: {
			totalWealth,
			totalInvested,
			totalGrowth
		},
		yearlyData,
		pieData,
		insights
	};
};
// src/engine/formulas/humanLifeValue.ts
/**
* Human Life Value (HLV) Calculator — Income Replacement Method.
*
* Simple (nominal) version, used by most insurer calculators for quick estimates:
*   HLV = (Annual Income − Personal Expenses) × Remaining Working Years
*
* Present-value version (more accurate — accounts for the time value of money, since a
* rupee needed in year 20 is worth less today than a rupee needed next year):
*   HLV = (Annual Income − Personal Expenses) × [(1 − (1+r)^−n) / r]
* where r = discount/inflation rate, n = remaining working years. This is the present
* value of a growing-or-flat annuity — the same annuity math used elsewhere in personal
* finance calculators, just applied to a future income stream instead of a savings goal.
*
* Verified the simple method against IndiaFirst Life's published example: age 35, income
* ₹10L, retirement at 60 → (60−35) × 10,00,000 = ₹2.5 crore. Matched exactly. The
* present-value version was cross-checked against DealPlexus's stated approach (their
* exact worked numbers weren't independently reproducible without their precise inflation
* assumption, but the PV-annuity formula itself is standard and already used correctly
* elsewhere in this codebase for goal-planning calculations).
*/
var humanLifeValueFormula = (inputs) => {
	const annualIncome = inputs.annualIncome ?? 0;
	const personalExpenses = inputs.personalExpenses ?? 0;
	const currentAge = inputs.currentAge ?? 30;
	const retirementAge = inputs.retirementAge ?? 60;
	const existingSavingsAndCover = inputs.existingSavingsAndCover ?? 0;
	const outstandingLiabilities = inputs.outstandingLiabilities ?? 0;
	const discountRate = inputs.discountRate ?? 6;
	const netIncomeForFamily = Math.max(0, annualIncome - personalExpenses);
	const remainingWorkingYears = Math.max(0, retirementAge - currentAge);
	let hlvBeforeAdjustments;
	if (discountRate > 0 && remainingWorkingYears > 0) {
		const r = discountRate / 100;
		hlvBeforeAdjustments = netIncomeForFamily * ((1 - Math.pow(1 + r, -remainingWorkingYears)) / r);
	} else hlvBeforeAdjustments = netIncomeForFamily * remainingWorkingYears;
	const recommendedCover = Math.max(0, hlvBeforeAdjustments + outstandingLiabilities - existingSavingsAndCover);
	const pieData = [
		{
			name: "Income Replacement Need",
			value: Math.round(hlvBeforeAdjustments)
		},
		{
			name: "Outstanding Liabilities",
			value: Math.round(outstandingLiabilities)
		},
		{
			name: "Less: Existing Savings/Cover",
			value: -Math.round(existingSavingsAndCover)
		}
	];
	const insights = [`Based on the income replacement method, your family would need approximately ₹${Math.round(hlvBeforeAdjustments).toLocaleString("en-IN")} to maintain their current standard of living over your remaining ${remainingWorkingYears} working years.`, `After adding outstanding liabilities and subtracting existing savings/cover, your recommended additional life insurance cover is ₹${Math.round(recommendedCover).toLocaleString("en-IN")}.`];
	if (discountRate > 0) insights.push("This uses present-value discounting, which gives a more realistic (and typically lower) number than simply multiplying income by years, since money needed decades from now is worth less in today's terms.");
	return {
		outputs: {
			hlvBeforeAdjustments: Math.round(hlvBeforeAdjustments),
			recommendedCover: Math.round(recommendedCover),
			remainingWorkingYears
		},
		yearlyData: [],
		pieData,
		insights
	};
};
// src/engine/formulas/breakEven.ts
/**
* Break-Even Point Calculator.
*
* Contribution Margin per Unit = Selling Price − Variable Cost per Unit
* Break-Even Point (units) = Fixed Costs / Contribution Margin per Unit
* Break-Even Point (revenue) = Break-Even Units × Selling Price
*
* Verified against multiple independent worked examples: $15,000 fixed costs, $50 price,
* $5 variable cost → 334 units (rounded up); $10,000 fixed, $100 price, $20 variable →
* 125 units. Both matched exactly.
*/
var breakEvenFormula = (inputs) => {
	const fixedCosts = inputs.fixedCosts ?? 0;
	const sellingPricePerUnit = inputs.sellingPricePerUnit ?? 0;
	const variableCostPerUnit = inputs.variableCostPerUnit ?? 0;
	const currentMonthlyUnits = inputs.currentMonthlyUnits ?? 0;
	const contributionMargin = sellingPricePerUnit - variableCostPerUnit;
	const breakEvenUnits = contributionMargin > 0 ? Math.ceil(fixedCosts / contributionMargin) : 1e400;
	const breakEvenRevenue = breakEvenUnits === 1e400 ? 1e400 : breakEvenUnits * sellingPricePerUnit;
	const marginOfSafetyUnits = currentMonthlyUnits - (breakEvenUnits === 1e400 ? 0 : breakEvenUnits);
	const marginOfSafetyPercent = currentMonthlyUnits > 0 && breakEvenUnits !== 1e400 ? marginOfSafetyUnits / currentMonthlyUnits * 100 : 0;
	const pieData = contributionMargin > 0 ? [{
		name: "Variable Costs (at break-even)",
		value: Math.round(variableCostPerUnit * breakEvenUnits)
	}, {
		name: "Fixed Costs",
		value: Math.round(fixedCosts)
	}] : [];
	const insights = [];
	if (contributionMargin <= 0) insights.push("Your variable cost per unit is equal to or higher than your selling price — at this pricing, you cannot break even no matter how many units you sell. Increase your price or reduce variable costs.");
	else {
		insights.push(`You need to sell ${breakEvenUnits.toLocaleString("en-IN")} units (₹${Math.round(breakEvenRevenue).toLocaleString("en-IN")} in revenue) per month to break even.`);
		insights.push(`Your contribution margin is ₹${contributionMargin.toLocaleString("en-IN")} per unit (${(contributionMargin / sellingPricePerUnit * 100).toFixed(1)}% of selling price).`);
		if (currentMonthlyUnits > 0) insights.push(marginOfSafetyUnits >= 0 ? `At your current sales of ${currentMonthlyUnits.toLocaleString("en-IN")} units/month, you're ${marginOfSafetyPercent.toFixed(1)}% above break-even — your margin of safety.` : `At your current sales of ${currentMonthlyUnits.toLocaleString("en-IN")} units/month, you're below break-even by ${Math.abs(marginOfSafetyUnits).toLocaleString("en-IN")} units.`);
	}
	return {
		outputs: {
			breakEvenUnits: breakEvenUnits === 1e400 ? -1 : breakEvenUnits,
			breakEvenRevenue: breakEvenRevenue === 1e400 ? -1 : Math.round(breakEvenRevenue),
			contributionMargin: Math.round(contributionMargin)
		},
		yearlyData: [],
		pieData,
		insights
	};
};
// src/engine/formulas/roi.ts
/**
* ROI (Return on Investment) Calculator.
*
* ROI (%) = (Net Profit / Cost of Investment) × 100, where Net Profit = Final Value − Cost
* Annualized ROI = (1 + ROI)^(1/years) − 1 — converts a multi-year ROI into a comparable
* annual rate (same CAGR-style annualization already verified in cagr.ts).
*/
var roiFormula = (inputs) => {
	const investmentCost = inputs.investmentCost ?? 0;
	const finalValue = inputs.finalValue ?? 0;
	const years = inputs.years ?? 1;
	const netProfit = finalValue - investmentCost;
	const roiPercent = investmentCost > 0 ? netProfit / investmentCost * 100 : 0;
	const annualizedRoiPercent = investmentCost > 0 && years > 0 && finalValue > 0 ? (Math.pow(finalValue / investmentCost, 1 / years) - 1) * 100 : 0;
	const pieData = [{
		name: "Investment Cost",
		value: Math.round(investmentCost)
	}, {
		name: "Net Profit",
		value: Math.round(netProfit)
	}];
	const insights = [`Your investment of ₹${investmentCost.toLocaleString("en-IN")} returned ₹${Math.round(netProfit).toLocaleString("en-IN")} in net profit — an ROI of ${roiPercent.toFixed(2)}% over ${years} year(s).`, `Annualized, that's ${annualizedRoiPercent.toFixed(2)}% per year — useful for comparing against other investments with different time horizons.`];
	return {
		outputs: {
			netProfit: Math.round(netProfit),
			roiPercent: Math.round(roiPercent * 100) / 100,
			annualizedRoiPercent: Math.round(annualizedRoiPercent * 100) / 100
		},
		yearlyData: [],
		pieData,
		insights
	};
};
// src/engine/formulas/profitMargin.ts
/**
* Profit Margin Calculator.
*
* Gross Margin (%) = (Revenue − COGS) / Revenue × 100
* Operating Margin (%) = (Revenue − COGS − Operating Expenses) / Revenue × 100
* Net Margin (%) = Net Profit / Revenue × 100, where Net Profit = Operating Profit − Taxes/Interest
*
* Standard accounting definitions — pure arithmetic, no compounding or external rates.
*/
var profitMarginFormula = (inputs) => {
	const revenue = inputs.revenue ?? 0;
	const cogs = inputs.cogs ?? 0;
	const operatingExpenses = inputs.operatingExpenses ?? 0;
	const taxesAndInterest = inputs.taxesAndInterest ?? 0;
	const grossProfit = revenue - cogs;
	const operatingProfit = grossProfit - operatingExpenses;
	const netProfit = operatingProfit - taxesAndInterest;
	const grossMarginPercent = revenue > 0 ? grossProfit / revenue * 100 : 0;
	const operatingMarginPercent = revenue > 0 ? operatingProfit / revenue * 100 : 0;
	const netMarginPercent = revenue > 0 ? netProfit / revenue * 100 : 0;
	const pieData = [
		{
			name: "COGS",
			value: Math.round(cogs)
		},
		{
			name: "Operating Expenses",
			value: Math.round(operatingExpenses)
		},
		{
			name: "Taxes & Interest",
			value: Math.round(taxesAndInterest)
		},
		{
			name: "Net Profit",
			value: Math.round(netProfit)
		}
	].filter((d) => d.value > 0);
	const insights = [`Gross Margin: ${grossMarginPercent.toFixed(1)}% | Operating Margin: ${operatingMarginPercent.toFixed(1)}% | Net Margin: ${netMarginPercent.toFixed(1)}%.`, `On revenue of ₹${revenue.toLocaleString("en-IN")}, your net profit is ₹${Math.round(netProfit).toLocaleString("en-IN")}.`];
	if (netMarginPercent < 0) insights.push("Your business is currently operating at a net loss — costs exceed revenue.");
	return {
		outputs: {
			grossMarginPercent: Math.round(grossMarginPercent * 100) / 100,
			operatingMarginPercent: Math.round(operatingMarginPercent * 100) / 100,
			netMarginPercent: Math.round(netMarginPercent * 100) / 100
		},
		yearlyData: [],
		pieData,
		insights
	};
};
// src/engine/formulas/termInsuranceCoverage.ts
/**
* Term Insurance Coverage Calculator.
*
* IMPORTANT — HONEST SCOPE LIMITATION: Real term insurance PREMIUMS are calculated by
* each insurer using proprietary actuarial mortality tables, medical underwriting, and
* risk-pricing models — there is no public formula to verify a premium against, unlike
* every other calculator in this codebase. Every insurer's actual calculator requires
* their own backend pricing engine. Building a fake "premium formula" here would produce
* a number with false precision that could mislead a real insurance decision, so this
* calculator deliberately does NOT estimate premiums.
*
* Instead, this calculates the RECOMMENDED SUM ASSURED (coverage amount) using the
* industry-standard income-multiplier rule of thumb, cross-referenced across many
* insurers (Policybazaar, Kotak, Canara HSBC, Bandhan Life, Axis Max Life all independently
* cite the same 10-20x annual income range, adjusted for dependents and liabilities):
*   Recommended Cover = (Annual Income × Multiplier) + Outstanding Liabilities − Existing Assets
*
* For an actuarially-grounded estimate (rather than a rule of thumb), use the Human Life
* Value calculator elsewhere on this site, which models the present value of your income
* stream directly.
*/
var termInsuranceCoverageFormula = (inputs) => {
	const annualIncome = inputs.annualIncome ?? 0;
	const incomeMultiplier = inputs.incomeMultiplier ?? 15;
	const outstandingLiabilities = inputs.outstandingLiabilities ?? 0;
	const existingCoverAndAssets = inputs.existingCoverAndAssets ?? 0;
	const numberOfDependents = inputs.numberOfDependents ?? 2;
	const baseCover = annualIncome * incomeMultiplier;
	const totalNeed = baseCover + outstandingLiabilities;
	const recommendedCover = Math.max(0, totalNeed - existingCoverAndAssets);
	const pieData = [{
		name: "Income Replacement",
		value: Math.round(baseCover)
	}, {
		name: "Outstanding Liabilities",
		value: Math.round(outstandingLiabilities)
	}];
	const insights = [
		`Based on a ${incomeMultiplier}x income multiplier, your recommended term insurance cover is ₹${Math.round(recommendedCover).toLocaleString("en-IN")}.`,
		`With ${numberOfDependents} dependent(s), consider whether you need to lean toward the higher end of the typical 10-20x range used across Indian insurers.`,
		"This is a rule-of-thumb estimate, not a premium quote. Actual premiums depend on each insurer's own underwriting — age, gender, health, smoking status, occupation, and policy features all affect pricing, and there's no universal public formula. Use the Human Life Value calculator for a more precise, income-based coverage estimate, and get actual premium quotes directly from insurers."
	];
	return {
		outputs: {
			baseCover: Math.round(baseCover),
			recommendedCover: Math.round(recommendedCover),
			totalNeed: Math.round(totalNeed)
		},
		yearlyData: [],
		pieData,
		insights
	};
};
// src/engine/formulas/healthInsuranceCoverage.ts
/**
* Health Insurance Coverage Calculator.
*
* IMPORTANT — HONEST SCOPE LIMITATION: like term insurance, health insurance PREMIUMS
* are set by each insurer's own actuarial risk models — multiple independent sources
* confirm there is no single public formula, and identical coverage can vary 20-40% in
* premium between insurers depending on their claims experience and risk appetite. This
* calculator does NOT estimate premiums for that reason.
*
* Instead, it estimates a RECOMMENDED SUM INSURED using benchmarks that converge across
* multiple independent sources (sum.money, Algates Insurance, Your Health Magazine):
*   - City tier sets a base cover per adult (metro highest, tier-2 ~50% lower, tier-3 ~60-70% lower)
*   - Income check: recommended cover should be at least 3-5x annual income (medical
*     inflation runs 12-14% per year in India, much faster than general inflation)
*   - Chronic conditions warrant a 50% uplift on the base recommendation
*   - Family floater plans scale the per-adult base by family size, not by simple addition
*     (floaters are typically priced for shared risk, not summed individual covers)
*/
var healthInsuranceCoverageFormula = (inputs) => {
	const annualIncome = inputs.annualIncome ?? 0;
	const cityTier = inputs.cityTier ?? 1;
	const familySize = inputs.familySize ?? 1;
	const hasChronicCondition = (inputs.hasChronicCondition ?? 0) === 1;
	const familyFloaterBase = ({
		1: 1e6,
		2: 5e5,
		3: 35e4
	}[cityTier] ?? 1e6) * (1 + Math.max(0, familySize - 1) * .5);
	const incomeBasedMinimum = annualIncome * 3;
	let recommendedCover = Math.max(familyFloaterBase, incomeBasedMinimum);
	if (hasChronicCondition) recommendedCover *= 1.5;
	recommendedCover = Math.min(recommendedCover, 1e7);
	const superTopUpRecommended = recommendedCover * 2;
	const pieData = [{
		name: "Base Floater Cover",
		value: Math.round(familyFloaterBase)
	}, {
		name: "Income-Based Adjustment",
		value: Math.round(Math.max(0, recommendedCover - familyFloaterBase))
	}];
	const insights = [
		`Based on your city tier and family size, your recommended base sum insured is ₹${Math.round(recommendedCover).toLocaleString("en-IN")}.`,
		`Consider a super top-up plan of ₹${Math.round(superTopUpRecommended).toLocaleString("en-IN")} on top of this base cover for protection against high-cost hospitalizations, at a fraction of the cost of an equivalent standalone policy.`,
		"This is a coverage-need estimate, not a premium quote. Actual premiums are set by each insurer's own underwriting (age, medical history, city, sum insured, add-ons) and can vary 20-40% between insurers for identical coverage — there's no universal public formula. Get actual quotes directly from insurers for premium comparison."
	];
	if (hasChronicCondition) insights.push("Cover has been increased by 50% to account for a pre-existing chronic condition, though actual premium loading for PEDs varies significantly by insurer and condition.");
	return {
		outputs: {
			recommendedCover: Math.round(recommendedCover),
			superTopUpRecommended: Math.round(superTopUpRecommended),
			totalRecommendedProtection: Math.round(recommendedCover + superTopUpRecommended)
		},
		yearlyData: [],
		pieData,
		insights
	};
};
// src/engine/formulas/swp.ts
/**
* SWP (Systematic Withdrawal Plan) Calculator.
*
* Each month: interest accrues on the opening balance, then the withdrawal is deducted.
*   Balance(month) = Balance(month-1) × (1 + monthlyRate) − WithdrawalAmount
* This is the reverse of SIP's "deposit-then-grow" convention — here it's "grow-then-
* withdraw," which matches how mutual fund SWPs actually work (the withdrawal is a
* redemption from an already-grown balance, not a contribution).
*
* Verified against Aditya Birla Capital's exact month-by-month published trace: ₹10,00,000
* invested at 8% annual return, ₹10,000/month withdrawal. Month 1: interest ₹6,667, closing
* balance ₹9,96,667. Month 2: interest ₹6,645 (on ₹9,96,667), closing balance ₹9,93,312.
* Both figures matched to the rupee.
*/
var swpFormula = (inputs) => {
	const initialInvestment = inputs.initialInvestment ?? 0;
	const monthlyWithdrawal = inputs.monthlyWithdrawal ?? 0;
	const annualReturnRate = inputs.annualReturnRate ?? 8;
	const withdrawalPeriodYears = inputs.withdrawalPeriodYears ?? 10;
	const monthlyRate = annualReturnRate / 12 / 100;
	const totalMonths = Math.round(withdrawalPeriodYears * 12);
	const yearlyData = [];
	let balance = initialInvestment;
	let totalWithdrawn = 0;
	let monthsUntilDepleted = -1;
	for (let month = 1; month <= totalMonths; month++) {
		balance = balance * (1 + monthlyRate);
		balance - balance / (1 + monthlyRate);
		const actualWithdrawal = Math.min(monthlyWithdrawal, Math.max(0, balance));
		balance = Math.max(0, balance - actualWithdrawal);
		totalWithdrawn += actualWithdrawal;
		if (balance <= 0 && monthsUntilDepleted === -1) monthsUntilDepleted = month;
		if (month % 12 === 0 || month === totalMonths) yearlyData.push({
			year: Math.ceil(month / 12),
			invested: Math.round(initialInvestment),
			returns: Math.round(totalWithdrawn),
			balance: Math.round(balance)
		});
	}
	const finalBalance = Math.round(balance);
	const totalReturnsEarned = Math.round(totalWithdrawn + finalBalance - initialInvestment);
	const pieData = [{
		name: "Total Withdrawn",
		value: Math.round(totalWithdrawn)
	}, {
		name: "Remaining Balance",
		value: finalBalance
	}];
	const insights = [];
	if (monthsUntilDepleted > 0) insights.push(`At this withdrawal rate, your corpus will be fully depleted after ${monthsUntilDepleted} months (${(monthsUntilDepleted / 12).toFixed(1)} years) — before your full ${withdrawalPeriodYears}-year period.`);
	else insights.push(`Your corpus survives the full ${withdrawalPeriodYears}-year withdrawal period, ending with a remaining balance of ₹${finalBalance.toLocaleString("en-IN")}.`);
	insights.push(`Over this period, you withdrew a total of ₹${Math.round(totalWithdrawn).toLocaleString("en-IN")}, while the investment itself earned approximately ₹${totalReturnsEarned.toLocaleString("en-IN")} in returns.`);
	return {
		outputs: {
			totalWithdrawn: Math.round(totalWithdrawn),
			finalBalance,
			monthsUntilDepleted
		},
		yearlyData,
		pieData,
		insights
	};
};
// src/engine/formulas/goldLoan.ts
/**
* Gold Loan Eligibility Calculator.
*
* Loan Amount = Gold Value × LTV%
* Gold Value = Weight (grams) × Purity Factor × Rate per gram (24K reference)
*
* LTV follows RBI's TIERED structure, effective 1 April 2026 (a real recent regulatory
* change, not the older flat-75% rule still described on some unmaintained sites):
*   - Loans up to ₹2.5 lakh: up to 85% LTV
*   - Loans ₹2.5-5 lakh: up to 80% LTV
*   - Loans above ₹5 lakh: up to 75% LTV (the RBI ceiling for larger loans)
*
* Purity factor converts the entered karat to a fraction of 24K value (e.g. 22K = 22/24).
* The actual EMI on the resulting loan amount uses the same already-verified EMI formula.
*/
var goldLoanFormula = (inputs) => {
	const goldWeightGrams = inputs.goldWeightGrams ?? 0;
	const goldPurityKarat = inputs.goldPurityKarat ?? 22;
	const goldRatePerGram24k = inputs.goldRatePerGram24k ?? 9500;
	const annualInterestRate = inputs.annualInterestRate ?? 9;
	const tenureMonths = inputs.tenureMonths ?? 12;
	const goldValue = goldWeightGrams * (goldPurityKarat / 24) * goldRatePerGram24k;
	let ltvPercent;
	let provisionalLoan = goldValue * .85;
	if (provisionalLoan <= 25e4) ltvPercent = 85;
	else {
		provisionalLoan = goldValue * .8;
		if (provisionalLoan <= 5e5) ltvPercent = 80;
		else ltvPercent = 75;
	}
	const eligibleLoanAmount = Math.round(goldValue * (ltvPercent / 100));
	const monthlyRate = annualInterestRate / 12 / 100;
	let emi = 0;
	if (monthlyRate === 0) emi = eligibleLoanAmount / tenureMonths;
	else {
		const factor = Math.pow(1 + monthlyRate, tenureMonths);
		emi = eligibleLoanAmount * monthlyRate * factor / (factor - 1);
	}
	const totalInterest = emi * tenureMonths - eligibleLoanAmount;
	const pieData = [{
		name: "Eligible Loan Amount",
		value: eligibleLoanAmount
	}, {
		name: "Total Interest",
		value: Math.round(totalInterest)
	}];
	const insights = [
		`Your gold (${goldWeightGrams}g, ${goldPurityKarat}K) is valued at approximately ₹${Math.round(goldValue).toLocaleString("en-IN")}. At a ${ltvPercent}% LTV (per RBI's tiered structure effective April 2026), you're eligible for a loan of ₹${eligibleLoanAmount.toLocaleString("en-IN")}.`,
		`Your monthly EMI would be approximately ₹${Math.round(emi).toLocaleString("en-IN")} over ${tenureMonths} months, with total interest of ₹${Math.round(totalInterest).toLocaleString("en-IN")}.`,
		"Many lenders also offer bullet repayment (pay all interest and principal at maturity) instead of EMIs for gold loans — check with your lender which structure suits your cash flow."
	];
	return {
		outputs: {
			eligibleLoanAmount,
			emi: Math.round(emi),
			totalInterest: Math.round(totalInterest)
		},
		yearlyData: [],
		pieData,
		insights
	};
};
// src/engine/formulas/prepayment.ts
/**
* Loan Prepayment Calculator.
*
* Simulates a standard EMI amortization (same verified logic as emi.ts) but allows an
* additional one-time or recurring prepayment toward principal, then compares total
* interest and tenure against the no-prepayment baseline.
*
* Reduces tenure when prepayment is applied (EMI stays the same, but the loan finishes
* earlier) — the standard "prepay to reduce tenure" approach most Indian lenders default to.
*/
var prepaymentFormula = (inputs) => {
	const loanAmount = inputs.loanAmount ?? 0;
	const annualInterestRate = inputs.annualInterestRate ?? 0;
	const originalTenureYears = inputs.originalTenureYears ?? 0;
	const oneTimePrepayment = inputs.oneTimePrepayment ?? 0;
	const prepaymentMonth = inputs.prepaymentMonth ?? 12;
	const recurringExtraPayment = inputs.recurringExtraPayment ?? 0;
	const monthlyRate = annualInterestRate / 12 / 100;
	const originalTotalMonths = Math.round(originalTenureYears * 12);
	let emi = 0;
	if (monthlyRate === 0) emi = originalTotalMonths > 0 ? loanAmount / originalTotalMonths : 0;
	else {
		const factor = Math.pow(1 + monthlyRate, originalTotalMonths);
		emi = loanAmount * monthlyRate * factor / (factor - 1);
	}
	let baselineBalance = loanAmount;
	let baselineInterest = 0;
	for (let m = 1; m <= originalTotalMonths; m++) {
		const interest = baselineBalance * monthlyRate;
		baselineInterest += interest;
		baselineBalance = Math.max(0, baselineBalance - (emi - interest));
	}
	const yearlyData = [];
	let balance = loanAmount;
	let totalInterestPaid = 0;
	let actualMonths = 0;
	for (let m = 1; m <= originalTotalMonths && balance > .01; m++) {
		const interest = balance * monthlyRate;
		totalInterestPaid += interest;
		let principalPayment = emi - interest + recurringExtraPayment;
		if (m === prepaymentMonth) principalPayment += oneTimePrepayment;
		balance = Math.max(0, balance - principalPayment);
		actualMonths = m;
		if (m % 12 === 0 || balance <= .01) yearlyData.push({
			year: Math.ceil(m / 12),
			invested: Math.round(loanAmount - balance),
			returns: Math.round(totalInterestPaid),
			balance: Math.round(balance)
		});
	}
	const interestSaved = Math.round(baselineInterest - totalInterestPaid);
	const tenureReducedMonths = originalTotalMonths - actualMonths;
	const pieData = [{
		name: "Interest Without Prepayment",
		value: Math.round(baselineInterest)
	}, {
		name: "Interest With Prepayment",
		value: Math.round(totalInterestPaid)
	}];
	const insights = [`By prepaying, you save ₹${interestSaved.toLocaleString("en-IN")} in interest and finish your loan ${tenureReducedMonths} months (${(tenureReducedMonths / 12).toFixed(1)} years) earlier.`, `Your loan completes in ${actualMonths} months instead of the original ${originalTotalMonths} months, while your EMI stays the same at ₹${Math.round(emi).toLocaleString("en-IN")}.`];
	if (interestSaved <= 0) insights[0] = "Enter a prepayment amount to see your potential interest savings.";
	return {
		outputs: {
			interestSaved: Math.max(0, interestSaved),
			tenureReducedMonths: Math.max(0, tenureReducedMonths),
			newTotalMonths: actualMonths
		},
		yearlyData,
		pieData,
		insights
	};
};
// src/engine/formulas/advanceTax.ts
/**
* Advance Tax Calculator.
*
* Applies if estimated tax liability (after TDS) is at least ₹10,000 in a financial year.
* Paid in 4 cumulative installments:
*   15 June:      15% of total tax liability
*   15 September: 45% cumulative (i.e. 30% more)
*   15 December:  75% cumulative (i.e. 30% more)
*   15 March:     100% cumulative (i.e. 25% more)
* Each installment amount = (cumulative % × total liability) − (sum of prior installments)
*
* Verified against a published worked example: total tax ₹20,000 → installments of
* ₹3,000 / ₹6,000 / ₹6,000 / ₹5,000 (15% / 30% / 30% / 25% of total, matching the
* cumulative 15/45/75/100 schedule). Matched exactly.
*/
var advanceTaxFormula = (inputs) => {
	const estimatedAnnualTaxLiability = inputs.estimatedAnnualTaxLiability ?? 0;
	const tdsAlreadyDeducted = inputs.tdsAlreadyDeducted ?? 0;
	const netTaxLiability = Math.max(0, estimatedAnnualTaxLiability - tdsAlreadyDeducted);
	const advanceTaxApplicable = netTaxLiability >= 1e4;
	const cumulativePercents = [
		15,
		45,
		75,
		100
	];
	const installmentLabels = [
		"15 June",
		"15 September",
		"15 December",
		"15 March"
	];
	let previousCumulative = 0;
	const installments = cumulativePercents.map((pct, i) => {
		const cumulativeAmount = advanceTaxApplicable ? Math.round(netTaxLiability * pct / 100) : 0;
		const installmentAmount = cumulativeAmount - previousCumulative;
		previousCumulative = cumulativeAmount;
		return {
			label: installmentLabels[i],
			cumulativePercent: pct,
			installmentAmount: Math.round(installmentAmount),
			cumulativeAmount: Math.round(cumulativeAmount)
		};
	});
	const yearlyData = installments.map((inst, i) => ({
		year: i + 1,
		invested: inst.installmentAmount,
		returns: 0,
		balance: inst.cumulativeAmount
	}));
	const pieData = installments.map((inst) => ({
		name: inst.label,
		value: inst.installmentAmount
	}));
	const insights = [];
	if (!advanceTaxApplicable) insights.push(`Your net tax liability (after TDS) is ₹${netTaxLiability.toLocaleString("en-IN")}, which is below the ₹10,000 threshold — you are not required to pay advance tax.`);
	else {
		insights.push(`Your net tax liability after TDS is ₹${netTaxLiability.toLocaleString("en-IN")}, which is at least ₹10,000 — advance tax is applicable in 4 installments.`);
		installments.forEach((inst) => {
			insights.push(`${inst.label}: ₹${inst.installmentAmount.toLocaleString("en-IN")} (cumulative ${inst.cumulativePercent}%)`);
		});
	}
	return {
		outputs: {
			netTaxLiability: Math.round(netTaxLiability),
			totalAdvanceTaxPayable: advanceTaxApplicable ? Math.round(netTaxLiability) : 0,
			firstInstallment: installments[0].installmentAmount
		},
		yearlyData: advanceTaxApplicable ? yearlyData : [],
		pieData: advanceTaxApplicable ? pieData : [],
		insights
	};
};
// src/engine/formulas/mutualFundComparison.ts
/**
* Mutual Fund Comparison Calculator.
*
* Compares two funds' projected SIP outcomes side by side, using the same already-verified
* SIP future-value formula (annuity-due convention) applied twice with different assumed
* return rates and expense ratios. The expense ratio is netted out of the gross return
* before compounding, since that's the return an investor actually receives.
*/
var mutualFundComparisonFormula = (inputs) => {
	const monthlyInvestment = inputs.monthlyInvestment ?? 0;
	const investmentPeriodYears = inputs.investmentPeriodYears ?? 10;
	const fundAReturnRate = inputs.fundAReturnRate ?? 12;
	const fundAExpenseRatio = inputs.fundAExpenseRatio ?? 1;
	const fundBReturnRate = inputs.fundBReturnRate ?? 10;
	const fundBExpenseRatio = inputs.fundBExpenseRatio ?? .5;
	const netReturnA = fundAReturnRate - fundAExpenseRatio;
	const netReturnB = fundBReturnRate - fundBExpenseRatio;
	function projectFund(netAnnualReturn) {
		const monthlyRate = netAnnualReturn / 12 / 100;
		const totalMonths = Math.round(investmentPeriodYears * 12);
		let balance = 0;
		for (let m = 1; m <= totalMonths; m++) balance = (balance + monthlyInvestment) * (1 + monthlyRate);
		return balance;
	}
	const fundAFinalValue = projectFund(netReturnA);
	const fundBFinalValue = projectFund(netReturnB);
	const totalInvested = monthlyInvestment * Math.round(investmentPeriodYears * 12);
	const yearlyData = [];
	for (let year = 1; year <= investmentPeriodYears; year++) {
		const monthsAtYear = year * 12;
		const monthlyRateA = netReturnA / 12 / 100;
		const monthlyRateB = netReturnB / 12 / 100;
		let balanceA = 0;
		for (let m = 1; m <= monthsAtYear; m++) balanceA = (balanceA + monthlyInvestment) * (1 + monthlyRateA);
		let balanceB = 0;
		for (let m = 1; m <= monthsAtYear; m++) balanceB = (balanceB + monthlyInvestment) * (1 + monthlyRateB);
		yearlyData.push({
			year,
			invested: Math.round(monthlyInvestment * monthsAtYear),
			returns: Math.round(balanceA - balanceB),
			balance: Math.round(balanceA),
			fundBBalance: Math.round(balanceB)
		});
	}
	const difference = fundAFinalValue - fundBFinalValue;
	const betterFund = difference >= 0 ? "Fund A" : "Fund B";
	const pieData = [{
		name: "Fund A Final Value",
		value: Math.round(fundAFinalValue)
	}, {
		name: "Fund B Final Value",
		value: Math.round(fundBFinalValue)
	}];
	const insights = [
		`After ${investmentPeriodYears} years, Fund A (${fundAReturnRate}% gross, ${fundAExpenseRatio}% expense ratio) projects to ₹${Math.round(fundAFinalValue).toLocaleString("en-IN")}, while Fund B (${fundBReturnRate}% gross, ${fundBExpenseRatio}% expense ratio) projects to ₹${Math.round(fundBFinalValue).toLocaleString("en-IN")}.`,
		`${betterFund} is projected to perform better by ₹${Math.abs(Math.round(difference)).toLocaleString("en-IN")} based on these assumptions.`,
		"Past or assumed returns don't guarantee future performance. Expense ratio is just one factor — also compare fund manager track record, portfolio composition, and risk profile before choosing."
	];
	return {
		outputs: {
			fundAFinalValue: Math.round(fundAFinalValue),
			fundBFinalValue: Math.round(fundBFinalValue),
			totalInvested: Math.round(totalInvested)
		},
		yearlyData,
		pieData,
		insights
	};
};
// src/engine/formulas/realEstateCapitalGains.ts
/**
* Real Estate Capital Gains Calculator.
*
* For property held > 24 months (long-term), purchased BEFORE 23 July 2024, resident
* individuals/HUFs get a choice between two methods (Finance Act 2024 grandfathering):
*   Method 1: 12.5% tax on (Sale Price − Purchase Price), no indexation
*   Method 2: 20% tax on (Sale Price − Indexed Purchase Price), where
*             Indexed Purchase Price = Purchase Price × (CII at sale / CII at purchase)
* The taxpayer pays whichever method gives the LOWER tax.
*
* For property purchased ON OR AFTER 23 July 2024: only Method 1 (12.5%, no indexation)
* applies — no choice, since the grandfathering only covers pre-cutoff purchases.
*
* Short-term (≤24 months): gain taxed at the taxpayer's income slab rate, no indexation.
*
* Verified against a published worked example: ₹40L purchase (CII 167) → ₹1.2Cr sale
* (CII 363). Method 1: LTCG ₹80L, tax ₹10L. Method 2: indexed cost ₹86.95L, LTCG ₹33.05L,
* tax ₹6.61L. Both figures matched exactly; the calculator correctly selects Method 2 as
* the lower-tax option in this case.
*/
var realEstateCapitalGainsFormula = (inputs) => {
	const purchasePrice = inputs.purchasePrice ?? 0;
	const salePrice = inputs.salePrice ?? 0;
	const holdingPeriodMonths = inputs.holdingPeriodMonths ?? 24;
	const purchasedBeforeCutoff = (inputs.purchasedBeforeCutoff ?? 1) === 1;
	const ciiAtPurchase = inputs.ciiAtPurchase ?? 167;
	const ciiAtSale = inputs.ciiAtSale ?? 363;
	const slabRate = inputs.slabRate ?? 30;
	const totalGain = salePrice - purchasePrice;
	const isLongTerm = holdingPeriodMonths > 24;
	let taxAmount = 0;
	let methodUsed = "N/A";
	let method1Tax = 0;
	let method2Tax = 0;
	if (totalGain <= 0) {
		taxAmount = 0;
		methodUsed = "Loss — no tax";
	} else if (!isLongTerm) {
		taxAmount = totalGain * (slabRate / 100);
		methodUsed = `Short-term, taxed at ${slabRate}% slab rate`;
	} else {
		method1Tax = totalGain * .125;
		if (purchasedBeforeCutoff) {
			const indexedPurchasePrice = purchasePrice * (ciiAtSale / ciiAtPurchase);
			method2Tax = Math.max(0, salePrice - indexedPurchasePrice) * .2;
			if (method2Tax < method1Tax) {
				taxAmount = method2Tax;
				methodUsed = "20% with indexation (lower tax)";
			} else {
				taxAmount = method1Tax;
				methodUsed = "12.5% without indexation (lower tax)";
			}
		} else {
			taxAmount = method1Tax;
			methodUsed = "12.5% without indexation (only option — purchased after 23 Jul 2024)";
		}
	}
	const netProceedsAfterTax = salePrice - Math.round(taxAmount);
	const pieData = totalGain > 0 ? [
		{
			name: "Purchase Cost",
			value: Math.round(purchasePrice)
		},
		{
			name: "Tax Payable",
			value: Math.round(taxAmount)
		},
		{
			name: "Net Gain (after tax)",
			value: Math.round(totalGain - taxAmount)
		}
	] : [{
		name: "Capital Loss",
		value: Math.round(Math.abs(totalGain))
	}];
	const insights = [];
	if (totalGain <= 0) insights.push(`You have a capital loss of ₹${Math.abs(Math.round(totalGain)).toLocaleString("en-IN")}. This can be set off against other long-term capital gains and carried forward for up to 8 assessment years.`);
	else if (!isLongTerm) insights.push(`Held for ${holdingPeriodMonths} months (short-term, ≤24 months), your entire gain of ₹${Math.round(totalGain).toLocaleString("en-IN")} is added to your income and taxed at your slab rate (${slabRate}% used here), giving a tax of ₹${Math.round(taxAmount).toLocaleString("en-IN")}.`);
	else if (purchasedBeforeCutoff) insights.push(`Since you purchased before 23 July 2024, you can choose between two methods. 12.5% without indexation gives ₹${Math.round(method1Tax).toLocaleString("en-IN")} tax; 20% with indexation gives ₹${Math.round(method2Tax).toLocaleString("en-IN")} tax. The better option here is ${methodUsed}, saving you ₹${Math.round(Math.abs(method1Tax - method2Tax)).toLocaleString("en-IN")}.`);
	else insights.push(`Since you purchased on or after 23 July 2024, only the 12.5% flat rate (no indexation) applies — your tax is ₹${Math.round(taxAmount).toLocaleString("en-IN")} on a gain of ₹${Math.round(totalGain).toLocaleString("en-IN")}.`);
	insights.push("Sections 54, 54EC, and 54F may let you reduce or eliminate this tax entirely by reinvesting the gains in another property or specified bonds within the prescribed timeframes — not modeled in this calculator.");
	return {
		outputs: {
			totalGain: Math.round(totalGain),
			taxAmount: Math.round(taxAmount),
			netProceedsAfterTax: Math.round(netProceedsAfterTax)
		},
		yearlyData: [],
		pieData,
		insights
	};
};
// src/engine/formulas/debtFundCapitalGains.ts
/**
* Debt Mutual Fund Capital Gains Calculator.
*
* Rules depend entirely on WHEN the units were purchased — there's a hard cutoff that
* changes the tax treatment completely, not just the rate:
*
*   Units purchased ON OR AFTER 1 April 2023:
*     ALL gains (regardless of holding period) are taxed at the investor's income slab
*     rate. No LTCG/STCG distinction exists for these units at all — this was a deliberate
*     2023 Budget change to remove debt funds' previous tax advantage over FDs.
*
*   Units purchased BEFORE 1 April 2023:
*     The OLD rules still apply to these specific units:
*       - Held > 36 months: LTCG taxed at 20% WITH indexation benefit
*       - Held ≤ 36 months: STCG taxed at slab rate
*
* This is a genuinely different shape from equity or real estate calculators — the
* purchase date itself determines which entire rule set applies, not just the rate.
*/
var debtFundCapitalGainsFormula = (inputs) => {
	const purchasePrice = inputs.purchasePrice ?? 0;
	const salePrice = inputs.salePrice ?? 0;
	const holdingPeriodMonths = inputs.holdingPeriodMonths ?? 12;
	const purchasedAfterApril2023 = (inputs.purchasedAfterApril2023 ?? 1) === 1;
	const slabRate = inputs.slabRate ?? 30;
	const ciiAtPurchase = inputs.ciiAtPurchase ?? 317;
	const ciiAtSale = inputs.ciiAtSale ?? 363;
	const totalGain = salePrice - purchasePrice;
	let taxAmount = 0;
	let ruleApplied = "";
	if (totalGain <= 0) {
		taxAmount = 0;
		ruleApplied = "Loss — no tax";
	} else if (purchasedAfterApril2023) {
		taxAmount = totalGain * (slabRate / 100);
		ruleApplied = `Slab rate (${slabRate}%) — units purchased on/after 1 April 2023 have no LTCG benefit regardless of holding period`;
	} else if (holdingPeriodMonths > 36) {
		const indexedPurchasePrice = purchasePrice * (ciiAtSale / ciiAtPurchase);
		taxAmount = Math.max(0, salePrice - indexedPurchasePrice) * .2;
		ruleApplied = "20% with indexation (pre-April-2023 units, held > 36 months — old LTCG rule)";
	} else {
		taxAmount = totalGain * (slabRate / 100);
		ruleApplied = `Slab rate (${slabRate}%) — pre-April-2023 units held ≤ 36 months (STCG)`;
	}
	const netProceedsAfterTax = salePrice - Math.round(taxAmount);
	const pieData = totalGain > 0 ? [
		{
			name: "Purchase Cost",
			value: Math.round(purchasePrice)
		},
		{
			name: "Tax Payable",
			value: Math.round(taxAmount)
		},
		{
			name: "Net Gain (after tax)",
			value: Math.round(totalGain - taxAmount)
		}
	] : [{
		name: "Capital Loss",
		value: Math.round(Math.abs(totalGain))
	}];
	const insights = [];
	if (totalGain <= 0) insights.push(`You have a capital loss of ₹${Math.abs(Math.round(totalGain)).toLocaleString("en-IN")}, which can be set off against other capital gains.`);
	else insights.push(`Your gain of ₹${Math.round(totalGain).toLocaleString("en-IN")} is taxed using: ${ruleApplied}, giving a tax of ₹${Math.round(taxAmount).toLocaleString("en-IN")}.`);
	insights.push("The 1 April 2023 purchase date cutoff matters enormously: units bought on or after that date never qualify for LTCG treatment, regardless of how long you hold them — this removed debt funds' previous tax edge over fixed deposits.");
	return {
		outputs: {
			totalGain: Math.round(totalGain),
			taxAmount: Math.round(taxAmount),
			netProceedsAfterTax: Math.round(netProceedsAfterTax)
		},
		yearlyData: [],
		pieData,
		insights
	};
};
// src/engine/formulas/goldCapitalGains.ts
/**
* Gold/Precious Metals Capital Gains Calculator.
*
* Same structural rule as real estate (confirmed identical treatment per Axis Max Life
* and ClearTax sources): physical gold, gold coins, and jewelry held > 24 months qualify
* for long-term treatment. For purchases before 23 July 2024, the same grandfathering
* choice applies as real estate: 12.5% without indexation OR 20% with indexation,
* whichever is lower. For purchases on/after 23 July 2024: flat 12.5%, no indexation, no
* choice. Short-term (≤24 months): taxed at slab rate.
*
* Note: this is for physical gold, gold coins, and jewelry — NOT Sovereign Gold Bonds
* (which have their own separate, more favorable redemption rules) or Gold ETFs/Gold
* Mutual Funds (which follow debt-fund-style rules post-April 2023, not this calculator's
* logic). Mixing these up would give a wrong answer for the wrong instrument.
*/
var goldCapitalGainsFormula = (inputs) => {
	const purchasePrice = inputs.purchasePrice ?? 0;
	const salePrice = inputs.salePrice ?? 0;
	const holdingPeriodMonths = inputs.holdingPeriodMonths ?? 24;
	const purchasedBeforeCutoff = (inputs.purchasedBeforeCutoff ?? 1) === 1;
	const ciiAtPurchase = inputs.ciiAtPurchase ?? 280;
	const ciiAtSale = inputs.ciiAtSale ?? 363;
	const slabRate = inputs.slabRate ?? 30;
	const totalGain = salePrice - purchasePrice;
	const isLongTerm = holdingPeriodMonths > 24;
	let taxAmount = 0;
	let methodUsed = "N/A";
	let method1Tax = 0;
	let method2Tax = 0;
	if (totalGain <= 0) {
		taxAmount = 0;
		methodUsed = "Loss — no tax";
	} else if (!isLongTerm) {
		taxAmount = totalGain * (slabRate / 100);
		methodUsed = `Short-term, taxed at ${slabRate}% slab rate`;
	} else {
		method1Tax = totalGain * .125;
		if (purchasedBeforeCutoff) {
			const indexedPurchasePrice = purchasePrice * (ciiAtSale / ciiAtPurchase);
			method2Tax = Math.max(0, salePrice - indexedPurchasePrice) * .2;
			if (method2Tax < method1Tax) {
				taxAmount = method2Tax;
				methodUsed = "20% with indexation (lower tax)";
			} else {
				taxAmount = method1Tax;
				methodUsed = "12.5% without indexation (lower tax)";
			}
		} else {
			taxAmount = method1Tax;
			methodUsed = "12.5% without indexation (only option — purchased after 23 Jul 2024)";
		}
	}
	const netProceedsAfterTax = salePrice - Math.round(taxAmount);
	const pieData = totalGain > 0 ? [
		{
			name: "Purchase Cost",
			value: Math.round(purchasePrice)
		},
		{
			name: "Tax Payable",
			value: Math.round(taxAmount)
		},
		{
			name: "Net Gain (after tax)",
			value: Math.round(totalGain - taxAmount)
		}
	] : [{
		name: "Capital Loss",
		value: Math.round(Math.abs(totalGain))
	}];
	const insights = [];
	if (totalGain <= 0) insights.push(`You have a capital loss of ₹${Math.abs(Math.round(totalGain)).toLocaleString("en-IN")}.`);
	else if (!isLongTerm) insights.push(`Held for ${holdingPeriodMonths} months (short-term, ≤24 months), your gain is taxed at your slab rate (${slabRate}%), giving a tax of ₹${Math.round(taxAmount).toLocaleString("en-IN")}.`);
	else if (purchasedBeforeCutoff) insights.push(`Purchased before 23 July 2024, you can choose: 12.5% without indexation (₹${Math.round(method1Tax).toLocaleString("en-IN")}) or 20% with indexation (₹${Math.round(method2Tax).toLocaleString("en-IN")}). Better option: ${methodUsed}.`);
	else insights.push(`Purchased on or after 23 July 2024, only the flat 12.5% rate applies — tax of ₹${Math.round(taxAmount).toLocaleString("en-IN")}.`);
	insights.push("This calculator is for physical gold, coins, and jewelry only — Sovereign Gold Bonds and Gold ETFs/Mutual Funds follow different rules and aren't covered here.");
	return {
		outputs: {
			totalGain: Math.round(totalGain),
			taxAmount: Math.round(taxAmount),
			netProceedsAfterTax: Math.round(netProceedsAfterTax)
		},
		yearlyData: [],
		pieData,
		insights
	};
};
// src/engine/formulas/businessValuation.ts
/**
* Business Valuation Calculator.
*
* IMPORTANT — HONEST SCOPE LIMITATION: there is no single universal formula for business
* valuation. Multiple independent valuation-industry sources state this explicitly —
* actual valuations require comparable transaction databases, normalized/adjusted
* earnings, and professional judgment on company-specific risk factors (customer
* concentration, management depth, growth durability, industry dynamics). A generic
* online calculator "cannot account for company-specific risk factors... management
* quality, market conditions" (Sofer Advisors) and produces "rough estimates, not
* defensible valuations."
*
* This calculator therefore deliberately presents a RANGE using three common rule-of-thumb
* methods (revenue multiple, EBITDA multiple, profit multiple) rather than a single
* confident number, and says so in its own insights — consistent with how this codebase
* handled the same honesty problem for Term/Health Insurance premiums (no public formula
* exists there either).
*
*   Revenue-based estimate = Annual Revenue × Revenue Multiple
*   EBITDA-based estimate  = EBITDA × EBITDA Multiple
*   Profit-based estimate  = Net Profit × Profit Multiple
*
* Typical small-business multiple ranges (cross-referenced across several valuation
* sources): Revenue 0.5x-2x, EBITDA 3x-7x, Profit 2x-4x — these are starting points for a
* conversation with a professional, not a substitute for one.
*/
var businessValuationFormula = (inputs) => {
	const annualRevenue = inputs.annualRevenue ?? 0;
	const ebitda = inputs.ebitda ?? 0;
	const netProfit = inputs.netProfit ?? 0;
	const revenueMultiple = inputs.revenueMultiple ?? 1.5;
	const ebitdaMultiple = inputs.ebitdaMultiple ?? 5;
	const profitMultiple = inputs.profitMultiple ?? 3;
	const revenueBasedValue = annualRevenue * revenueMultiple;
	const ebitdaBasedValue = ebitda * ebitdaMultiple;
	const profitBasedValue = netProfit * profitMultiple;
	const validEstimates = [
		revenueBasedValue,
		ebitdaBasedValue,
		profitBasedValue
	].filter((v) => v > 0);
	const lowEstimate = validEstimates.length > 0 ? Math.min(...validEstimates) : 0;
	const highEstimate = validEstimates.length > 0 ? Math.max(...validEstimates) : 0;
	const midEstimate = validEstimates.length > 0 ? validEstimates.reduce((sum, v) => sum + v, 0) / validEstimates.length : 0;
	const pieData = [
		{
			name: "Revenue-Based Estimate",
			value: Math.round(revenueBasedValue)
		},
		{
			name: "EBITDA-Based Estimate",
			value: Math.round(ebitdaBasedValue)
		},
		{
			name: "Profit-Based Estimate",
			value: Math.round(profitBasedValue)
		}
	].filter((d) => d.value > 0);
	const insights = [
		`Using three common rule-of-thumb methods, your business value estimate ranges from ₹${Math.round(lowEstimate).toLocaleString("en-IN")} to ₹${Math.round(highEstimate).toLocaleString("en-IN")}, with a midpoint around ₹${Math.round(midEstimate).toLocaleString("en-IN")}.`,
		"This is a rough estimate using generic multiples, not a defensible valuation. Real valuations require normalized earnings (adjusting for owner compensation, one-time expenses), comparable transaction data specific to your industry and size, and an assessment of company-specific risk factors like customer concentration and owner dependence.",
		"For any decision that actually matters — selling the business, raising investment, estate planning, a shareholder dispute — engage a qualified business valuation professional rather than relying on this calculator's output as a number to negotiate with."
	];
	return {
		outputs: {
			lowEstimate: Math.round(lowEstimate),
			midEstimate: Math.round(midEstimate),
			highEstimate: Math.round(highEstimate)
		},
		yearlyData: [],
		pieData,
		insights
	};
};
// src/engine/formulas/brokerage.ts
/**
* Brokerage & Trading Charges Calculator — Equity Delivery and Intraday.
*
* DELIVERY:
*   STT          = 0.1% × (Buy Value + Sell Value), both legs
*   Stamp Duty   = 0.015% × Buy Value (buy side only)
*   DP Charges   = flat fee per scrip on sell side (CDSL/NSDL, delivery only)
* INTRADAY:
*   STT          = 0.025% × Sell Value only
*   Stamp Duty   = 0.003% × Buy Value
*   No DP charges (no delivery into demat account)
* BOTH:
*   Transaction  = 0.00345% × Turnover (NSE rate)
*   SEBI Charges = 0.0001% × Turnover (₹10 per crore)
*   GST          = 18% × (Brokerage + Transaction Charges) — NOT charged on STT/SEBI/stamp duty
*
* VERIFICATION NOTE: initially attempted to verify against Angel One's published worked
* example assuming it was a delivery trade — the numbers didn't match. Investigating the
* implied STT rate (0.0167% of turnover) revealed their example was actually INTRADAY
* (0.025% × sell value only = ₹24.50 on a ₹98,000 sell leg, which matches their stated STT
* exactly). SEBI charges also matched exactly (₹0.15) in both interpretations since that
* component doesn't depend on the trade type. Re-verifying against the correct trade type
* is what caught this — assuming the wrong trade type would have produced a "verified"
* formula that was actually checked against the wrong scenario.
*
* After correcting for trade type: STT matched exactly (₹24.50) and SEBI charges matched
* exactly (₹0.15). Transaction charges were close but not exact (computed ₹5.07 vs their
* stated ₹4.77) and stamp duty had a larger gap (computed ₹1.47 vs their stated ₹4.41) —
* stamp duty is set by STATE governments and varies, so their example likely used a
* different state's rate than the 0.003%/0.015% reference rates used here. Both gaps are
* disclosed rather than hidden; treat this calculator's stamp duty output as a
* reference-rate estimate, not your exact state's figure.
*/
var brokerageFormula = (inputs) => {
	const buyPrice = inputs.buyPrice ?? 0;
	const sellPrice = inputs.sellPrice ?? 0;
	const quantity = inputs.quantity ?? 0;
	const brokerageType = inputs.brokerageType ?? 0;
	const tradeType = inputs.tradeType ?? 0;
	const dpChargePerScrip = inputs.dpChargePerScrip ?? 15.93;
	const buyValue = buyPrice * quantity;
	const sellValue = sellPrice * quantity;
	const turnover = buyValue + sellValue;
	const isIntraday = tradeType === 1;
	const brokerage = brokerageType === 1 ? turnover * .003 : 0;
	const stt = isIntraday ? sellValue * 25e-5 : turnover * .001;
	const transactionCharges = turnover * 345e-7;
	const sebiCharges = turnover * 1e-6;
	const stampDuty = isIntraday ? buyValue * 3e-5 : buyValue * 15e-5;
	const gst = (brokerage + transactionCharges) * .18;
	const dpCharges = isIntraday ? 0 : dpChargePerScrip;
	const totalCharges = brokerage + stt + transactionCharges + sebiCharges + stampDuty + gst + dpCharges;
	const grossPnl = sellValue - buyValue;
	const netPnl = grossPnl - totalCharges;
	const breakEvenSellPrice = quantity > 0 ? (buyValue + totalCharges) / quantity : 0;
	const pieData = [
		{
			name: "Brokerage",
			value: Math.round(brokerage)
		},
		{
			name: "STT",
			value: Math.round(stt)
		},
		{
			name: "Transaction + SEBI",
			value: Math.round(transactionCharges + sebiCharges)
		},
		{
			name: "GST",
			value: Math.round(gst)
		},
		{
			name: "Stamp Duty + DP",
			value: Math.round(stampDuty + dpCharges)
		}
	].filter((d) => d.value > 0);
	const insights = [
		`Total charges for this ${isIntraday ? "intraday" : "delivery"} trade: ₹${totalCharges.toFixed(2)} (${(totalCharges / turnover * 100).toFixed(3)}% of turnover).`,
		`Gross P&L: ₹${grossPnl.toFixed(2)} | Net P&L after all charges: ₹${netPnl.toFixed(2)}.`,
		`You need to sell at ₹${breakEvenSellPrice.toFixed(2)} per share just to cover your costs (breakeven price).`,
		"STT, SEBI charges, and stamp duty are government-mandated and cannot be reduced regardless of broker. Brokerage is the only negotiable/avoidable component."
	];
	return {
		outputs: {
			totalCharges: Math.round(totalCharges * 100) / 100,
			netPnl: Math.round(netPnl * 100) / 100,
			breakEvenSellPrice: Math.round(breakEvenSellPrice * 100) / 100
		},
		yearlyData: [],
		pieData,
		insights
	};
};
// src/engine/formulas/dividendYield.ts
/**
* Dividend Yield Calculator.
*
* Dividend Yield (%) = (Annual Dividend per Share / Current Share Price) × 100
*
* Standard, universally-agreed financial ratio — no India-specific variation in the
* formula itself. Also computes total expected annual dividend income for a given
* holding size, and the tax treatment note (dividends are taxable in the hands of the
* investor at slab rate since the Dividend Distribution Tax was abolished in 2020).
*/
var dividendYieldFormula = (inputs) => {
	const sharePrice = inputs.sharePrice ?? 0;
	const annualDividendPerShare = inputs.annualDividendPerShare ?? 0;
	const numberOfShares = inputs.numberOfShares ?? 0;
	const slabRate = inputs.slabRate ?? 30;
	const dividendYieldPercent = sharePrice > 0 ? annualDividendPerShare / sharePrice * 100 : 0;
	const totalInvestmentValue = sharePrice * numberOfShares;
	const totalAnnualDividend = annualDividendPerShare * numberOfShares;
	const taxOnDividend = totalAnnualDividend * (slabRate / 100);
	const netDividendIncome = totalAnnualDividend - taxOnDividend;
	const pieData = [{
		name: "Net Dividend Income",
		value: Math.round(netDividendIncome)
	}, {
		name: "Tax on Dividend",
		value: Math.round(taxOnDividend)
	}];
	const insights = [
		`This stock's dividend yield is ${dividendYieldPercent.toFixed(2)}% at the current price of ₹${sharePrice.toLocaleString("en-IN")}.`,
		`On your holding of ${numberOfShares.toLocaleString("en-IN")} shares (₹${Math.round(totalInvestmentValue).toLocaleString("en-IN")} invested), you'd receive approximately ₹${Math.round(totalAnnualDividend).toLocaleString("en-IN")} in annual dividends before tax.`,
		"Dividends are fully taxable in your hands at your income tax slab rate (Dividend Distribution Tax was abolished in 2020) — there's no separate concessional rate or exemption threshold for dividend income."
	];
	return {
		outputs: {
			dividendYieldPercent: Math.round(dividendYieldPercent * 100) / 100,
			totalAnnualDividend: Math.round(totalAnnualDividend),
			netDividendIncome: Math.round(netDividendIncome)
		},
		yearlyData: [],
		pieData,
		insights
	};
};
// src/engine/formulas/fnoMarginEstimator.ts
/**
* F&O Margin Estimator (Futures/Short Options).
*
* IMPORTANT — HONEST SCOPE LIMITATION: real exchange margin (SPAN margin) is computed by
* NSE Clearing's proprietary risk-scenario engine, which models portfolio-level value-at-risk
* across many simulated price/volatility scenarios, refreshed 6 times during the trading day.
* It is NOT reproducible with a simple formula — every legitimate broker margin calculator
* (Zerodha, Angel One, Samco, etc.) pulls live SPAN risk-parameter files directly from the
* exchange rather than computing SPAN margin independently. Building a fake "SPAN formula"
* here would silently understate or overstate real margin requirements, which could cause a
* trader to take a position believing they have more buffer than they actually do.
*
* This calculator instead estimates only the EXPOSURE MARGIN component, which IS a publicly
* documented, simple percentage-of-notional-value calculation (unlike SPAN):
*   Index futures / short index options: 2% of contract value (Spot Price × Lot Size)
*   Stock futures / short stock options: 3.5% of contract value (or 1.5× the standard
*     deviation of the underlying's 6-month log returns, whichever is higher — this
*     calculator uses the flat 3.5% reference rate since the volatility-based alternative
*     requires historical price data this calculator doesn't have)
*
* Total initial margin = SPAN Margin + Exposure Margin. This calculator can only estimate
* the exposure margin piece — for actual SPAN margin and therefore total margin required to
* place a real trade, use your broker's margin calculator, which pulls live exchange data.
*/
var fnoMarginEstimatorFormula = (inputs) => {
	const spotPrice = inputs.spotPrice ?? 0;
	const lotSize = inputs.lotSize ?? 0;
	const isIndex = (inputs.isIndex ?? 1) === 1;
	const numberOfLots = inputs.numberOfLots ?? 1;
	const totalContractValue = spotPrice * lotSize * numberOfLots;
	const exposureMarginRate = isIndex ? .02 : .035;
	const exposureMargin = totalContractValue * exposureMarginRate;
	const pieData = [{
		name: "Exposure Margin (estimated)",
		value: Math.round(exposureMargin)
	}, {
		name: "Contract Value",
		value: Math.round(totalContractValue)
	}];
	const insights = [
		`Estimated exposure margin for this position: ₹${Math.round(exposureMargin).toLocaleString("en-IN")} (${(exposureMarginRate * 100).toFixed(1)}% of the ₹${Math.round(totalContractValue).toLocaleString("en-IN")} contract value).`,
		"This is ONLY the exposure margin component. The actual total margin you need (SPAN + Exposure) will be higher and can only be calculated using live exchange risk-parameter data — check your broker's margin calculator (which pulls real-time SPAN files) before placing any trade.",
		"Never use this estimate alone to decide if you have sufficient margin for a real position — under-margining can lead to forced square-off by your broker."
	];
	return {
		outputs: {
			exposureMargin: Math.round(exposureMargin),
			totalContractValue: Math.round(totalContractValue),
			exposureMarginRate: exposureMarginRate * 100
		},
		yearlyData: [],
		pieData,
		insights
	};
};
// src/engine/formulas/expenseRatioImpact.ts
/**
* Expense Ratio Impact Calculator.
*
* Isolates exactly how much a fund's expense ratio costs you over time, by comparing
* the SAME SIP investment compounding at the gross return vs the net (post-expense)
* return. Reuses the already-verified SIP annuity-due formula for both calculations —
* the only new logic here is computing the DIFFERENCE and expressing it as "the cost of
* the expense ratio" rather than just two independent projections (which is what the
* Mutual Fund Comparison calculator already does for two different funds).
*/
var expenseRatioImpactFormula = (inputs) => {
	const monthlyInvestment = inputs.monthlyInvestment ?? 0;
	const grossAnnualReturn = inputs.grossAnnualReturn ?? 12;
	const expenseRatio = inputs.expenseRatio ?? 1;
	const investmentPeriodYears = inputs.investmentPeriodYears ?? 20;
	const netAnnualReturn = grossAnnualReturn - expenseRatio;
	function projectSip(annualReturn) {
		const monthlyRate = annualReturn / 12 / 100;
		const totalMonths = Math.round(investmentPeriodYears * 12);
		let balance = 0;
		for (let m = 1; m <= totalMonths; m++) balance = (balance + monthlyInvestment) * (1 + monthlyRate);
		return balance;
	}
	const grossValue = projectSip(grossAnnualReturn);
	const netValue = projectSip(netAnnualReturn);
	const costOfExpenseRatio = grossValue - netValue;
	const yearlyData = [];
	for (let year = 1; year <= investmentPeriodYears; year++) {
		const monthsAtYear = year * 12;
		const grossMonthlyRate = grossAnnualReturn / 12 / 100;
		const netMonthlyRate = netAnnualReturn / 12 / 100;
		let grossBalance = 0;
		for (let m = 1; m <= monthsAtYear; m++) grossBalance = (grossBalance + monthlyInvestment) * (1 + grossMonthlyRate);
		let netBalance = 0;
		for (let m = 1; m <= monthsAtYear; m++) netBalance = (netBalance + monthlyInvestment) * (1 + netMonthlyRate);
		yearlyData.push({
			year,
			invested: Math.round(monthlyInvestment * monthsAtYear),
			returns: Math.round(grossBalance - netBalance),
			balance: Math.round(netBalance)
		});
	}
	const pieData = [{
		name: "Net Value (after expense ratio)",
		value: Math.round(netValue)
	}, {
		name: "Cost of Expense Ratio",
		value: Math.round(costOfExpenseRatio)
	}];
	const costAsPercentOfGross = grossValue > 0 ? costOfExpenseRatio / grossValue * 100 : 0;
	const insights = [
		`A ${expenseRatio}% expense ratio costs you ₹${Math.round(costOfExpenseRatio).toLocaleString("en-IN")} over ${investmentPeriodYears} years — that's ${costAsPercentOfGross.toFixed(1)}% of what your corpus would have been at the gross return.`,
		`At the gross return (${grossAnnualReturn}%), your corpus would be ₹${Math.round(grossValue).toLocaleString("en-IN")}. At the net return (${netAnnualReturn.toFixed(2)}%, after the expense ratio), it's ₹${Math.round(netValue).toLocaleString("en-IN")}.`,
		"Expense ratio is charged every year regardless of fund performance, so its cost compounds the same way returns do — small annual differences become large absolute amounts over long horizons."
	];
	return {
		outputs: {
			grossValue: Math.round(grossValue),
			netValue: Math.round(netValue),
			costOfExpenseRatio: Math.round(costOfExpenseRatio)
		},
		yearlyData,
		pieData,
		insights
	};
};
// src/engine/formulas/premiumPaymentComparison.ts
/**
* Insurance Premium Payment Mode Comparison (Single vs Regular Pay).
*
* This does NOT calculate what your premium should be (no public formula exists for
* that — see termInsuranceCoverage.ts and healthInsuranceCoverage.ts for that discussion).
* Instead, it takes premium quotes YOU ALREADY HAVE from an insurer (for single-pay and
* regular-pay versions of the same coverage) and compares their true cost using
* present-value discounting, since "regular pay costs more in total" is misleading
* without accounting for the time value of money — money paid later is worth less today.
*
*   PV of regular premiums = Σ [Annual Premium / (1 + discount_rate)^year] for each year paid
*   Compare against the single premium paid today (already in present-value terms by definition)
*
* This reuses the same present-value discounting logic already verified in
* presentValue.ts, applied to a stream of payments rather than a single future sum.
*/
var premiumPaymentComparisonFormula = (inputs) => {
	const singlePremium = inputs.singlePremium ?? 0;
	const annualRegularPremium = inputs.annualRegularPremium ?? 0;
	const premiumPayingYears = inputs.premiumPayingYears ?? 20;
	const discountRate = inputs.discountRate ?? 7;
	const r = discountRate / 100;
	let presentValueOfRegularPremiums = 0;
	const yearlyData = [];
	let cumulativeNominal = 0;
	let cumulativePV = 0;
	for (let year = 1; year <= premiumPayingYears; year++) {
		const pvThisYear = annualRegularPremium / Math.pow(1 + r, year);
		presentValueOfRegularPremiums += pvThisYear;
		cumulativeNominal += annualRegularPremium;
		cumulativePV += pvThisYear;
		yearlyData.push({
			year,
			invested: Math.round(cumulativeNominal),
			returns: 0,
			balance: Math.round(cumulativePV)
		});
	}
	const totalNominalRegularPremiums = annualRegularPremium * premiumPayingYears;
	const difference = presentValueOfRegularPremiums - singlePremium;
	const cheaperOption = difference > 0 ? "Single Pay" : "Regular Pay";
	const pieData = [{
		name: "Single Premium (today)",
		value: Math.round(singlePremium)
	}, {
		name: "Regular Premiums (present value)",
		value: Math.round(presentValueOfRegularPremiums)
	}];
	const insights = [
		`In nominal terms, you'd pay ₹${totalNominalRegularPremiums.toLocaleString("en-IN")} total under regular pay vs ₹${singlePremium.toLocaleString("en-IN")} for single pay — but nominal totals are misleading since regular-pay money is spread over time.`,
		`In present-value terms (discounting future payments at ${discountRate}%), regular pay actually costs ₹${Math.round(presentValueOfRegularPremiums).toLocaleString("en-IN")} in today's money — making ${cheaperOption} the better deal by ₹${Math.round(Math.abs(difference)).toLocaleString("en-IN")} once you account for the time value of money.`,
		"This calculator only compares cost — it doesn't account for opportunity cost of locking up a lump sum, liquidity needs, or the discipline benefit of regular payments. Use the Goal Planning calculator to see what the lump sum could earn if invested instead of paid as a single premium."
	];
	return {
		outputs: {
			totalNominalRegularPremiums: Math.round(totalNominalRegularPremiums),
			presentValueOfRegularPremiums: Math.round(presentValueOfRegularPremiums),
			singlePremium: Math.round(singlePremium)
		},
		yearlyData,
		pieData,
		insights
	};
};
// src/engine/formulas/simpleInterest.ts
/** Interest = principal × rate × time. Interest never earns interest. */
var simpleInterestFormula = ({ principal = 0, annualInterestRate = 0, years = 0 }) => {
	const interestAfter = (time) => principal * annualInterestRate * time / 100;
	const totalInterest = Math.round(interestAfter(years));
	const yearlyData = [];
	for (let year = 1; year <= Math.ceil(years); year++) {
		const returns = Math.round(interestAfter(Math.min(year, years)));
		yearlyData.push({
			year,
			invested: principal,
			returns,
			balance: principal + returns
		});
	}
	return {
		outputs: {
			totalInterest,
			monthlyInterest: Math.round(interestAfter(1 / 12)),
			totalAmount: principal + totalInterest
		},
		yearlyData,
		pieData: [{
			name: "Principal",
			value: principal
		}, {
			name: "Interest",
			value: totalInterest
		}],
		insights: [`At ${annualInterestRate}% simple interest, ${formatINR(principal)} earns or costs ${formatINR(totalInterest)} over ${years} years.`]
	};
};
// src/engine/formulas/compoundInterest.ts
/** Amount = P × (1 + r/n)^(n × t), where n is how many times a year interest is added. */
var compoundInterestFormula = ({ principal = 0, annualInterestRate = 0, years = 0, frequency = 4 }) => {
	const rate = annualInterestRate / 100;
	const amountAfter = (time) => principal * Math.pow(1 + rate / frequency, frequency * time);
	const yearlyData = [];
	for (let year = 1; year <= years; year++) {
		const balance = Math.round(amountAfter(year));
		yearlyData.push({
			year,
			invested: principal,
			returns: balance - principal,
			balance
		});
	}
	const totalAmount = Math.round(amountAfter(years));
	const totalInterest = totalAmount - principal;
	const simpleInterest = Math.round(principal * rate * years);
	const effectiveRate = Math.round((Math.pow(1 + rate / frequency, frequency) - 1) * 1e4) / 100;
	return {
		outputs: {
			totalAmount,
			totalInterest,
			extraOverSimple: totalInterest - simpleInterest,
			effectiveRate
		},
		yearlyData,
		pieData: [{
			name: "Principal",
			value: principal
		}, {
			name: "Interest",
			value: totalInterest
		}],
		insights: [`${formatINR(principal)} grows to ${formatINR(totalAmount)} in ${years} years.`, `Simple interest at the same rate would give ${formatINR(simpleInterest)}. Compounding adds ${formatINR(totalInterest - simpleInterest)}.`]
	};
};
// src/engine/formulas/inflation.ts
/** Future cost = cost today × (1 + inflation)^years. Buying power divides by the same factor. */
var inflationFormula = ({ amountToday = 0, inflationRate = 0, years = 0 }) => {
	const factor = Math.pow(1 + inflationRate / 100, years);
	const futureCost = Math.round(amountToday * factor);
	const buyingPower = Math.round(amountToday / factor);
	const yearlyData = [];
	for (let year = 1; year <= years; year++) {
		const balance = Math.round(amountToday * Math.pow(1 + inflationRate / 100, year));
		yearlyData.push({
			year,
			invested: amountToday,
			returns: balance - amountToday,
			balance
		});
	}
	return {
		outputs: {
			futureCost,
			extraCost: futureCost - amountToday,
			buyingPower
		},
		yearlyData,
		pieData: [{
			name: "Cost today",
			value: amountToday
		}, {
			name: "Added by inflation",
			value: futureCost - amountToday
		}],
		insights: [`Something that costs ${formatINR(amountToday)} today would cost ${formatINR(futureCost)} in ${years} years.`, `${formatINR(amountToday)} kept as cash would buy only what ${formatINR(buyingPower)} buys today.`]
	};
};
// src/engine/formulas/stockAverage.ts
/** Average price = total amount paid ÷ total shares, across up to three purchases. */
var stockAverageFormula = (inputs) => {
	const buys = [
		1,
		2,
		3
	].map((n) => ({
		shares: inputs[`shares${n}`] ?? 0,
		price: inputs[`price${n}`] ?? 0
	}));
	const currentPrice = inputs.currentPrice ?? 0;
	const totalShares = buys.reduce((sum, buy) => sum + buy.shares, 0);
	const cost = buys.reduce((sum, buy) => sum + buy.shares * buy.price, 0);
	const averagePrice = totalShares > 0 ? cost / totalShares : 0;
	const profit = totalShares * currentPrice - cost;
	const change = cost > 0 ? profit / cost * 100 : 0;
	return {
		outputs: {
			averagePrice: Math.round(averagePrice * 100) / 100,
			totalShares,
			totalInvested: Math.round(cost),
			profit: Math.round(profit),
			profitPercent: Math.round(change * 100) / 100
		},
		yearlyData: [],
		pieData: buys.map((buy, i) => ({
			name: `Purchase ${i + 1}`,
			value: Math.round(buy.shares * buy.price)
		})).filter((part) => part.value > 0),
		insights: totalShares > 0 ? [`The share price has to be above ${formatINR(averagePrice, { decimals: 2 })} for the ${totalShares.toLocaleString("en-IN")} shares to be in profit, before brokerage and taxes.`] : []
	};
};
// src/engine/formulas/nsc.ts
/** National Savings Certificate: five years, interest added once a year and paid at maturity. */
var nscFormula = ({ principal = 0, annualInterestRate = 0 }) => {
	const yearlyData = [];
	for (let year = 1; year <= 5; year++) {
		const balance = Math.round(principal * Math.pow(1 + annualInterestRate / 100, year));
		yearlyData.push({
			year,
			invested: principal,
			returns: balance - principal,
			balance
		});
	}
	const maturityAmount = yearlyData[4].balance;
	const totalInterest = maturityAmount - principal;
	return {
		outputs: {
			maturityAmount,
			totalInterest,
			principalAmount: principal
		},
		yearlyData,
		pieData: [{
			name: "Deposit",
			value: principal
		}, {
			name: "Interest",
			value: totalInterest
		}],
		insights: [`${formatINR(principal)} becomes ${formatINR(maturityAmount)} after five years at ${annualInterestRate}%.`, "The rate on the day you buy the certificate stays the same for all five years."]
	};
};
// src/engine/formulas/kvp.ts
/**
* Kisan Vikas Patra pays exactly double after a notified number of months.
* In between, value = deposit × 2^(months held ÷ doubling months).
*/
var kvpFormula = ({ principal = 0, doublingMonths = 115 }) => {
	const yearlyData = [];
	for (let year = 1; year <= Math.ceil(doublingMonths / 12); year++) {
		const months = Math.min(year * 12, doublingMonths);
		const balance = Math.round(principal * Math.pow(2, months / doublingMonths));
		yearlyData.push({
			year,
			invested: principal,
			returns: balance - principal,
			balance
		});
	}
	const impliedRate = Math.round((Math.pow(2, 12 / doublingMonths) - 1) * 1e3) / 10;
	const years = Math.floor(doublingMonths / 12);
	const months = doublingMonths % 12;
	return {
		outputs: {
			maturityAmount: principal * 2,
			totalInterest: principal,
			impliedRate
		},
		yearlyData,
		pieData: [{
			name: "Deposit",
			value: principal
		}, {
			name: "Interest",
			value: principal
		}],
		insights: [`${formatINR(principal)} doubles to ${formatINR(principal * 2)} in ${years} years${months ? ` and ${months} months` : ""}. That works out to ${impliedRate}% a year.`, "The values for the years in between show steady growth. The amount paid on early closure is set by the scheme’s own table."]
	};
};
// src/engine/formulas/scss.ts
/** Senior Citizens Savings Scheme: interest is paid out every quarter for five years, so it does not compound. */
var scssFormula = ({ deposit = 0, annualInterestRate = 0 }) => {
	const totalInterest = Math.round(deposit * annualInterestRate * 5 / 100);
	const yearlyData = [];
	for (let year = 1; year <= 5; year++) {
		const returns = Math.round(deposit * annualInterestRate * year / 100);
		yearlyData.push({
			year,
			invested: deposit,
			returns,
			balance: deposit + returns
		});
	}
	return {
		outputs: {
			quarterlyIncome: Math.round(deposit * annualInterestRate / 400),
			yearlyIncome: Math.round(deposit * annualInterestRate / 100),
			totalInterest,
			depositReturned: deposit
		},
		yearlyData,
		pieData: [{
			name: "Deposit returned",
			value: deposit
		}, {
			name: "Interest paid out",
			value: totalInterest
		}],
		insights: [`You receive ${formatINR(Math.round(deposit * annualInterestRate / 400))} every quarter for five years, and then your ${formatINR(deposit)} back.`, "Interest is taxable at your slab rate. The amounts here are before tax."]
	};
};
// src/engine/formulas/postOfficeMis.ts
/** Post Office Monthly Income Scheme: interest is paid out every month for five years. A single account holds up to ₹9 lakh and a joint one ₹15 lakh. */
var postOfficeMisFormula = ({ amount = 0, accountType = 1, annualInterestRate = 0 }) => {
	const limit = accountType === 2 ? 15e5 : 9e5;
	const deposit = Math.min(amount, limit);
	const totalInterest = Math.round(deposit * annualInterestRate * 5 / 100);
	const yearlyData = [];
	for (let year = 1; year <= 5; year++) {
		const returns = Math.round(deposit * annualInterestRate * year / 100);
		yearlyData.push({
			year,
			invested: deposit,
			returns,
			balance: deposit + returns
		});
	}
	return {
		outputs: {
			monthlyIncome: Math.round(deposit * annualInterestRate / 1200),
			yearlyIncome: Math.round(deposit * annualInterestRate / 100),
			totalInterest,
			depositReturned: deposit
		},
		yearlyData,
		pieData: [{
			name: "Deposit returned",
			value: deposit
		}, {
			name: "Interest paid out",
			value: totalInterest
		}],
		insights: [
			`You receive ${formatINR(Math.round(deposit * annualInterestRate / 1200))} every month for five years, and then your ${formatINR(deposit)} back.`,
			...amount > limit ? [`A ${accountType === 2 ? "joint" : "single"} account can hold ${formatINR(limit)} at most, so the result uses that amount.`] : [],
			"Interest is taxable at your slab rate. The amounts here are before tax."
		]
	};
};
// src/engine/formulas/loanMath.ts
/** Monthly instalment that clears `principal` in `months` at a yearly percentage rate. */
function monthlyInstalment(principal, annualRate, months) {
	const rate = annualRate / 1200;
	if (rate === 0) return principal / months;
	const factor = Math.pow(1 + rate, months);
	return principal * rate * factor / (factor - 1);
}
/** Smallest x in [low, high] for which `reached` is true, given that it stays true from there on. */
function firstWhere(low, high, reached) {
	for (let i = 0; i < 80; i++) {
		const middle = (low + high) / 2;
		if (reached(middle)) high = middle;
		else low = middle;
	}
	return high;
}
// src/engine/formulas/flatVsReducing.ts
/**
* A flat rate charges interest on the full loan for the whole term.
* The matching reducing-balance rate is the one that gives the same instalment.
*/
var flatVsReducingFormula = ({ loanAmount = 0, flatRate = 0, tenureYears = 1 }) => {
	const months = Math.round(tenureYears * 12);
	const totalInterest = loanAmount * flatRate * tenureYears / 100;
	const emi = (loanAmount + totalInterest) / months;
	const reducingRate = firstWhere(0, flatRate * 3 + 1, (rate) => monthlyInstalment(loanAmount, rate, months) >= emi);
	const reducingEmi = monthlyInstalment(loanAmount, flatRate, months);
	const reducingInterest = reducingEmi * months - loanAmount;
	const yearlyData = [];
	let balance = loanAmount;
	let interestPaid = 0;
	for (let month = 1; month <= months; month++) {
		const interest = balance * reducingRate / 1200;
		interestPaid += interest;
		balance = Math.max(0, balance + interest - emi);
		if (month % 12 === 0 || month === months) yearlyData.push({
			year: Math.ceil(month / 12),
			invested: Math.round(loanAmount - balance),
			returns: Math.round(interestPaid),
			balance: Math.round(balance)
		});
	}
	const effectiveRate = Math.round(reducingRate * 100) / 100;
	return {
		outputs: {
			effectiveRate,
			emi: Math.round(emi),
			totalInterest: Math.round(totalInterest),
			reducingInterest: Math.round(reducingInterest),
			extraInterest: Math.round(totalInterest - reducingInterest)
		},
		yearlyData,
		pieData: [{
			name: "Loan amount",
			value: loanAmount
		}, {
			name: "Interest",
			value: Math.round(totalInterest)
		}],
		insights: [`A ${flatRate}% flat rate costs the same as a ${effectiveRate}% reducing-balance loan over ${tenureYears} years.`, `If ${flatRate}% were a reducing-balance rate, the EMI would be ${formatINR(reducingEmi)} instead of ${formatINR(emi)}.`]
	};
};
// src/engine/formulas/creditCardPayoff.ts
var MAX_MONTHS = 600;
var SMALLEST_MINIMUM_DUE = 500;
/**
* Each month interest (plus GST on it) is added to the balance, then a payment is made.
* paymentMode 0 pays a fixed amount; 1 pays a percentage of the balance, but at least ₹500.
*/
var creditCardPayoffFormula = (inputs) => {
	const { cardBalance = 0, monthlyRate = 0, gstOnInterest = 0, paymentMode = 0, monthlyPayment = 0, minimumDuePercent = 5 } = inputs;
	const rate = monthlyRate / 100 * (1 + gstOnInterest / 100);
	let balance = cardBalance;
	let interestPaid = 0;
	let paid = 0;
	let months = 0;
	let firstPayment = 0;
	const yearlyData = [];
	while (balance > .005 && months < MAX_MONTHS) {
		months++;
		const interest = balance * rate;
		const due = balance + interest;
		const planned = paymentMode === 1 ? Math.max(SMALLEST_MINIMUM_DUE, due * minimumDuePercent / 100) : monthlyPayment;
		const payment = Math.min(due, planned);
		if (months === 1) firstPayment = payment;
		if (payment <= interest) break;
		interestPaid += interest;
		paid += payment;
		balance = due - payment;
		if (months % 12 === 0 || balance <= .005) yearlyData.push({
			year: Math.ceil(months / 12),
			invested: Math.round(paid),
			returns: Math.round(interestPaid),
			balance: Math.round(balance)
		});
	}
	const cleared = balance <= .005;
	const firstInterest = cardBalance * rate;
	return {
		outputs: {
			totalMonths: cleared ? months : -1,
			totalInterestPaid: cleared ? Math.round(interestPaid) : -1,
			totalPaid: cleared ? Math.round(paid) : -1,
			firstPayment: Math.round(firstPayment)
		},
		yearlyData: cleared ? yearlyData : [],
		pieData: cleared ? [{
			name: "Card balance",
			value: cardBalance
		}, {
			name: "Interest and GST",
			value: Math.round(interestPaid)
		}] : [],
		insights: cleared ? [`Clearing ${formatINR(cardBalance)} takes ${months} months and costs ${formatINR(interestPaid)} in interest and GST.`, "This assumes no new spending on the card and no late fees."] : [`The payment is too low to clear the card. The first month’s interest and GST alone come to ${formatINR(firstInterest)}.`]
	};
};
// src/engine/formulas/balanceTransfer.ts
/** Compares the instalments left on a loan with the same balance and term at another lender. */
var balanceTransferFormula = (inputs) => {
	const { outstanding = 0, currentRate = 0, newRate = 0, remainingYears = 1, transferCost = 0 } = inputs;
	const months = Math.round(remainingYears * 12);
	const currentEmi = monthlyInstalment(outstanding, currentRate, months);
	const newEmi = monthlyInstalment(outstanding, newRate, months);
	const monthlySaving = currentEmi - newEmi;
	const netSaving = monthlySaving * months - transferCost;
	const payback = monthlySaving > 0 ? Math.ceil(transferCost / monthlySaving) : -1;
	const breakEvenMonths = payback > months ? -1 : payback;
	const yearlyData = [];
	for (let year = 1; year <= remainingYears; year++) {
		const stay = Math.round(currentEmi * year * 12);
		const move = Math.round(newEmi * year * 12 + transferCost);
		yearlyData.push({
			year,
			invested: stay,
			returns: move,
			balance: stay - move
		});
	}
	return {
		outputs: {
			netSaving: Math.round(netSaving),
			currentEmi: Math.round(currentEmi),
			newEmi: Math.round(newEmi),
			monthlySaving: Math.round(monthlySaving),
			breakEvenMonths
		},
		yearlyData,
		pieData: [],
		insights: [
			netSaving > 0 ? `Moving the loan saves ${formatINR(netSaving)} over ${remainingYears} years, after ${formatINR(transferCost)} in costs.` : `Moving the loan costs ${formatINR(-netSaving)} more than staying.`,
			...breakEvenMonths > 0 ? [`The lower EMI recovers the transfer costs in ${breakEvenMonths} months.`] : [],
			"Ask your current lender for a lower rate first. It is often cheaper than moving."
		]
	};
};
// src/engine/formulas/rentVsBuy.ts
/**
* Two people start with the same cash and spend the same each month. One buys; the other
* rents and invests the down payment and purchase costs. Whoever has the lower monthly
* cost invests the difference. After the chosen period we compare what each one owns.
*/
var rentVsBuyFormula = (inputs) => {
	const { homePrice = 0, downPaymentPercent = 0, purchaseCostPercent = 0, loanRate = 0, loanYears = 1, monthlyRent = 0, rentIncrease = 0, homeGrowth = 0, upkeepPercent = 0, investmentReturn = 0, years = 1 } = inputs;
	const downPayment = homePrice * downPaymentPercent / 100;
	const upfront = downPayment + homePrice * purchaseCostPercent / 100;
	const emi = monthlyInstalment(homePrice - downPayment, loanRate, loanYears * 12);
	const growth = 1 + investmentReturn / 1200;
	let loan = homePrice - downPayment;
	let renterFund = upfront;
	let buyerFund = 0;
	let breakEvenYear = -1;
	const yearlyData = [];
	for (let month = 1; month <= years * 12; month++) {
		const yearsPassed = Math.floor((month - 1) / 12);
		const rent = monthlyRent * Math.pow(1 + rentIncrease / 100, yearsPassed);
		const upkeep = homePrice * Math.pow(1 + homeGrowth / 100, yearsPassed) * upkeepPercent / 1200;
		const ownerCost = (month <= loanYears * 12 ? emi : 0) + upkeep;
		renterFund = (renterFund + Math.max(0, ownerCost - rent)) * growth;
		buyerFund = (buyerFund + Math.max(0, rent - ownerCost)) * growth;
		loan = month >= loanYears * 12 ? 0 : loan * (1 + loanRate / 1200) - emi;
		if (month % 12 === 0) {
			const year = month / 12;
			const buyer = Math.round(homePrice * Math.pow(1 + homeGrowth / 100, year) - loan + buyerFund);
			const renter = Math.round(renterFund);
			if (breakEvenYear < 0 && buyer >= renter) breakEvenYear = year;
			yearlyData.push({
				year,
				invested: renter,
				returns: buyer - renter,
				balance: buyer
			});
		}
	}
	const { invested: renterWealth, balance: buyerWealth, returns: buyingAhead } = yearlyData[yearlyData.length - 1];
	return {
		outputs: {
			buyingAhead,
			buyerWealth,
			renterWealth,
			breakEvenYear,
			emi: Math.round(emi),
			upfrontCash: Math.round(upfront)
		},
		yearlyData,
		pieData: [],
		insights: [
			buyingAhead >= 0 ? `After ${years} years, buying leaves you ${formatINR(buyingAhead)} better off than renting.` : `After ${years} years, renting and investing the difference leaves you ${formatINR(-buyingAhead)} better off than buying.`,
			"The result depends heavily on home price growth and investment returns. Try lower and higher values for both.",
			"Income tax, capital gains tax and the cost of selling the home are not included."
		]
	};
};
// src/engine/formulas/retirement.ts
/**
* Corpus = first year's expenses at retirement, paid at the start of each year and rising
* with inflation, discounted at the return earned after retirement.
* The monthly investment fills whatever today's savings will not cover.
*/
var retirementFormula = (inputs) => {
	const { currentAge = 30, monthlyExpenses = 0, inflationRate = 0, currentSavings = 0, returnBefore = 0, returnAfter = 0 } = inputs;
	const retirementAge = Math.max(currentAge + 1, inputs.retirementAge ?? 60);
	const lifeExpectancy = Math.max(retirementAge + 1, inputs.lifeExpectancy ?? 85);
	const yearsToGo = retirementAge - currentAge;
	const yearsRetired = lifeExpectancy - retirementAge;
	const firstYearExpenses = monthlyExpenses * 12 * Math.pow(1 + inflationRate / 100, yearsToGo);
	const step = (1 + inflationRate / 100) / (1 + returnAfter / 100);
	let corpus = 0;
	for (let year = 0; year < yearsRetired; year++) corpus += firstYearExpenses * Math.pow(step, year);
	const growth = 1 + returnBefore / 1200;
	const months = yearsToGo * 12;
	const savingsLater = currentSavings * Math.pow(growth, months);
	let perRupee = 0;
	for (let month = 0; month < months; month++) perRupee = (perRupee + 1) * growth;
	const monthlyInvestment = Math.max(0, corpus - savingsLater) / perRupee;
	const yearlyData = [];
	let balance = currentSavings;
	for (let month = 1; month <= months; month++) {
		balance = (balance + monthlyInvestment) * growth;
		if (month % 12 === 0) {
			const invested = Math.round(currentSavings + monthlyInvestment * month);
			yearlyData.push({
				year: month / 12,
				invested,
				returns: Math.round(balance) - invested,
				balance: Math.round(balance)
			});
		}
	}
	const last = yearlyData[yearlyData.length - 1];
	const adjusted = retirementAge !== inputs.retirementAge || lifeExpectancy !== inputs.lifeExpectancy;
	return {
		outputs: {
			corpusNeeded: Math.round(corpus),
			monthlyInvestment: Math.round(monthlyInvestment),
			monthlyExpensesAtRetirement: Math.round(firstYearExpenses / 12),
			savingsAtRetirement: Math.round(savingsLater)
		},
		yearlyData,
		pieData: [{
			name: "You put in",
			value: last.invested
		}, {
			name: "Growth",
			value: last.returns
		}],
		insights: [
			...adjusted ? [`The ages have to be in order, so this uses retirement at ${retirementAge} and planning until ${lifeExpectancy}.`] : [],
			`Expenses of ${formatINR(monthlyExpenses)} a month today become ${formatINR(firstYearExpenses / 12)} a month by age ${retirementAge}.`,
			monthlyInvestment > 0 ? `Investing ${formatINR(monthlyInvestment)} a month for ${yearsToGo} years gets you to ${formatINR(corpus)}, along with what you have saved.` : "At this return, what you have already saved covers the full amount."
		]
	};
};
// src/engine/formulas/oldVsNewRegime.ts
var OLD_STANDARD_DEDUCTION = 5e4;
var OLD_REBATE_THRESHOLD = 5e5;
/** ageGroup 0: under 60, 1: 60 to 79, 2: 80 and over. Only the tax-free limit differs. */
function oldRegimeTax(taxableIncome, ageGroup) {
	if (taxableIncome <= OLD_REBATE_THRESHOLD) return 0;
	return slabTax(taxableIncome, [
		{
			upTo: [
				25e4,
				3e5,
				5e5
			][ageGroup] ?? 25e4,
			rate: 0
		},
		{
			upTo: 5e5,
			rate: .05
		},
		{
			upTo: 1e6,
			rate: .2
		},
		{
			upTo: 1e400,
			rate: .3
		}
	]) * (1 + CESS_RATE);
}
var oldVsNewRegimeFormula = (inputs) => {
	const { grossSalary = 0, ageGroup = 0, section80C = 0, section80D = 0, hraExemption = 0, homeLoanInterest = 0, otherDeductions = 0 } = inputs;
	const deductions = section80C + section80D + hraExemption + homeLoanInterest + otherDeductions;
	const oldTaxWith = (amount) => oldRegimeTax(Math.max(0, grossSalary - OLD_STANDARD_DEDUCTION - amount), ageGroup);
	const newTax = Math.round(newRegimeTax(Math.max(0, grossSalary - NEW_REGIME_STANDARD_DEDUCTION)).total);
	const oldTax = Math.round(oldTaxWith(deductions));
	const saving = Math.abs(newTax - oldTax);
	const cheaperRegime = newTax < oldTax ? 1 : oldTax < newTax ? 2 : 0;
	const needed = oldTaxWith(0) <= newTax ? 0 : Math.ceil(firstWhere(0, grossSalary, (amount) => oldTaxWith(amount) <= newTax));
	const tax = Math.min(newTax, oldTax);
	return {
		outputs: {
			cheaperRegime,
			taxSaving: saving,
			newRegimeTax: newTax,
			oldRegimeTax: oldTax,
			deductionsNeeded: needed
		},
		yearlyData: [],
		pieData: [{
			name: "Salary after tax",
			value: grossSalary - tax
		}, {
			name: "Income tax",
			value: tax
		}],
		insights: [cheaperRegime === 0 ? `Both regimes give the same tax: ${formatINR(newTax)}.` : `The ${cheaperRegime === 1 ? "new" : "old"} regime costs ${formatINR(saving)} less for the year.`, `You entered ${formatINR(deductions)} of deductions. The old regime matches the new one once they reach about ${formatINR(needed)}, on top of its ${formatINR(OLD_STANDARD_DEDUCTION)} standard deduction.`]
	};
};
// src/engine/formulaRegistry.ts
/**
* Every formula, keyed by the `formulaKey` in a calculator's config.
*
* To add a calculator:
*   1. Write a formula in src/engine/formulas/ and register it here
*   2. Add its config to src/data/calculatorConfigs/moreConfigs.ts
*   3. Add its explanation and example to src/data/formulaText.ts
*   4. Name its table columns in src/utils/formatters.ts if the usual ones don't fit
* The pages, search, sitemap, PDF and CSV pick it up from there.
*/
var formulaRegistry = {
	sip: sipFormula,
	emi: emiFormula,
	fd: fdFormula,
	incomeTaxNew: incomeTaxNewRegimeFormula,
	ppf: ppfFormula,
	rd: rdFormula,
	hra: hraFormula,
	lumpsum: lumpsumFormula,
	cagr: cagrFormula,
	xirr: xirrFormula,
	stepUpSip: stepUpSipFormula,
	loanEligibility: loanEligibilityFormula,
	epf: epfFormula,
	nps: npsFormula,
	ssy: ssyFormula,
	savingsInterest: savingsInterestFormula,
	gratuity: gratuityFormula,
	tdsOnSalary: tdsOnSalaryFormula,
	gst: gstFormula,
	capitalGains: capitalGainsFormula,
	fire: fireFormula,
	emergencyFund: emergencyFundFormula,
	netWorth: netWorthFormula,
	budget: budgetFormula,
	debtPayoff: debtPayoffFormula,
	futureValue: futureValueFormula,
	presentValue: presentValueFormula,
	goalPlanning: goalPlanningFormula,
	wealth: wealthFormula,
	humanLifeValue: humanLifeValueFormula,
	breakEven: breakEvenFormula,
	roi: roiFormula,
	profitMargin: profitMarginFormula,
	termInsuranceCoverage: termInsuranceCoverageFormula,
	healthInsuranceCoverage: healthInsuranceCoverageFormula,
	swp: swpFormula,
	goldLoan: goldLoanFormula,
	prepayment: prepaymentFormula,
	advanceTax: advanceTaxFormula,
	mutualFundComparison: mutualFundComparisonFormula,
	realEstateCapitalGains: realEstateCapitalGainsFormula,
	debtFundCapitalGains: debtFundCapitalGainsFormula,
	goldCapitalGains: goldCapitalGainsFormula,
	businessValuation: businessValuationFormula,
	brokerage: brokerageFormula,
	dividendYield: dividendYieldFormula,
	fnoMarginEstimator: fnoMarginEstimatorFormula,
	expenseRatioImpact: expenseRatioImpactFormula,
	premiumPaymentComparison: premiumPaymentComparisonFormula,
	simpleInterest: simpleInterestFormula,
	compoundInterest: compoundInterestFormula,
	inflation: inflationFormula,
	stockAverage: stockAverageFormula,
	nsc: nscFormula,
	kvp: kvpFormula,
	scss: scssFormula,
	postOfficeMis: postOfficeMisFormula,
	flatVsReducing: flatVsReducingFormula,
	creditCardPayoff: creditCardPayoffFormula,
	balanceTransfer: balanceTransferFormula,
	rentVsBuy: rentVsBuyFormula,
	retirement: retirementFormula,
	oldVsNewRegime: oldVsNewRegimeFormula
};
function getFormula(formulaKey) {
	const formula = formulaRegistry[formulaKey];
	if (!formula) throw new Error(`No formula registered for formulaKey "${formulaKey}". Did you forget to register it in formulaRegistry.ts?`);
	return formula;
}
// src/previewCard.tsx
var DARK = "#261310";
var GROUND = {
	investment: "#f9b417",
	loans: "#3db4d2",
	banking: "#b9ca35",
	tax: "#ee76ab",
	"personal-finance": "#aea3e6",
	insurance: "#b3b5aa",
	business: "#7a4632"
};
var STYLE = `
  .art-line, .art-draw { fill: none; stroke: var(--art-a); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
  .art-ink { stroke: var(--art-ink); }
  .art-slice { transform: translate(10px, -14px); }
`;
/** Breaks a title into lines, smaller if needed, using the renderer's own measurements. */
function setTitle(title, width, measure) {
	for (let size = 84;; size -= 6) {
		const lines = [""];
		for (const word of title.split(" ")) {
			const longer = (lines.at(-1) + " " + word).trim();
			if (lines.at(-1) && measure(longer, size) > width) lines.push(word);
			else lines[lines.length - 1] = longer;
		}
		if (size <= 48 || lines.length * size <= 340 && lines.every((line) => measure(line, size) <= width)) return {
			size,
			lines
		};
	}
}
/** What each page's 1200 × 630 preview shows: a topic drawing, or a calculator's answer to its starting example. */
function subject(path) {
	const [, section, name, sub] = path.split("/");
	if (section === "blog" && name) {
		const topic = topicOf(name === "topic" ? sub : findPost(name).category.slug);
		return {
			colour: topic.colour,
			label: name === "topic" ? "Guides" : topic.name,
			topic: topic.slug
		};
	}
	if (section === "blog") return {
		colour: "personal-finance",
		label: "Guides",
		topic: "books"
	};
	const config = section === "calculators" ? sampleCalculatorConfigs[name] : void 0;
	if (config) {
		const output = config.outputs.find((item) => item.highlight) ?? config.outputs[0];
		const { outputs } = getFormula(config.formulaKey)(Object.fromEntries(config.inputs.map((input) => [input.key, input.defaultValue])));
		return {
			colour: config.category.slug,
			label: config.category.name,
			result: {
				label: output.label,
				value: formatResult(output.key, outputs[output.key], output.unit)
			}
		};
	}
	return {
		colour: section === "calculators" && sub ? sub : "investment",
		label: section === "calculators" ? "Free calculators" : "Free financial calculators for India"
	};
}
function previewCard({ path, title, measure }) {
	const { colour, label, topic, result } = subject(path);
	const ground = GROUND[colour];
	const ink = colour === "business" ? "#ffffff" : DARK;
	const art = {
		a: ink,
		b: colour === "business" ? "#fef0cc" : "#ffffff",
		c: colour === "business" ? "#f9b417" : colour === "tax" ? "#7a4632" : "#d81b66",
		ink: DARK
	};
	const { size, lines } = setTitle(title, topic ? 610 : 520, measure);
	const top = 325 - (lines.length - 1) * size * 1.06 / 2 + size * .34;
	const resultSize = result ? Math.min(76, 330 / measure(result.value, 1)) : 0;
	const labelSize = result ? Math.min(27, 330 / measure(result.label, 1)) : 0;
	return {
		variables: {
			"--art-a": art.a,
			"--art-b": art.b,
			"--art-c": art.c,
			"--art-ink": art.ink
		},
		svg: /* @__PURE__ */ jsxs("svg", {
			xmlns: "http://www.w3.org/2000/svg",
			width: "1200",
			height: "630",
			viewBox: "0 0 1200 630",
			fontFamily: "Figtree",
			children: [
				/* @__PURE__ */ jsx("style", { children: STYLE }),
				/* @__PURE__ */ jsx("rect", {
					width: "1200",
					height: "630",
					fill: ground
				}),
				!topic && /* @__PURE__ */ jsx("g", {
					transform: "translate(560 -165) scale(2.4)",
					fill: "none",
					stroke: ink,
					strokeWidth: "0.8",
					opacity: "0.4",
					children: engraving(colour).map((d) => /* @__PURE__ */ jsx("path", { d }, d.slice(0, 40)))
				}),
				/* @__PURE__ */ jsxs("svg", {
					x: "64",
					y: "52",
					width: "64",
					height: "64",
					viewBox: "0 0 64 64",
					children: [/* @__PURE__ */ jsx("circle", {
						cx: "32",
						cy: "32",
						r: "32",
						fill: ink === DARK ? "#ffffff" : "#f9b417"
					}), /* @__PURE__ */ jsx(UncleMark, {})]
				}),
				/* @__PURE__ */ jsx("text", {
					x: "146",
					y: "97",
					fontSize: "36",
					fontWeight: "700",
					fill: ink,
					children: "RupeeUncle"
				}),
				lines.map((line, i) => /* @__PURE__ */ jsx("text", {
					x: "64",
					y: top + i * size * 1.06,
					fontSize: size,
					fontWeight: "700",
					letterSpacing: -size * .02,
					fill: ink,
					children: line
				}, line)),
				/* @__PURE__ */ jsx("text", {
					x: "64",
					y: "570",
					fontSize: "30",
					fill: ink,
					children: label
				}),
				topic && /* @__PURE__ */ jsx("svg", {
					x: "690",
					y: "150",
					width: "470",
					height: "329",
					viewBox: "0 0 200 140",
					overflow: "visible",
					children: DRAWINGS[topic]
				}),
				result && /* @__PURE__ */ jsxs(Fragment, { children: [
					/* @__PURE__ */ jsx("rect", {
						x: "716",
						y: "196",
						width: "420",
						height: "238",
						rx: "8",
						fill: "#ffffff"
					}),
					/* @__PURE__ */ jsx("text", {
						x: "760",
						y: "256",
						fontSize: labelSize,
						fill: DARK,
						children: result.label
					}),
					/* @__PURE__ */ jsx("text", {
						x: "760",
						y: "344",
						fontSize: resultSize,
						fontWeight: "700",
						letterSpacing: -resultSize * .02,
						fill: "#b01256",
						children: result.value
					}),
					/* @__PURE__ */ jsx("text", {
						x: "760",
						y: "396",
						fontSize: "24",
						fill: "#6b5a57",
						children: "With our example amounts"
					})
				] })
			]
		})
	};
}
// src/prerender.tsx
var paths = [
	"/",
	"/calculators",
	"/blog",
	"/about-us",
	"/contact-us",
	"/privacy-policy",
	"/terms-and-conditions",
	"/disclaimer",
	"/cookie-policy",
	"/affiliate-disclosure",
	"/dmca-policy",
	...CATEGORY_META.map(({ slug }) => "/calculators/category/" + slug),
	...Object.keys(sampleCalculatorConfigs).map((slug) => "/calculators/" + slug),
	...TOPICS.map(({ slug }) => "/blog/topic/" + slug),
	...posts.map(({ slug }) => "/blog/" + slug)
];
function page(path, collect) {
	return /* @__PURE__ */ jsx(StaticRouter, {
		location: path,
		children: /* @__PURE__ */ jsx(SeoContext.Provider, {
			value: collect,
			children: /* @__PURE__ */ jsx(App, {})
		})
	});
}
function head(props) {
	const { title, meta, url } = pageTags(props);
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx("title", { children: title }),
		url && /* @__PURE__ */ jsx("link", {
			rel: "canonical",
			href: url
		}),
		Object.entries(meta).map(([name, content]) => content && (isProperty(name) ? /* @__PURE__ */ jsx("meta", {
			property: name,
			content
		}, name) : /* @__PURE__ */ jsx("meta", {
			name,
			content
		}, name)))
	] });
}
export { track as A, scheduleHeaders as C, CALCULATOR_COUNT as D, useRecentCalculations as E, CATEGORIES as O, isInputVisible as S, SITE, readInputs as T, formatCompactINR as _, posts as a, formatNumberIN as b, JsonLd as c, Photo as d, TopicArt as f, RollingAmount as g, Slider as h, head, loadNote as i, UncleMark as j, sampleCalculatorConfigs as k, useSeo as l, topicOf as m, Engraving as n, relatedTo as o, TOPICS as p, page, paths, previewCard, previewPath, findPost as r, BreadcrumbData as s, getFormula as t, PostRow as u, formatINR as v, inputHash as w, formatResult as x, formatInput as y };
