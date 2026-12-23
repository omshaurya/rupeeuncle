import { t as PageBand } from "./PageBand-wThz5MjH.js";
import { l as useSeo } from "../prerender.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// src/pages/AboutUsPage.tsx
var VALUES = [
	{
		title: "Accuracy first",
		body: "See the inputs and formula behind an estimate, then change one assumption at a time to understand the result."
	},
	{
		title: "Built for India",
		body: "Check the financial year and rate assumptions before using an estimate. Rules and rates can change."
	},
	{
		title: "Free, no signup",
		body: "Every calculator is free to use, with no account, login, or paywall."
	},
	{
		title: "Honest about limits",
		body: "Where no public formula exists (like insurance premiums or business valuation), we say so plainly instead of faking precision."
	}
];
function AboutUsPage() {
	useSeo({
		title: "About Us: Free Money Tools for India",
		description: "RupeeUncle is a free, India-specific financial calculator platform built for accuracy and clarity.",
		canonicalPath: "/about-us"
	});
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(PageBand, {
		title: "About RupeeUncle",
		intro: "A free collection of calculators for investments, loans, banking, tax, insurance, personal finance and business, made for the Indian market."
	}), /* @__PURE__ */ jsxs("div", {
		className: "wrap",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "prose-article",
			children: [
				/* @__PURE__ */ jsx("h2", {
					id: "why-we-built-this",
					children: "Why We Built This"
				}),
				/* @__PURE__ */ jsx("p", { children: "Most financial calculators available online fall into one of two problems: they're generic templates not adapted for Indian tax rules and instruments (PPF, NPS, Sukanya Samriddhi, HRA exemption), or they're accurate but locked behind signups, ads-before-results, or paywalls. We wanted something different — calculators that are specific to how money actually works in India, free to use instantly, with no account required." }),
				/* @__PURE__ */ jsx("h2", {
					id: "how-we-verify",
					children: "How to Check an Estimate"
				}),
				/* @__PURE__ */ jsx("p", { children: "Look for the formula explanation and worked example on each calculator page. Compare the interest rate, compounding frequency and payment timing with your own agreement. For tax estimates, check the financial year and confirm any exclusions with the Income Tax Department." }),
				/* @__PURE__ */ jsx("h2", {
					id: "not-financial-advice",
					children: "What This Site Is Not"
				}),
				/* @__PURE__ */ jsxs("p", { children: [
					"RupeeUncle is an information and calculation tool, not a financial advisory service. We are not SEBI-registered investment advisors, and nothing here should be taken as personalized financial, tax, or legal advice. See our",
					" ",
					/* @__PURE__ */ jsx("a", {
						href: "/disclaimer",
						children: "Disclaimer"
					}),
					" for more detail."
				] })
			]
		}), /* @__PURE__ */ jsx("dl", {
			className: "mt-14 grid border-t border-ink sm:grid-cols-2 sm:gap-x-12",
			children: VALUES.map(({ title, body }) => /* @__PURE__ */ jsxs("div", {
				className: "border-b border-rule py-5",
				children: [/* @__PURE__ */ jsx("dt", {
					className: "text-xl font-bold",
					children: title
				}), /* @__PURE__ */ jsx("dd", {
					className: "mt-1 max-w-prose leading-relaxed text-muted",
					children: body
				})]
			}, title))
		})]
	})] });
}
export { AboutUsPage as default };
