import { Link, useParams, useSearchParams } from "react-router-dom";
import { t as CalculatorRow } from "./CalculatorRow-B0Uk3VJe.js";
import { t as PageBand } from "./PageBand-wThz5MjH.js";
import { D as CALCULATOR_COUNT, O as CATEGORIES, l as useSeo } from "../prerender.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// src/pages/CalculatorsListPage.tsx
function CalculatorsListPage() {
	const [searchParams] = useSearchParams();
	const { category } = useParams();
	const active = category ?? searchParams.get("category");
	const current = CATEGORIES.find((c) => c.slug === active);
	const heading = current ? current.name + " Calculators" : "All Financial Calculators";
	const intro = current ? `Explore ${current.calculators.length} free calculators. ${current.blurb}` : `Compare ${CALCULATOR_COUNT} free tools for investments, loans, banking, tax, personal finance, insurance and business in India.`;
	useSeo({
		title: heading + " for India",
		description: intro,
		canonicalPath: current ? "/calculators/category/" + current.slug : "/calculators",
		noindex: !!active && !current
	});
	const tab = "flex min-h-11 items-center whitespace-nowrap rounded px-4 font-semibold";
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(PageBand, {
		title: heading,
		intro,
		category: current?.slug,
		trail: [{
			label: "Home",
			to: "/"
		}, ...current ? [{
			label: "Calculators",
			to: "/calculators"
		}] : []]
	}), /* @__PURE__ */ jsxs("div", {
		className: "wrap",
		children: [
			/* @__PURE__ */ jsxs("nav", {
				"aria-label": "Calculator categories",
				className: "-mx-5 flex gap-1 overflow-x-auto px-5 py-4 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0",
				children: [/* @__PURE__ */ jsx(Link, {
					to: "/calculators",
					"aria-current": !active ? "page" : void 0,
					className: `${tab} ${!active ? "bg-ink text-paper" : "hover:bg-tint"}`,
					children: "All"
				}), CATEGORIES.map(({ slug, name }) => /* @__PURE__ */ jsx(Link, {
					to: "/calculators/category/" + slug,
					"aria-current": active === slug ? "page" : void 0,
					className: `${tab} ${active === slug ? "bg-ink text-paper" : "hover:bg-tint"}`,
					children: name
				}, slug))]
			}),
			active && !current && /* @__PURE__ */ jsxs("p", {
				className: "py-16 text-lg",
				children: [
					"There’s no category called “",
					active,
					"”. ",
					/* @__PURE__ */ jsx(Link, {
						to: "/calculators",
						className: "link",
						children: "View all calculators"
					})
				]
			}),
			(active ? CATEGORIES.filter((c) => c === current) : CATEGORIES).map(({ slug, name, blurb, calculators }) => /* @__PURE__ */ jsxs("section", {
				id: slug,
				className: current ? "pt-4" : "grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-4 pt-14 lg:grid-cols-[17rem_minmax(0,1fr)]",
				children: [!current && /* @__PURE__ */ jsxs("div", {
					"data-cat": slug,
					className: "self-start rounded bg-cat p-5 text-on-cat lg:sticky lg:top-20",
					children: [/* @__PURE__ */ jsx("h2", {
						className: "text-2xl font-extrabold",
						children: name
					}), /* @__PURE__ */ jsx("p", {
						className: "mt-1 leading-snug",
						children: blurb
					})]
				}), /* @__PURE__ */ jsx("ul", {
					className: "border-t border-ink",
					children: calculators.map((calc) => /* @__PURE__ */ jsx(CalculatorRow, {
						slug: calc.slug,
						name: calc.name,
						shortDescription: calc.shortDescription,
						category: slug
					}, calc.slug))
				})]
			}, slug))
		]
	})] });
}
export { CalculatorsListPage as default };
