import { formatResult, readOutput, isInputVisible, scheduleHeaders } from "../utils/formatters";
import Papa from "papaparse";
import type { CalculationResult, CalculatorConfig, FormulaInputs } from "../types/calculator";

/**
 * Generates and triggers download of a CSV file containing:
 * 1. The user's input values
 * 2. The headline output results
 * 3. The full year-wise projection table
 *
 * This is intentionally generic — it works for ANY calculator config + result,
 * so adding a new calculator never requires touching this file.
 */
export function exportToCSV(
  config: CalculatorConfig,
  inputs: FormulaInputs,
  result: CalculationResult
): void {
  const rows: Record<string, string | number>[] = [];

  rows.push({ Section: "Calculator", Value: config.name });
  rows.push({ Section: "", Value: "" });

  rows.push({ Section: "INPUTS", Value: "" });
  config.inputs.filter(def => isInputVisible(def, inputs)).forEach((inputDef) => {
    const value = inputs[inputDef.key];
    rows.push({
      Section: inputDef.label,
      Value: inputDef.options?.find(option => option.value === value)?.label ?? value ?? "",
    });
  });

  rows.push({ Section: "", Value: "" });
  rows.push({ Section: "RESULTS", Value: "" });
  config.outputs.forEach((outputDef) => {
    const { label, value } = readOutput(outputDef, result.outputs[outputDef.key]);
    const text = formatResult(outputDef.key, value, outputDef.unit);
    rows.push({
      Section: label + (outputDef.unit ? " (" + outputDef.unit + ")" : ""),
      Value: /^[A-Z]/.test(text) ? text : value, // some results are words, such as "Never"
    });
  });

  rows.push({ Section: "", Value: "" });

  const headers = scheduleHeaders(config.formulaKey);
  const summary = Papa.unparse(rows, { header: false });
  const includeSchedule = config.generatesYearlyTable && result.yearlyData.length > 0;
  const schedule = includeSchedule ? Papa.unparse([
    headers.filter(Boolean),
    ...result.yearlyData.map(row =>
      [row.year, row.invested, row.returns, row.balance].filter((_, i) => headers[i])
    ),
  ]) : "";
  const fullCsv = "\uFEFF" + summary + (schedule ? "\r\n\r\n" + schedule : "");

  downloadFile(fullCsv, `${config.slug}-report.csv`, "text/csv;charset=utf-8;");
}

function downloadFile(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
