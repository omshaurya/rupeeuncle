import { t as LegalPageLayout } from "./LegalPageLayout-L8QufzNV.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/pages/AffiliateDisclosurePage.tsx
function AffiliateDisclosurePage() {
	return /* @__PURE__ */ jsxs(LegalPageLayout, {
		title: "Affiliate Disclosure",
		description: "How RupeeUncle uses affiliate links, when we may earn a commission, and why it never changes what you pay.",
		canonicalPath: "/affiliate-disclosure",
		lastUpdated: "24 June 2026",
		children: [
			/* @__PURE__ */ jsx("p", { children: "In the interest of full transparency: some links on RupeeUncle — for example, in comparison tables for credit cards, demat accounts, loans, or insurance products — may be affiliate links." }),
			/* @__PURE__ */ jsx("h2", {
				id: "what-this-means",
				children: "What This Means"
			}),
			/* @__PURE__ */ jsxs("p", { children: [
				"If you click an affiliate link and then sign up for or purchase a product, we may earn a commission from the financial institution or platform involved. This comes at ",
				/* @__PURE__ */ jsx("strong", { children: "no extra cost to you" }),
				" — the price or terms you receive are the same whether you use our link or go directly to the provider."
			] }),
			/* @__PURE__ */ jsx("h2", {
				id: "how-we-choose",
				children: "How We Choose What to Feature"
			}),
			/* @__PURE__ */ jsx("p", { children: "We aim to feature products we believe are genuinely useful based on publicly available terms, rates, and features. That said, affiliate relationships can create an incentive to feature certain products — we encourage you to compare multiple options and read the provider's own terms directly before making a decision, rather than relying solely on our comparison." }),
			/* @__PURE__ */ jsx("h2", {
				id: "calculators-are-independent",
				children: "Our Calculators Are Not Affected"
			}),
			/* @__PURE__ */ jsx("p", { children: "Affiliate relationships have no bearing on how our calculators compute results. Every formula on this site is built and verified independently of any commercial relationship — a calculator never adjusts its output to favor an affiliate partner." }),
			/* @__PURE__ */ jsx("h2", {
				id: "contact",
				children: "Contact"
			}),
			/* @__PURE__ */ jsxs("p", { children: [
				"Questions about our affiliate relationships? Reach out via our",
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
export { AffiliateDisclosurePage as default };
