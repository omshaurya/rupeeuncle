import { t as LegalPageLayout } from "./LegalPageLayout-L8QufzNV.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/pages/DisclaimerPage.tsx
function DisclaimerPage() {
	return /* @__PURE__ */ jsxs(LegalPageLayout, {
		title: "Disclaimer",
		description: "RupeeUncle's calculators are for informational purposes only and are not financial advice.",
		canonicalPath: "/disclaimer",
		lastUpdated: "24 June 2026",
		children: [
			/* @__PURE__ */ jsx("p", { children: "The information and calculators provided on RupeeUncle are for general informational and educational purposes only. They do not constitute financial, investment, tax, legal, or insurance advice of any kind." }),
			/* @__PURE__ */ jsx("h2", {
				id: "not-a-substitute",
				children: "Not a Substitute for Professional Advice"
			}),
			/* @__PURE__ */ jsx("p", { children: "Every individual's financial situation is different. A calculator can only work with the numbers you enter — it cannot account for your complete financial picture, risk tolerance, dependents, existing obligations, or future plans. Always consult a SEBI-registered investment advisor, chartered accountant, or other qualified professional before making investment, tax, loan, or insurance decisions." }),
			/* @__PURE__ */ jsx("h2", {
				id: "estimates-only",
				children: "Calculations Are Estimates"
			}),
			/* @__PURE__ */ jsx("p", { children: "Outputs from any calculator on this site — SIP projections, EMI amounts, tax liability, insurance coverage recommendations, and all others — are estimates based on the assumptions and inputs you provide. Actual results from a bank, insurer, fund house, or the Income Tax Department may differ due to factors this calculator cannot model, including individual underwriting, prevailing rates at the time of your actual transaction, and rule changes after publication." }),
			/* @__PURE__ */ jsx("h2", {
				id: "no-guarantee-of-returns",
				children: "No Guarantee of Investment Returns"
			}),
			/* @__PURE__ */ jsx("p", { children: "Mutual fund, stock market, and other investment-related calculators use assumed rates of return for illustration. Past performance and assumed rates do not guarantee future results. All market-linked investments carry risk, including risk of loss of principal." }),
			/* @__PURE__ */ jsx("h2", {
				id: "regulatory-figures",
				children: "Tax and Regulatory Figures"
			}),
			/* @__PURE__ */ jsx("p", { children: "Tax slabs, GST rates, RBI lending norms, and other regulatory figures referenced on this site reflect the rules in effect at the time of writing and are updated periodically, not in real time. Always verify current figures with the official source (Income Tax Department, GST Council, RBI) before relying on them." }),
			/* @__PURE__ */ jsx("h2", {
				id: "no-liability",
				children: "No Liability"
			}),
			/* @__PURE__ */ jsx("p", { children: "RupeeUncle and its operators accept no liability for any loss, financial or otherwise, arising from decisions made using information or calculators on this site." }),
			/* @__PURE__ */ jsx("h2", {
				id: "contact",
				children: "Contact"
			}),
			/* @__PURE__ */ jsxs("p", { children: [
				"Questions about this disclaimer? Reach out via our",
				" ",
				/* @__PURE__ */ jsx("a", {
					href: "/contact-us",
					children: "Contact Us"
				}),
				" page."
			] })
		]
	});
}
export { DisclaimerPage as default };
