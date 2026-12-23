import { Link } from "react-router-dom";
import { t as PageBand } from "./PageBand-wThz5MjH.js";
import { l as useSeo } from "../prerender.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// src/pages/NotFoundPage.tsx
function NotFoundPage() {
	useSeo({
		title: "Page Not Found",
		description: "The page you're looking for doesn't exist or has moved.",
		noindex: true
	});
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(PageBand, {
		title: "Page not found",
		intro: "This address doesn’t match any page. It may have moved, or the link may have a typo."
	}), /* @__PURE__ */ jsxs("div", {
		className: "wrap flex flex-wrap gap-3 py-10",
		children: [/* @__PURE__ */ jsx(Link, {
			to: "/calculators",
			className: "btn-primary",
			children: "Browse all calculators"
		}), /* @__PURE__ */ jsx(Link, {
			to: "/",
			className: "btn-secondary",
			children: "Go to the home page"
		})]
	})] });
}
export { NotFoundPage as default };
