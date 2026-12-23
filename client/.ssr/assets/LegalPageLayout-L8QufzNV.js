import { t as PageBand } from "./PageBand-wThz5MjH.js";
import { l as useSeo } from "../prerender.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// src/components/legal/LegalPageLayout.tsx
/**
* Shared layout for legal/policy pages (Privacy, Terms, Disclaimer, Cookie Policy,
* Affiliate Disclosure, DMCA). These pages share identical structure — title, last-
* updated date, prose content — so this is the one place that defines it, rather than
* duplicating the same header/SEO/typography wiring six times.
*/
function LegalPageLayout({ title, description, canonicalPath, lastUpdated, children }) {
	useSeo({
		title,
		description,
		canonicalPath
	});
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(PageBand, {
		title,
		category: "insurance",
		intro: "Last updated: " + lastUpdated
	}), /* @__PURE__ */ jsx("div", {
		className: "wrap",
		children: /* @__PURE__ */ jsx("div", {
			className: "prose-article pt-6",
			children
		})
	})] });
}
export { LegalPageLayout as t };
