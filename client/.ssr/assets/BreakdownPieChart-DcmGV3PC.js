import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { n as tooltipStyle, t as legendText } from "./chartStyle-DYQiU7bn.js";
import { v as formatINR } from "../prerender.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/charts/BreakdownPieChart.tsx
var COLORS = [
	1,
	2,
	3,
	4,
	5,
	6
].map((n) => `var(--chart-${n})`);
function BreakdownPieChart({ data }) {
	return /* @__PURE__ */ jsx("div", {
		className: "h-80 w-full",
		role: "img",
		"aria-label": "Breakdown: " + data.map((d) => d.name + " " + formatINR(d.value)).join(", "),
		children: /* @__PURE__ */ jsx(ResponsiveContainer, {
			width: "100%",
			height: "100%",
			children: /* @__PURE__ */ jsxs(PieChart, { children: [
				/* @__PURE__ */ jsx(Pie, {
					data,
					dataKey: "value",
					nameKey: "name",
					cx: "50%",
					cy: "50%",
					innerRadius: 70,
					outerRadius: 110,
					stroke: "var(--paper)",
					strokeWidth: 3,
					animationDuration: 600,
					children: data.map((_, index) => /* @__PURE__ */ jsx(Cell, { fill: COLORS[index % COLORS.length] }, index))
				}),
				/* @__PURE__ */ jsx(Tooltip, {
					formatter: (value) => formatINR(Number(value)),
					contentStyle: tooltipStyle,
					itemStyle: { color: "var(--ink)" }
				}),
				/* @__PURE__ */ jsx(Legend, {
					itemSorter: null,
					iconType: "circle",
					formatter: legendText
				})
			] })
		})
	});
}
export { BreakdownPieChart as default };
