import type { CalculationResult, CalculatorConfig } from "../types/calculator";
import { scheduleHeaders } from "./formatters";

export interface Series {
  key: "invested" | "returns" | "balance";
  label: string;
  /** Position in the chart palette, from 1. */
  color: number;
}

/** Which charts a result has. The page and the PDF report both use this, so they always match. */
export function chartsFor(config: CalculatorConfig, result: CalculationResult) {
  const headers = scheduleHeaders(config.formulaKey);
  const series = (["invested", "returns", "balance"] as const)
    .map((key, i): Series => ({ key, label: headers[i + 1], color: i + 1 }))
    .filter(item => item.label);
  const hasRows = result.yearlyData.length > 0;
  const has = (type: "line" | "pie" | "bar") => config.chartTypes.includes(type);
  return {
    line: has("line") && hasRows ? series : [],
    // Rows that are not years, such as tax slabs, have no yearly bars.
    bar: has("bar") && hasRows && config.generatesYearlyTable && headers[0] === "Year"
      ? series.filter(item => item.key !== "balance") : [],
    pie: has("pie") ? result.pieData.filter(part => part.value > 0) : [],
  };
}
