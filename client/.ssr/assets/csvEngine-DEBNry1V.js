import { C as scheduleHeaders, S as isInputVisible, x as formatResult } from "../prerender.js";
import Papa from "papaparse";
// src/engine/csvEngine.ts
/**
* Generates and triggers download of a CSV file containing:
* 1. The user's input values
* 2. The headline output results
* 3. The full year-wise projection table
*
* This is intentionally generic — it works for ANY calculator config + result,
* so adding a new calculator never requires touching this file.
*/
function exportToCSV(config, inputs, result) {
	const rows = [];
	rows.push({
		Section: "Calculator",
		Value: config.name
	});
	rows.push({
		Section: "",
		Value: ""
	});
	rows.push({
		Section: "INPUTS",
		Value: ""
	});
	config.inputs.filter((def) => isInputVisible(def, inputs)).forEach((inputDef) => {
		const value = inputs[inputDef.key];
		rows.push({
			Section: inputDef.label,
			Value: inputDef.options?.find((option) => option.value === value)?.label ?? value ?? ""
		});
	});
	rows.push({
		Section: "",
		Value: ""
	});
	rows.push({
		Section: "RESULTS",
		Value: ""
	});
	config.outputs.forEach((outputDef) => {
		const value = result.outputs[outputDef.key];
		const text = formatResult(outputDef.key, value, outputDef.unit);
		rows.push({
			Section: outputDef.label + (outputDef.unit ? " (" + outputDef.unit + ")" : ""),
			Value: /^[A-Z]/.test(text) ? text : value
		});
	});
	rows.push({
		Section: "",
		Value: ""
	});
	const headers = scheduleHeaders(config.formulaKey);
	const summary = Papa.unparse(rows, { header: false });
	const schedule = config.generatesYearlyTable && result.yearlyData.length > 0 ? Papa.unparse([headers.filter(Boolean), ...result.yearlyData.map((row) => [
		row.year,
		row.invested,
		row.returns,
		row.balance
	].filter((_, i) => headers[i]))]) : "";
	downloadFile("﻿" + summary + (schedule ? "\r\n\r\n" + schedule : ""), `${config.slug}-report.csv`, "text/csv;charset=utf-8;");
}
function downloadFile(content, filename, mimeType) {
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
export { exportToCSV };
