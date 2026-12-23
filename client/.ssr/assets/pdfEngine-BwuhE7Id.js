import jsPDF from "jspdf";
import { C as scheduleHeaders, S as isInputVisible, b as formatNumberIN, x as formatResult, y as formatInput } from "../prerender.js";
// src/assets/pdf/Figtree-Regular.ttf?url
var Figtree_Regular_default = "/assets/Figtree-Regular-B1e3K1Ap.ttf";
// src/assets/pdf/Figtree-Bold.ttf?url
var Figtree_Bold_default = "/assets/Figtree-Bold-llZ_zGv2.ttf";
// src/engine/pdfEngine.ts
var INK = [
	38,
	19,
	16
];
var ACCENT = [
	173,
	18,
	89
];
var GRAY = [
	106,
	87,
	83
];
var TINT = [
	254,
	246,
	226
];
var RULE = [
	226,
	214,
	202
];
var WHITE = [
	255,
	255,
	255
];
var MARIGOLD = [
	249,
	180,
	23
];
var MARGIN = 52;
var FOOTER_H = 52;
var TOP = 52;
var LEADING = 1.45;
var FONT = "Figtree";
/**
* The PDF standard fonts have no ₹, − or →. A line containing one of them came out
* letter-spaced and ran past the page edge, so the report carries its own font.
*/
async function loadFont(url) {
	const response = await fetch(url);
	if (!response.ok) throw new Error(`Report font failed to load (${response.status})`);
	const bytes = new Uint8Array(await response.arrayBuffer());
	let binary = "";
	for (const byte of bytes) binary += String.fromCharCode(byte);
	return btoa(binary);
}
var fonts;
function getFonts() {
	fonts ??= Promise.all([loadFont(Figtree_Regular_default), loadFont(Figtree_Bold_default)]).catch((error) => {
		fonts = void 0;
		throw error;
	});
	return fonts;
}
async function exportToPDF(config, inputs, result, siteName = "RupeeUncle") {
	const [regular, bold] = await getFonts();
	const doc = new jsPDF({
		unit: "pt",
		format: "a4",
		compress: true
	});
	doc.addFileToVFS("Figtree-Regular.ttf", regular);
	doc.addFont("Figtree-Regular.ttf", FONT, "normal");
	doc.addFileToVFS("Figtree-Bold.ttf", bold);
	doc.addFont("Figtree-Bold.ttf", FONT, "bold");
	doc.setProperties({
		title: `${config.name} report`,
		creator: siteName
	});
	const report = new Report(doc);
	report.header(siteName, config.name);
	report.section("Your inputs");
	for (const def of config.inputs) if (isInputVisible(def, inputs)) report.row(def.label, formatInput(def, inputs[def.key] ?? 0));
	report.section("Results");
	for (const def of config.outputs) report.row(def.label, formatResult(def.key, result.outputs[def.key] ?? 0, def.unit), def.highlight);
	if (result.insights?.length) {
		report.section("What this means");
		for (const insight of result.insights) report.paragraph(insight, true);
	}
	if (config.generatesYearlyTable && result.yearlyData.length > 0) {
		const headers = scheduleHeaders(config.formulaKey);
		report.section("Full schedule, in ₹");
		report.table(result.yearlyData, headers);
	}
	if (config.formulaExplanation) {
		report.section("How it is calculated");
		report.paragraph(config.formulaExplanation);
	}
	if (config.exampleCalculation) {
		report.section("Worked example");
		report.paragraph(config.exampleCalculation);
	}
	report.footers(siteName);
	report.watermark("rupeeuncle.com");
	doc.save(`${config.slug}-report.pdf`);
}
/** Lays blocks out from top to bottom. `y` is always the top of the next block. */
var Report = class {
	y = 0;
	doc;
	width;
	height;
	content;
	constructor(doc) {
		this.doc = doc;
		this.width = doc.internal.pageSize.getWidth();
		this.height = doc.internal.pageSize.getHeight();
		this.content = this.width - 104;
	}
	style(size, color, weight = "normal") {
		this.doc.setFont(FONT, weight);
		this.doc.setFontSize(size);
		this.doc.setTextColor(...color);
	}
	box(x, y, w, h, color) {
		this.doc.setFillColor(...color);
		this.doc.rect(x, y, w, h, "F");
	}
	/** Wraps to `width` in the current style, breaking any single word that is wider than the line. */
	wrap(text, width) {
		return this.doc.splitTextToSize(text, width);
	}
	/** Shrinks the current font until `text` fits on one line of `width`. */
	fit(text, size, width, min = 6) {
		while (this.doc.getTextWidth(text) > width && size > min) this.doc.setFontSize(size -= .5);
	}
	room(needed) {
		if (this.y + needed <= this.height - FOOTER_H) return false;
		this.doc.addPage();
		this.y = TOP;
		return true;
	}
	header(siteName, title) {
		this.box(0, 0, this.width, 76, INK);
		this.box(0, 76, this.width, 3, ACCENT);
		this.style(17, WHITE, "bold");
		this.doc.text(siteName, MARGIN, 36);
		this.style(9, MARIGOLD);
		this.doc.text("Free financial calculators for India", MARGIN, 53);
		this.y = 104;
		this.style(18, INK, "bold");
		for (const line of this.wrap(title, this.content)) {
			this.doc.text(line, MARGIN, this.y + 14);
			this.y += 23;
		}
		this.style(8.5, GRAY);
		const made = (/* @__PURE__ */ new Date()).toLocaleString("en-IN", {
			dateStyle: "long",
			timeStyle: "short"
		});
		this.doc.text(`Made on ${made}`, MARGIN, this.y + 10);
		this.y += 16;
	}
	section(title) {
		this.y += 20;
		this.room(70);
		this.style(12, ACCENT, "bold");
		this.doc.text(title, MARGIN, this.y + 11);
		this.box(MARGIN, this.y + 18, this.content, 1, ACCENT);
		this.y += 25;
	}
	row(label, value, highlight = false) {
		const pad = highlight ? 10 : 0;
		const weight = highlight ? "bold" : "normal";
		const size = 10;
		const line = size * LEADING;
		const inner = this.content - pad * 2;
		this.style(size, INK, "bold");
		const labelMax = inner * .55;
		const valueMax = inner - labelMax - 14;
		const values = this.wrap(value, valueMax);
		this.style(size, highlight ? INK : GRAY, weight);
		const labels = this.wrap(label, labelMax);
		const height = Math.max(labels.length, values.length) * line + 9;
		this.room(height);
		if (highlight) this.box(MARGIN, this.y, this.content, height, TINT);
		const base = this.y + 4.5 + size;
		labels.forEach((text, i) => this.doc.text(text, MARGIN + pad, base + i * line));
		this.style(size, highlight ? ACCENT : INK, "bold");
		values.forEach((text, i) => this.doc.text(text, this.width - MARGIN - pad, base + i * line, { align: "right" }));
		this.y += height;
		if (!highlight) this.box(MARGIN, this.y - .5, this.content, .5, RULE);
	}
	paragraph(text, bullet = false) {
		const size = 9.5;
		const line = size * LEADING;
		const indent = bullet ? 12 : 0;
		this.style(size, INK);
		this.wrap(text, this.content - indent).forEach((part, i) => {
			this.room(line);
			this.style(size, INK);
			if (bullet && i === 0) this.doc.text("•", MARGIN, this.y + size);
			this.doc.text(part, MARGIN + indent, this.y + size);
			this.y += line;
		});
		this.y += 5;
	}
	table(rows, headers) {
		const rowH = 17;
		const headH = 20;
		const columns = [
			{
				title: headers[0],
				value: (row) => String(row.year)
			},
			{
				title: headers[1],
				value: (row) => formatNumberIN(row.invested)
			},
			{
				title: headers[2],
				value: (row) => formatNumberIN(row.returns)
			},
			{
				title: headers[3],
				value: (row) => formatNumberIN(row.balance)
			}
		].filter((column) => column.title);
		const first = 70;
		const colW = (this.content - first) / (columns.length - 1);
		const cells = (texts, size, color, weight, height) => {
			texts.forEach((text, i) => {
				this.style(size, color, weight);
				this.fit(text, size, (i === 0 ? first : colW) - 12);
				const base = this.y + height / 2 + size * .35;
				if (i === 0) this.doc.text(text, 58, base);
				else this.doc.text(text, 122 + colW * i - 6, base, { align: "right" });
			});
			this.y += height;
		};
		const head = () => {
			this.box(MARGIN, this.y, this.content, headH, INK);
			cells(columns.map((column) => column.title), 9, WHITE, "bold", headH);
		};
		head();
		rows.forEach((row, index) => {
			if (this.room(rowH)) head();
			if (index % 2) this.box(MARGIN, this.y, this.content, rowH, TINT);
			cells(columns.map((column) => column.value(row)), 9, INK, "normal", rowH);
		});
	}
	/** Repeats faint slanted text over every page. Each copy sits fully inside the page. */
	watermark(text) {
		const angle = 35;
		this.style(12, INK, "bold");
		const length = this.doc.getTextWidth(text);
		const across = length * Math.cos(angle * Math.PI / 180);
		const up = length * Math.sin(angle * Math.PI / 180);
		const edge = 18;
		const columns = 4;
		const lines = 7;
		const stepX = (this.width - 36 - across) / 3.5;
		const stepY = (this.height - 36 - up) / 6;
		for (let page = 1; page <= this.doc.getNumberOfPages(); page++) {
			this.doc.setPage(page);
			this.doc.saveGraphicsState();
			this.doc.setGState(this.doc.GState({ opacity: .09 }));
			for (let line = 0; line < lines; line++) for (let column = 0; column < columns; column++) {
				const x = edge + stepX * (column + line % 2 / 2);
				this.doc.text(text, x, edge + up + stepY * line, { angle });
			}
			this.doc.restoreGraphicsState();
		}
	}
	footers(siteName) {
		const total = this.doc.getNumberOfPages();
		const top = this.height - FOOTER_H + 12;
		for (let page = 1; page <= total; page++) {
			this.doc.setPage(page);
			this.box(MARGIN, top, this.content, .5, RULE);
			this.style(8, GRAY);
			this.doc.text(`${siteName}. For information only, not financial advice.`, MARGIN, top + 16);
			this.doc.text(`Page ${page} of ${total}`, this.width - MARGIN, top + 16, { align: "right" });
		}
	}
};
export { exportToPDF };
