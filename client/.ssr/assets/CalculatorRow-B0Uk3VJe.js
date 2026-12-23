import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/calculators/CalculatorRow.tsx
function CalculatorRow({ slug, name, shortDescription, category }) {
	return /* @__PURE__ */ jsx("li", {
		"data-reveal": true,
		"data-cat": category,
		className: "border-b border-rule",
		children: /* @__PURE__ */ jsxs(Link, {
			to: `/calculators/${slug}`,
			className: "group relative grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-4 transition-[padding,background-color,color] duration-200 hover:bg-cat hover:px-4 hover:text-on-cat focus-visible:bg-cat focus-visible:px-4 focus-visible:text-on-cat md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_auto]",
			children: [
				/* @__PURE__ */ jsx("span", {
					className: "text-lg font-bold leading-snug",
					children: name
				}),
				/* @__PURE__ */ jsx(ArrowRight, {
					size: 20,
					className: "transition-transform duration-200 group-hover:translate-x-1 md:order-last"
				}),
				/* @__PURE__ */ jsx("span", {
					className: "col-span-2 leading-snug text-muted group-hover:text-on-cat group-focus-visible:text-on-cat md:col-span-1",
					children: shortDescription
				})
			]
		})
	});
}
export { CalculatorRow as t };
