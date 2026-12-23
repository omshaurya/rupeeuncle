import { Link } from "react-router-dom";
import { n as Engraving } from "../prerender.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/ui/PageBand.tsx
/** The coloured strip at the top of a page, in the category's banknote colour. */
function PageBand({ title, intro, category, art, trail = [] }) {
	return /* @__PURE__ */ jsxs("header", {
		"data-cat": category,
		className: "relative overflow-hidden bg-cat text-on-cat print:bg-transparent",
		children: [!art && /* @__PURE__ */ jsx(Engraving, {
			figure: category ?? "investment",
			className: "absolute -right-24 top-1/2 w-[26rem] -translate-y-1/2 opacity-45 max-sm:-right-56 max-sm:opacity-30 sm:right-4 sm:w-[34rem] lg:right-16"
		}), /* @__PURE__ */ jsxs("div", {
			className: "wrap relative py-10 sm:py-14",
			children: [trail.length > 0 && /* @__PURE__ */ jsx("nav", {
				"aria-label": "Breadcrumb",
				className: "mb-5 print:hidden",
				children: /* @__PURE__ */ jsx("ol", {
					className: "flex flex-wrap gap-x-2 font-semibold",
					children: trail.map(({ label, to }, i) => /* @__PURE__ */ jsxs("li", {
						className: "flex gap-2",
						children: [i > 0 && /* @__PURE__ */ jsx("span", {
							"aria-hidden": "true",
							children: "/"
						}), /* @__PURE__ */ jsx(Link, {
							to,
							className: "underline decoration-1 underline-offset-4 hover:decoration-2",
							children: label
						})]
					}, to))
				})
			}), /* @__PURE__ */ jsxs("div", {
				className: "flex items-center justify-between gap-10",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ jsx("h1", {
						className: "rise max-w-3xl text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl",
						children: title
					}, title), intro && /* @__PURE__ */ jsx("p", {
						className: "mt-4 max-w-xl text-lg leading-snug",
						children: intro
					})]
				}), art && /* @__PURE__ */ jsx("div", {
					className: "hidden w-64 shrink-0 md:block lg:w-80",
					children: art
				})]
			})]
		})]
	});
}
export { PageBand as t };
