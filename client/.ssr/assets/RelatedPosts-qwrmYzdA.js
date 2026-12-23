import { c as JsonLd, k as sampleCalculatorConfigs, u as PostRow } from "../prerender.js";
import { t as CalculatorRow } from "./CalculatorRow-B0Uk3VJe.js";
import { jsx, jsxs } from "react/jsx-runtime";
import { Plus } from "lucide-react";
// src/components/calculators/FaqAccordion.tsx
function FaqAccordion({ faqs }) {
	if (faqs.length === 0) return null;
	const faqSchema = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: faqs.map((faq) => ({
			"@type": "Question",
			name: faq.question,
			acceptedAnswer: {
				"@type": "Answer",
				text: faq.answer
			}
		}))
	};
	return /* @__PURE__ */ jsxs("section", { children: [
		/* @__PURE__ */ jsx("h2", {
			className: "mb-3 text-2xl font-bold",
			children: "Common questions"
		}),
		/* @__PURE__ */ jsx("div", {
			className: "border-t border-ink",
			children: faqs.map((faq, index) => /* @__PURE__ */ jsxs("details", {
				open: index === 0,
				className: "group border-b border-rule",
				children: [/* @__PURE__ */ jsxs("summary", {
					className: "flex list-none items-center justify-between gap-6 py-4 text-lg font-semibold leading-snug [&::-webkit-details-marker]:hidden",
					children: [faq.question, /* @__PURE__ */ jsx(Plus, {
						size: 20,
						className: "shrink-0 transition-transform duration-200 group-open:rotate-45"
					})]
				}), /* @__PURE__ */ jsx("p", {
					className: "max-w-[65ch] pb-5 leading-relaxed text-muted",
					children: faq.answer
				})]
			}, faq.question))
		}),
		/* @__PURE__ */ jsx(JsonLd, { data: faqSchema })
	] });
}
// src/components/blog/RelatedCalculators.tsx
function RelatedCalculators({ calculators }) {
	if (calculators.length === 0) return null;
	return /* @__PURE__ */ jsxs("section", { children: [/* @__PURE__ */ jsx("h2", {
		className: "mb-3 text-2xl font-bold",
		children: "Related calculators"
	}), /* @__PURE__ */ jsx("ul", {
		className: "border-t border-ink",
		children: calculators.map((calc) => /* @__PURE__ */ jsx(CalculatorRow, {
			slug: calc.slug,
			name: calc.name,
			shortDescription: calc.shortDescription,
			category: sampleCalculatorConfigs[calc.slug]?.category?.slug
		}, calc.slug))
	})] });
}
// src/components/blog/RelatedPosts.tsx
function RelatedPosts({ posts }) {
	if (posts.length === 0) return null;
	return /* @__PURE__ */ jsxs("section", { children: [/* @__PURE__ */ jsx("h2", {
		className: "mb-3 text-2xl font-bold",
		children: "Read next"
	}), /* @__PURE__ */ jsx("ul", {
		className: "border-t border-ink",
		children: posts.map((post) => /* @__PURE__ */ jsx(PostRow, { post }, post.slug))
	})] });
}
export { RelatedCalculators as n, FaqAccordion as r, RelatedPosts as t };
