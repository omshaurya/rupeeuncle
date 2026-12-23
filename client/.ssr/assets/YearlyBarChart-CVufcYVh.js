import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { n as tooltipStyle, t as legendText } from "./chartStyle-DYQiU7bn.js";
import { _ as formatCompactINR, v as formatINR } from "../prerender.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/charts/YearlyBarChart.tsx
function YearlyBarChart({ data, bars }) {
	return /* @__PURE__ */ jsx("div", {
		className: "h-96 w-full",
		role: "img",
		"aria-label": "Year-wise bar chart",
		children: /* @__PURE__ */ jsx(ResponsiveContainer, {
			width: "100%",
			height: "100%",
			children: /* @__PURE__ */ jsxs(BarChart, {
				data,
				margin: {
					top: 8,
					right: 8,
					left: 0,
					bottom: 0
				},
				children: [
					/* @__PURE__ */ jsx(CartesianGrid, {
						vertical: false,
						stroke: "var(--rule)"
					}),
					/* @__PURE__ */ jsx(XAxis, {
						dataKey: "year",
						tickFormatter: (y) => `Yr ${y}`,
						minTickGap: 16,
						tick: {
							fontSize: 13,
							fill: "var(--muted)"
						},
						tickLine: false,
						axisLine: false
					}),
					/* @__PURE__ */ jsx(YAxis, {
						tickFormatter: (v) => formatCompactINR(v),
						tick: {
							fontSize: 13,
							fill: "var(--muted)"
						},
						tickLine: false,
						axisLine: false,
						width: 64
					}),
					/* @__PURE__ */ jsx(Tooltip, {
						formatter: (value) => formatINR(Number(value)),
						labelFormatter: (y) => `Year ${y}`,
						contentStyle: tooltipStyle
					}),
					/* @__PURE__ */ jsx(Legend, {
						itemSorter: null,
						iconType: "circle",
						formatter: legendText
					}),
					bars.map((bar) => /* @__PURE__ */ jsx(Bar, {
						dataKey: bar.key,
						name: bar.label,
						fill: bar.color,
						radius: [
							2,
							2,
							0,
							0
						],
						animationDuration: 600
					}, bar.key))
				]
			})
		})
	});
}
export { YearlyBarChart as default };
