import { Suspense, lazy, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { A as track, C as scheduleHeaders, E as useRecentCalculations, S as isInputVisible, SITE, T as readInputs, a as posts, c as JsonLd, g as RollingAmount, h as Slider, k as sampleCalculatorConfigs, l as useSeo, s as BreadcrumbData, t as getFormula, v as formatINR, w as inputHash, x as formatResult } from "../prerender.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { Check, Download, FileSpreadsheet, Printer, Share2 } from "lucide-react";
import { n as RelatedCalculators, r as FaqAccordion, t as RelatedPosts } from "./RelatedPosts-qwrmYzdA.js";
import { t as PageBand } from "./PageBand-wThz5MjH.js";
// src/components/calculators/CalculatorInputForm.tsx
function formatDisplay(value, unit) {
	if (unit === "%" || unit === "yrs" || unit === "months") return String(value);
	return value.toLocaleString("en-IN");
}
function parseRaw(str) {
	return Number(str.replace(/,/g, "").trim()) || 0;
}
/**
* Renders a calculator's input form purely from its `inputs` config array.
* This is the core of "calculators only define inputs/formula/labels" — no
* calculator-specific form code exists anywhere in the app. The only exception is the
* `showIf` conditional-visibility check above, which is itself still fully generic —
* it reads field names/values from the config, never a specific calculator's key names.
*/
function NumericInput({ def, value, onChange }) {
	const [focused, setFocused] = useState(false);
	const [raw, setRaw] = useState("");
	const input = useRef(null);
	useLayoutEffect(() => {
		if (focused) input.current?.select();
	}, [focused]);
	const displayValue = focused ? raw : formatDisplay(value, def.unit);
	return /* @__PURE__ */ jsxs("div", {
		className: "flex h-11 w-36 shrink-0 sm:w-40 items-center rounded border border-muted bg-sheet px-3 text-lg font-bold tabular-nums has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-link",
		children: [
			def.unit === "₹" && /* @__PURE__ */ jsx("span", {
				className: "text-muted",
				children: "₹"
			}),
			/* @__PURE__ */ jsx("input", {
				ref: input,
				"aria-label": def.label + " value",
				type: "text",
				inputMode: "decimal",
				value: displayValue,
				onFocus: () => {
					setRaw(String(value));
					setFocused(true);
				},
				onBlur: () => {
					const parsed = parseRaw(raw);
					onChange(Math.min(Math.max(parsed, def.min ?? 0), def.max ?? 1e9));
					setFocused(false);
				},
				onChange: (e) => {
					setRaw(e.target.value);
					const number = Number(e.target.value.replace(/,/g, ""));
					if (e.target.value.trim() && number >= (def.min ?? 0) && number <= (def.max ?? 1e9)) onChange(number);
				},
				onKeyDown: (e) => {
					if (e.key === "Enter") e.target.blur();
				},
				className: "w-full min-w-0 flex-1 bg-transparent text-right outline-none"
			}),
			def.unit && def.unit !== "₹" && /* @__PURE__ */ jsx("span", {
				className: "ml-1.5 font-semibold text-muted",
				children: def.unit
			})
		]
	});
}
function CalculatorInputForm({ inputDefs, values, onChange }) {
	return /* @__PURE__ */ jsx("div", {
		className: "space-y-5",
		children: inputDefs.filter((def) => isInputVisible(def, values)).map((def) => {
			const value = values[def.key] ?? def.defaultValue;
			const help = def.helpText ? def.key + "-help" : void 0;
			return /* @__PURE__ */ jsxs("div", { children: [def.type === "select" ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("label", {
				htmlFor: def.key,
				className: "mb-2 block font-semibold leading-snug",
				children: def.label
			}), /* @__PURE__ */ jsx("select", {
				id: def.key,
				value,
				"aria-describedby": help,
				onChange: (e) => onChange(def.key, Number(e.target.value)),
				className: "field",
				children: def.options?.map((opt) => /* @__PURE__ */ jsx("option", {
					value: opt.value,
					children: opt.label
				}, String(opt.value)))
			})] }) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-center justify-between gap-3 sm:gap-4",
				children: [/* @__PURE__ */ jsx("label", {
					htmlFor: def.key,
					className: "min-w-0 font-semibold leading-snug [overflow-wrap:anywhere]",
					children: def.label
				}), /* @__PURE__ */ jsx(NumericInput, {
					def,
					value,
					onChange: (v) => onChange(def.key, v)
				})]
			}), /* @__PURE__ */ jsx(Slider, {
				id: def.key,
				min: def.min ?? 0,
				max: def.max ?? 1e7,
				step: def.step ?? 1,
				value,
				onChange: (v) => onChange(def.key, v),
				"aria-describedby": help,
				"aria-valuetext": (def.unit === "₹" ? "₹" : "") + formatDisplay(value, def.unit) + (def.unit && def.unit !== "₹" ? " " + def.unit : "")
			})] }), def.helpText && /* @__PURE__ */ jsx("p", {
				id: help,
				className: "mt-1 text-sm leading-snug text-muted",
				children: def.helpText
			})] }, def.key);
		})
	});
}
// src/components/calculators/ResultsCard.tsx
/** The main answer, large, with the figures behind it underneath. */
function ResultsCard({ outputDefs, outputs, ref }) {
	const main = outputDefs.find((def) => def.highlight) ?? outputDefs[0];
	const rest = outputDefs.filter((def) => def !== main);
	const show = (def) => /* @__PURE__ */ jsx(RollingAmount, {
		value: outputs[def.key],
		format: (value) => formatResult(def.key, value, def.unit)
	});
	return /* @__PURE__ */ jsxs("div", {
		ref,
		className: "@container",
		children: [/* @__PURE__ */ jsxs("dl", { children: [/* @__PURE__ */ jsx("dt", {
			className: "text-lg font-semibold",
			children: main.label
		}), /* @__PURE__ */ jsx("dd", {
			"data-testid": "main-result",
			className: "text-[clamp(2.25rem,11cqw,5.5rem)] font-extrabold leading-[1.05] tracking-[-0.03em] tabular-nums [overflow-wrap:anywhere]",
			children: show(main)
		})] }), rest.length > 0 && /* @__PURE__ */ jsx("dl", {
			className: "mt-6 grid grid-cols-[repeat(auto-fit,minmax(min(11rem,100%),1fr))] gap-x-8 border-t border-ink",
			children: rest.map((def) => /* @__PURE__ */ jsxs("div", {
				className: "border-b border-rule py-3",
				children: [/* @__PURE__ */ jsx("dt", {
					className: "leading-snug text-muted",
					children: def.label
				}), /* @__PURE__ */ jsx("dd", {
					className: "text-2xl font-bold tracking-[-0.02em] tabular-nums [overflow-wrap:anywhere]",
					children: show(def)
				})]
			}, def.key))
		})]
	});
}
// src/components/calculators/ProjectionTable.tsx
function ProjectionTable({ data, headers }) {
	const keys = [
		"year",
		"invested",
		"returns",
		"balance"
	];
	return /* @__PURE__ */ jsx("div", {
		tabIndex: 0,
		role: "region",
		"aria-label": "Schedule",
		className: "max-h-[34rem] overflow-auto border-y border-ink print:max-h-none",
		children: /* @__PURE__ */ jsxs("table", {
			className: "w-full text-right text-[0.9375rem] tabular-nums sm:text-base",
			children: [/* @__PURE__ */ jsx("thead", {
				className: "sticky top-0 bg-paper",
				children: /* @__PURE__ */ jsx("tr", { children: headers.map((title) => title && /* @__PURE__ */ jsx("th", {
					scope: "col",
					className: "border-b border-rule px-2 py-3 font-bold leading-tight first:pl-0 first:text-left last:pr-1 sm:px-3",
					children: title
				}, title)) })
			}), /* @__PURE__ */ jsx("tbody", { children: data.map((row) => /* @__PURE__ */ jsx("tr", {
				className: "border-b border-rule last:border-0",
				children: keys.map((key, i) => headers[i] && /* @__PURE__ */ jsx("td", {
					className: "whitespace-nowrap px-2 py-2.5 first:pl-0 first:text-left last:pr-1 sm:px-3",
					children: i === 0 ? row.year : formatINR(row[key])
				}, key))
			}, row.year)) })]
		})
	});
}
// src/components/calculators/CalculatorActionBar.tsx
function CalculatorActionBar({ onDownloadPdf, onDownloadCsv, onPrint, onShare, shareUrl }) {
	const [copied, setCopied] = useState(false);
	const [failed, setFailed] = useState(false);
	const download = async (save) => {
		try {
			setFailed(false);
			await save();
		} catch {
			setFailed(true);
		}
	};
	const [manual, setManual] = useState(false);
	const handleShare = async () => {
		try {
			await onShare();
			setCopied(true);
			setManual(false);
			setTimeout(() => setCopied(false), 2e3);
		} catch {
			setManual(true);
		}
	};
	const button = "flex min-h-12 items-center justify-center gap-2 rounded border border-ink px-4 font-semibold transition-colors hover:bg-ink hover:text-paper";
	return /* @__PURE__ */ jsxs("div", {
		className: "print:hidden",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-2 gap-2 sm:flex sm:flex-wrap",
				children: [
					/* @__PURE__ */ jsxs("button", {
						onClick: () => download(onDownloadPdf),
						className: button,
						children: [/* @__PURE__ */ jsx(Download, { size: 18 }), "PDF"]
					}),
					/* @__PURE__ */ jsxs("button", {
						onClick: () => download(onDownloadCsv),
						className: button,
						children: [/* @__PURE__ */ jsx(FileSpreadsheet, { size: 18 }), "CSV"]
					}),
					/* @__PURE__ */ jsxs("button", {
						onClick: onPrint,
						className: button,
						children: [/* @__PURE__ */ jsx(Printer, { size: 18 }), "Print"]
					}),
					/* @__PURE__ */ jsxs("button", {
						onClick: handleShare,
						className: button,
						children: [copied ? /* @__PURE__ */ jsx(Check, { size: 18 }) : /* @__PURE__ */ jsx(Share2, { size: 18 }), /* @__PURE__ */ jsx("span", {
							"aria-live": "polite",
							children: copied ? "Link copied" : "Copy link"
						})]
					})
				]
			}),
			/* @__PURE__ */ jsx("p", {
				className: "mt-2 text-sm text-muted",
				children: "Anyone with the link can see the amounts you entered."
			}),
			failed && /* @__PURE__ */ jsx("p", {
				role: "alert",
				className: "mt-3 font-semibold",
				children: "The report couldn’t be made. Check your connection and try again."
			}),
			manual && /* @__PURE__ */ jsxs("label", {
				className: "mt-3 block font-semibold",
				children: ["Copy this link", /* @__PURE__ */ jsx("input", {
					readOnly: true,
					className: "field mt-1 font-normal",
					value: shareUrl(),
					onFocus: (e) => e.target.select()
				})]
			})
		]
	});
}
// src/components/charts/DeferredChart.tsx
function DeferredChart({ children, pie }) {
	const ref = useRef(null);
	const [visible, setVisible] = useState(false);
	useEffect(() => {
		if (!("IntersectionObserver" in window)) {
			setVisible(true);
			return;
		}
		const observer = new IntersectionObserver((entries) => {
			if (entries.some((entry) => entry.isIntersecting)) {
				observer.disconnect();
				setVisible(true);
			}
		}, { rootMargin: "200px" });
		observer.observe(ref.current);
		return () => observer.disconnect();
	}, []);
	return /* @__PURE__ */ jsx("div", {
		className: `overflow-x-clip ${pie ? "h-80" : "h-96"}`,
		ref,
		children: visible && /* @__PURE__ */ jsx(Suspense, {
			fallback: null,
			children
		})
	});
}
// src/components/calculators/CalculatorRunner.tsx
var ProjectionLineChart = lazy(() => import("./ProjectionLineChart-CKYD8wsZ.js"));
var BreakdownPieChart = lazy(() => import("./BreakdownPieChart-DcmGV3PC.js"));
var YearlyBarChart = lazy(() => import("./YearlyBarChart-CVufcYVh.js"));
function CalculatorRunner({ config }) {
	const formula = useMemo(() => getFormula(config.formulaKey), [config.formulaKey]);
	const { saveCalculation } = useRecentCalculations();
	const { search, hash } = useLocation();
	const initialInputs = useMemo(() => readInputs(config.inputs, search, hash), [
		config.inputs,
		search,
		hash
	]);
	const [inputs, setInputs] = useState(initialInputs);
	const used = useRef(false);
	useEffect(() => {
		setInputs(initialInputs);
	}, [initialInputs]);
	const result = useMemo(() => formula(inputs), [formula, inputs]);
	useEffect(() => {
		const timeout = setTimeout(() => saveCalculation(config.slug, config.name, inputs), 800);
		return () => clearTimeout(timeout);
	}, [
		inputs,
		config.slug,
		config.name,
		saveCalculation
	]);
	const handleInputChange = (key, value) => {
		if (value === inputs[key]) return;
		if (!used.current) track("calculator_used", config.slug);
		used.current = true;
		setInputs((prev) => ({
			...prev,
			[key]: value
		}));
	};
	const handleDownloadPdf = async () => {
		const { exportToPDF } = await import("./pdfEngine-BwuhE7Id.js");
		await exportToPDF(config, inputs, result);
		track("report_download", config.slug);
	};
	const handleDownloadCsv = async () => {
		const { exportToCSV } = await import("./csvEngine-DEBNry1V.js");
		exportToCSV(config, inputs, result);
		track("report_download", config.slug);
	};
	const handlePrint = () => window.print();
	const shareUrl = () => window.location.origin + window.location.pathname + inputHash(inputs);
	const handleShare = async () => {
		await navigator.clipboard.writeText(shareUrl());
		track("share", config.slug);
	};
	const headers = scheduleHeaders(config.formulaKey);
	const lineKeys = [
		"invested",
		"returns",
		"balance"
	];
	const lineColors = [
		"var(--chart-1)",
		"var(--chart-2)",
		"var(--chart-3)"
	];
	const hasLine = config.chartTypes.includes("line") && result.yearlyData.length > 0;
	const hasPie = config.chartTypes.includes("pie") && result.pieData.length > 0;
	const hasBar = config.chartTypes.includes("bar") && headers[0] === "Year" && config.generatesYearlyTable && result.yearlyData.length > 0;
	const hasTable = config.generatesYearlyTable && result.yearlyData.length > 0;
	const hasInsights = result.insights && result.insights.length > 0;
	const main = config.outputs.find((def) => def.highlight) ?? config.outputs[0];
	const results = useRef(null);
	const form = useRef(null);
	const [showMini, setShowMini] = useState(false);
	useEffect(() => {
		const seen = /* @__PURE__ */ new Map();
		const observer = new IntersectionObserver((entries) => {
			for (const entry of entries) seen.set(entry.target, entry.isIntersecting);
			setShowMini(!!seen.get(form.current) && !seen.get(results.current));
		});
		observer.observe(form.current);
		observer.observe(results.current);
		return () => observer.disconnect();
	}, []);
	const title = "mb-4 text-xl font-bold";
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("div", {
		className: "grid grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-10 lg:grid-cols-[minmax(20rem,25rem)_minmax(0,1fr)]",
		children: [/* @__PURE__ */ jsxs("div", {
			ref: form,
			className: "self-start rounded bg-tint p-5 sm:p-7 lg:sticky lg:top-20 lg:max-h-[calc(100dvh-6rem)] lg:overflow-y-auto print:hidden",
			children: [/* @__PURE__ */ jsx("h2", {
				className: "mb-5 text-xl font-bold",
				children: "Your numbers"
			}), /* @__PURE__ */ jsx(CalculatorInputForm, {
				inputDefs: config.inputs,
				values: inputs,
				onChange: handleInputChange
			})]
		}), /* @__PURE__ */ jsxs("div", {
			className: "min-w-0 space-y-12",
			children: [
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(ResultsCard, {
					ref: results,
					outputDefs: config.outputs,
					outputs: result.outputs
				}), hasInsights && /* @__PURE__ */ jsx("ul", {
					className: "mt-6 max-w-[65ch] space-y-2 leading-relaxed",
					children: result.insights.map((insight) => /* @__PURE__ */ jsx("li", { children: insight }, insight))
				})] }),
				/* @__PURE__ */ jsx(CalculatorActionBar, {
					onDownloadPdf: handleDownloadPdf,
					onDownloadCsv: handleDownloadCsv,
					onPrint: handlePrint,
					onShare: handleShare,
					shareUrl
				}),
				hasLine && /* @__PURE__ */ jsxs("section", { children: [/* @__PURE__ */ jsx("h3", {
					className: title,
					children: "How it changes over time"
				}), /* @__PURE__ */ jsx(DeferredChart, { children: /* @__PURE__ */ jsx(ProjectionLineChart, {
					data: result.yearlyData,
					lines: lineKeys.map((key, i) => ({
						key,
						label: headers[i + 1],
						color: lineColors[i]
					})).filter((line) => line.label)
				}) })] }),
				(hasPie || hasBar) && /* @__PURE__ */ jsxs("div", {
					className: hasPie && hasBar ? "grid gap-12 xl:grid-cols-[2fr_3fr]" : "",
					children: [hasPie && /* @__PURE__ */ jsxs("section", {
						className: "min-w-0",
						children: [/* @__PURE__ */ jsx("h3", {
							className: title,
							children: "Breakdown"
						}), /* @__PURE__ */ jsx(DeferredChart, {
							pie: true,
							children: /* @__PURE__ */ jsx(BreakdownPieChart, { data: result.pieData })
						})]
					}), hasBar && /* @__PURE__ */ jsxs("section", {
						className: "min-w-0",
						children: [/* @__PURE__ */ jsx("h3", {
							className: title,
							children: "Year by year"
						}), /* @__PURE__ */ jsx(DeferredChart, { children: /* @__PURE__ */ jsx(YearlyBarChart, {
							data: result.yearlyData,
							bars: [{
								key: "invested",
								label: headers[1],
								color: "var(--chart-1)"
							}, {
								key: "returns",
								label: headers[2],
								color: "var(--chart-2)"
							}].filter((bar) => bar.label)
						}) })]
					})]
				}),
				hasTable && /* @__PURE__ */ jsxs("section", { children: [/* @__PURE__ */ jsx("h3", {
					className: title,
					children: headers[0] === "Year" ? "Yearly schedule" : headers[0] + " breakdown"
				}), /* @__PURE__ */ jsx(ProjectionTable, {
					data: result.yearlyData,
					headers
				})] }),
				(config.formulaExplanation || config.exampleCalculation) && /* @__PURE__ */ jsxs("div", {
					className: "grid gap-x-12 gap-y-8 border-t border-ink pt-6 md:grid-cols-2",
					children: [config.formulaExplanation && /* @__PURE__ */ jsxs("section", { children: [/* @__PURE__ */ jsx("h3", {
						className: "mb-2 text-xl font-bold",
						children: "The formula"
					}), /* @__PURE__ */ jsx("p", {
						className: "leading-relaxed text-muted [overflow-wrap:anywhere]",
						children: config.formulaExplanation
					})] }), config.exampleCalculation && /* @__PURE__ */ jsxs("section", { children: [/* @__PURE__ */ jsx("h3", {
						className: "mb-2 text-xl font-bold",
						children: "A worked example"
					}), /* @__PURE__ */ jsx("p", {
						className: "leading-relaxed text-muted [overflow-wrap:anywhere]",
						children: config.exampleCalculation
					})] })]
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-sm text-muted",
					children: "Results are estimates for information only. They aren’t financial advice."
				})
			]
		})]
	}), /* @__PURE__ */ jsx("div", {
		"aria-hidden": "true",
		className: `fixed inset-x-0 bottom-0 z-30 bg-cat text-on-cat transition-transform duration-200 lg:hidden print:hidden ${showMini ? "" : "translate-y-full"}`,
		children: /* @__PURE__ */ jsxs("div", {
			className: "wrap flex items-baseline justify-between gap-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]",
			children: [/* @__PURE__ */ jsx("span", {
				className: "min-w-0 leading-tight",
				children: main.label
			}), /* @__PURE__ */ jsx("span", {
				className: "shrink-0 text-2xl font-extrabold tracking-[-0.03em] tabular-nums",
				children: formatResult(main.key, result.outputs[main.key], main.unit)
			})]
		})
	})] });
}
// src/pages/CalculatorPage.tsx
var searchTitles = {
	"sip-calculator": "SIP Calculator for Monthly Mutual Fund Returns",
	"emi-calculator": "EMI Calculator for Home, Car and Personal Loans",
	"fd-calculator": "FD Calculator for Fixed Deposit Interest and Maturity",
	"rd-calculator": "RD Calculator for Recurring Deposit Maturity",
	"ppf-calculator": "PPF Calculator for Interest and Maturity Amount",
	"income-tax-calculator-new-regime": "Income Tax Calculator FY 2025-26 (New Regime)",
	"lumpsum-calculator": "Lumpsum Calculator for Mutual Fund Returns",
	"fire-calculator": "FIRE Calculator for Early Retirement in India",
	"home-loan-calculator": "Home Loan EMI Calculator with Repayment Schedule",
	"cagr-calculator": "CAGR Calculator for Annualised Investment Returns"
};
function CalculatorPage() {
	const { slug } = useParams();
	const config = slug && Object.prototype.hasOwnProperty.call(sampleCalculatorConfigs, slug) ? sampleCalculatorConfigs[slug] : null;
	useSeo({
		title: config ? searchTitles[config.slug] ?? config.name : "Calculator not found",
		noindex: !config,
		description: !config ? "Free financial calculator" : config.shortDescription.length < 90 ? config.shortDescription + " Free, with the formula, a worked example and a PDF report." : config.shortDescription,
		canonicalPath: `/calculators/${slug}`
	});
	const relatedCalculators = useMemo(() => {
		if (!config?.category) return [];
		return Object.values(sampleCalculatorConfigs).filter((c) => c.slug !== config.slug && c.category?.slug === config.category?.slug).slice(0, 3).map((c) => ({
			slug: c.slug,
			name: c.name,
			shortDescription: c.shortDescription,
			icon: c.icon
		}));
	}, [config]);
	const relatedPosts = posts.filter((post) => post.relatedCalculators.some((calc) => calc.slug === slug)).slice(0, 3);
	if (!config) return /* @__PURE__ */ jsxs("div", {
		className: "wrap py-20",
		children: [
			/* @__PURE__ */ jsx("h1", {
				className: "text-4xl font-extrabold",
				children: "Calculator not found"
			}),
			/* @__PURE__ */ jsx("p", {
				className: "mt-3 text-lg text-muted",
				children: "There isn’t a calculator at this address. It may have moved."
			}),
			/* @__PURE__ */ jsx(Link, {
				to: "/calculators",
				className: "btn-primary mt-6",
				children: "Browse all calculators"
			})
		]
	});
	const { category } = config;
	return /* @__PURE__ */ jsxs("div", {
		"data-cat": category?.slug,
		children: [
			/* @__PURE__ */ jsx(JsonLd, { data: {
				"@type": "WebApplication",
				name: config.name,
				description: config.shortDescription,
				url: SITE + "/calculators/" + config.slug,
				applicationCategory: "FinanceApplication",
				operatingSystem: "Any",
				offers: {
					"@type": "Offer",
					price: "0",
					priceCurrency: "INR"
				}
			} }),
			/* @__PURE__ */ jsx(BreadcrumbData, { items: [
				["Calculators", "/calculators"],
				...category ? [[category.name, "/calculators/category/" + category.slug]] : [],
				[config.name, "/calculators/" + config.slug]
			] }),
			/* @__PURE__ */ jsx(PageBand, {
				title: config.name,
				intro: config.shortDescription,
				category: category?.slug,
				trail: [
					{
						label: "Home",
						to: "/"
					},
					{
						label: "Calculators",
						to: "/calculators"
					},
					...category ? [{
						label: category.name,
						to: "/calculators/category/" + category.slug
					}] : []
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "wrap pt-8 sm:pt-10",
				children: [
					["incomeTaxNew", "tdsOnSalary"].includes(config.formulaKey) && /* @__PURE__ */ jsxs("p", {
						className: "mb-8 max-w-3xl rounded bg-brand-soft p-4",
						children: [
							"This estimate covers ordinary salary income for resident individuals in FY 2025–26. It excludes surcharge and special-rate income.",
							" ",
							/* @__PURE__ */ jsx("a", {
								className: "link",
								href: "https://www.incometax.gov.in/iec/foportal/help/individual/return-applicable-1",
								children: "Check the Income Tax Department’s rates"
							}),
							"."
						]
					}),
					config.formulaKey === "oldVsNewRegime" && /* @__PURE__ */ jsxs("p", {
						className: "mb-8 max-w-3xl rounded bg-brand-soft p-4",
						children: [
							"This covers salary income of up to ₹50 lakh for resident individuals. The rates are the same in FY 2025–26 and FY 2026–27. It leaves out surcharge, special-rate income and employer NPS contributions.",
							" ",
							/* @__PURE__ */ jsx("a", {
								className: "link",
								href: "https://www.incometax.gov.in/iec/foportal/help/individual/return-applicable-1",
								children: "Check the Income Tax Department’s rates"
							}),
							"."
						]
					}),
					/* @__PURE__ */ jsx(CalculatorRunner, { config }, config.slug),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-16 grid gap-x-16 gap-y-14 lg:grid-cols-2",
						children: [config.longDescription && /* @__PURE__ */ jsxs("section", { children: [/* @__PURE__ */ jsx("h2", {
							className: "mb-3 text-2xl font-bold",
							children: "About this calculator"
						}), /* @__PURE__ */ jsx("p", {
							className: "max-w-[65ch] text-lg leading-relaxed",
							children: config.longDescription
						})] }), config.faqs && config.faqs.length > 0 && /* @__PURE__ */ jsx(FaqAccordion, { faqs: config.faqs })]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-16 space-y-16 print:hidden",
						children: [/* @__PURE__ */ jsx(RelatedCalculators, { calculators: relatedCalculators }), /* @__PURE__ */ jsx(RelatedPosts, { posts: relatedPosts })]
					})
				]
			})
		]
	});
}
export { CalculatorPage as default };
