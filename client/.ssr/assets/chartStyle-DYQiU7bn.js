import { jsx } from "react/jsx-runtime";
// src/components/charts/chartStyle.tsx
var tooltipStyle = {
	background: "var(--sheet)",
	border: "1px solid var(--ink)",
	borderRadius: 4,
	color: "var(--ink)"
};
/** Legend labels stay in the text colour; only the dot carries the series colour. */
var legendText = (label) => /* @__PURE__ */ jsx("span", {
	style: {
		color: "var(--ink)",
		fontSize: 14
	},
	children: label
});
export { tooltipStyle as n, legendText as t };
