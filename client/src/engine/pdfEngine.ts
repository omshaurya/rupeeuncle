import jsPDF from "jspdf";
import type { CalculationResult, CalculatorConfig, FormulaInputs } from "../types/calculator";
import { formatInput, formatNumberIN, formatResult, readOutput, formatCompactINR, formatINR, isInputVisible, scheduleHeaders } from "../utils/formatters";
import { chartsFor, type Series } from "../utils/charts";
import regularUrl from "../assets/pdf/Figtree-Regular.ttf?url";
import boldUrl from "../assets/pdf/Figtree-Bold.ttf?url";

type Color = readonly [number, number, number];
type Weight = "normal" | "bold";

const INK: Color = [38, 19, 16];
const ACCENT: Color = [173, 18, 89];
const GRAY: Color = [106, 87, 83];
const TINT: Color = [254, 246, 226];
const RULE: Color = [226, 214, 202];
const WHITE: Color = [255, 255, 255];
/** The light theme's --chart-1 to --chart-6 in globals.css. */
const CHART: Color[] = [[122, 70, 50], [196, 36, 111], [27, 127, 157], [118, 132, 26], [117, 102, 196], [125, 127, 117]];
const MARIGOLD: Color = [249, 180, 23];

// A4 in points: 595 × 842
const MARGIN = 52;
const FOOTER_H = 52;
const TOP = 52;
const LEADING = 1.45;
const FONT = "Figtree";

/**
 * The PDF standard fonts have no ₹, − or →. A line containing one of them came out
 * letter-spaced and ran past the page edge, so the report carries its own font.
 */
async function loadFont(url: string): Promise<string> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Report font failed to load (${response.status})`);
  const bytes = new Uint8Array(await response.arrayBuffer());
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

let fonts: Promise<[string, string]> | undefined;

function getFonts() {
  fonts ??= Promise.all([loadFont(regularUrl), loadFont(boldUrl)]).catch(error => {
    fonts = undefined; // let the next click try again
    throw error;
  });
  return fonts;
}

export async function exportToPDF(
  config: CalculatorConfig,
  inputs: FormulaInputs,
  result: CalculationResult,
  siteName = "RupeeUncle"
): Promise<void> {
  const [regular, bold] = await getFonts();
  const doc = new jsPDF({ unit: "pt", format: "a4", compress: true });
  doc.addFileToVFS("Figtree-Regular.ttf", regular);
  doc.addFont("Figtree-Regular.ttf", FONT, "normal");
  doc.addFileToVFS("Figtree-Bold.ttf", bold);
  doc.addFont("Figtree-Bold.ttf", FONT, "bold");
  doc.setProperties({ title: `${config.name} report`, creator: siteName });

  const report = new Report(doc);
  report.header(siteName, config.name);

  report.section("Your inputs");
  for (const def of config.inputs) {
    if (isInputVisible(def, inputs)) report.row(def.label, formatInput(def, inputs[def.key] ?? 0));
  }

  report.section("Results");
  for (const def of config.outputs) {
    const { label, value } = readOutput(def, result.outputs[def.key] ?? 0);
    report.row(label, formatResult(def.key, value, def.unit), def.highlight);
  }

  if (result.insights?.length) {
    report.section("What this means");
    for (const insight of result.insights) report.paragraph(insight, true);
  }

  // Same charts and titles as on the calculator page.
  const charts = chartsFor(config, result);
  if (charts.line.length) report.timeChart("How it changes over time", result.yearlyData, charts.line, "line");
  if (charts.pie.length) report.donut("Breakdown", charts.pie);
  if (charts.bar.length) report.timeChart("Year by year", result.yearlyData, charts.bar, "bar");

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
class Report {
  private y = 0;
  private readonly doc: jsPDF;
  private readonly width: number;
  private readonly height: number;
  private readonly content: number;

  constructor(doc: jsPDF) {
    this.doc = doc;
    this.width = doc.internal.pageSize.getWidth();
    this.height = doc.internal.pageSize.getHeight();
    this.content = this.width - MARGIN * 2;
  }

  private style(size: number, color: Color, weight: Weight = "normal") {
    this.doc.setFont(FONT, weight);
    this.doc.setFontSize(size);
    this.doc.setTextColor(...color);
  }

  private box(x: number, y: number, w: number, h: number, color: Color) {
    this.doc.setFillColor(...color);
    this.doc.rect(x, y, w, h, "F");
  }

  /** Wraps to `width` in the current style, breaking any single word that is wider than the line. */
  private wrap(text: string, width: number): string[] {
    return this.doc.splitTextToSize(text, width);
  }

  /** Shrinks the current font until `text` fits on one line of `width`. */
  private fit(text: string, size: number, width: number, min = 6) {
    while (this.doc.getTextWidth(text) > width && size > min) this.doc.setFontSize((size -= 0.5));
  }

  private room(needed: number): boolean {
    if (this.y + needed <= this.height - FOOTER_H) return false;
    this.doc.addPage();
    this.y = TOP;
    return true;
  }

  header(siteName: string, title: string) {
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
    const made = new Date().toLocaleString("en-IN", { dateStyle: "long", timeStyle: "short" });
    this.doc.text(`Made on ${made}`, MARGIN, this.y + 10);
    this.y += 16;
  }

  section(title: string, content = 45) {
    this.y += 20;
    this.room(25 + content); // a heading always keeps some of its content with it
    this.style(12, ACCENT, "bold");
    this.doc.text(title, MARGIN, this.y + 11);
    this.box(MARGIN, this.y + 18, this.content, 1, ACCENT);
    this.y += 25;
  }

  row(label: string, value: string, highlight = false) {
    const pad = highlight ? 10 : 0;
    const weight: Weight = highlight ? "bold" : "normal";
    const size = 10;
    const line = size * LEADING;
    const inner = this.content - pad * 2;

    this.style(size, INK, "bold");
    const labelMax = inner * 0.55;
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
    values.forEach((text, i) =>
      this.doc.text(text, this.width - MARGIN - pad, base + i * line, { align: "right" })
    );
    this.y += height;
    if (!highlight) this.box(MARGIN, this.y - 0.5, this.content, 0.5, RULE);
  }

  paragraph(text: string, bullet = false) {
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

  table(rows: CalculationResult["yearlyData"], headers: string[]) {
    const rowH = 17;
    const headH = 20;
    // Columns with a blank header have nothing to show for this calculator.
    const columns = [
      { title: headers[0], value: (row: CalculationResult["yearlyData"][number]) => String(row.year) },
      { title: headers[1], value: (row: CalculationResult["yearlyData"][number]) => formatNumberIN(row.invested) },
      { title: headers[2], value: (row: CalculationResult["yearlyData"][number]) => formatNumberIN(row.returns) },
      { title: headers[3], value: (row: CalculationResult["yearlyData"][number]) => formatNumberIN(row.balance) },
    ].filter(column => column.title);
    const first = 70;
    const colW = (this.content - first) / (columns.length - 1);

    const cells = (texts: string[], size: number, color: Color, weight: Weight, height: number) => {
      texts.forEach((text, i) => {
        this.style(size, color, weight);
        this.fit(text, size, (i === 0 ? first : colW) - 12);
        const base = this.y + height / 2 + size * 0.35;
        if (i === 0) this.doc.text(text, MARGIN + 6, base);
        else this.doc.text(text, MARGIN + first + colW * i - 6, base, { align: "right" });
      });
      this.y += height;
    };
    const head = () => {
      this.box(MARGIN, this.y, this.content, headH, INK);
      cells(columns.map(column => column.title), 9, WHITE, "bold", headH);
    };

    head();
    rows.forEach((row, index) => {
      if (this.room(rowH)) head();
      if (index % 2) this.box(MARGIN, this.y, this.content, rowH, TINT);
      cells(columns.map(column => column.value(row)), 9, INK, "normal", rowH);
    });
  }

  /** Colour dots with their labels, wrapped over as many lines as they need. */
  private legend(items: { label: string; color: number }[]) {
    let x = MARGIN;
    this.style(9, INK);
    for (const { label, color } of items) {
      const width = 13 + this.doc.getTextWidth(label);
      if (x > MARGIN && x + width > this.width - MARGIN) {
        x = MARGIN;
        this.y += 15;
      }
      this.doc.setFillColor(...CHART[color - 1]);
      this.doc.circle(x + 4, this.y + 6, 3.5, "F");
      this.doc.text(label, x + 13, this.y + 9);
      x += width + 18;
    }
    this.y += 15;
  }

  /** A line or bar chart with one point or group of bars for each row. */
  timeChart(title: string, rows: CalculationResult["yearlyData"], series: Series[], type: "line" | "bar") {
    const plotH = 165;
    this.section(title, plotH + 60);
    this.y += 4;
    this.legend(series);
    this.y += 8;

    const ticks = axisTicks(rows.flatMap(row => series.map(({ key }) => row[key])));
    const low = ticks[0];
    const high = ticks[ticks.length - 1];
    const left = MARGIN + 50;
    const right = this.width - MARGIN;
    const top = this.y;
    const slot = (right - left) / rows.length;
    const px = (index: number) => left + slot * (index + 0.5);
    const py = (value: number) => top + plotH - ((value - low) / (high - low)) * plotH;

    for (const tick of ticks) {
      this.box(left, py(tick) - 0.25, right - left, tick === 0 ? 1 : 0.5, tick === 0 ? GRAY : RULE);
      this.style(8, GRAY);
      this.doc.text(formatCompactINR(tick), left - 6, py(tick) + 3, { align: "right" });
    }
    const every = Math.ceil(rows.length / 12);
    rows.forEach((row, index) => {
      if (index % every === 0) this.doc.text(`Yr ${row.year}`, px(index), top + plotH + 13, { align: "center" });
    });

    if (type === "bar") {
      const barW = Math.min(18, (slot * 0.76) / series.length);
      rows.forEach((row, index) => series.forEach(({ key, color }, i) => {
        const x = px(index) + barW * (i - series.length / 2);
        this.box(x, Math.min(py(row[key]), py(0)), barW * 0.94, Math.abs(py(row[key]) - py(0)), CHART[color - 1]);
      }));
    } else {
      this.doc.setLineWidth(1.8);
      this.doc.setLineCap("round");
      for (const { key, color } of series) {
        this.doc.setDrawColor(...CHART[color - 1]);
        this.doc.setFillColor(...CHART[color - 1]);
        if (rows.length === 1) this.doc.circle(px(0), py(rows[0][key]), 3, "F");
        for (let i = 1; i < rows.length; i++) this.doc.line(px(i - 1), py(rows[i - 1][key]), px(i), py(rows[i][key]));
      }
    }
    this.y = top + plotH + 20;
  }

  /** A ring with the amount and share of each part listed beside it. */
  donut(title: string, parts: CalculationResult["pieData"]) {
    const outer = 56;
    const inner = 34;
    const line = 24;
    const height = Math.max(outer * 2, parts.length * line);
    this.section(title, height + 16);
    this.y += 10;
    const cx = MARGIN + outer + 20;
    const cy = this.y + height / 2;
    const total = parts.reduce((sum, part) => sum + part.value, 0);
    const at = (radius: number, turn: number): [number, number] =>
      [cx + radius * Math.sin(turn * 2 * Math.PI), cy - radius * Math.cos(turn * 2 * Math.PI)];

    this.doc.setDrawColor(...WHITE);
    this.doc.setLineWidth(parts.length > 1 ? 1.5 : 0);
    let from = 0;
    parts.forEach((part, i) => {
      const to = from + part.value / total;
      const steps = Math.max(2, Math.ceil((to - from) * 120));
      const turns = Array.from({ length: steps + 1 }, (_, step) => from + ((to - from) * step) / steps);
      const edge = [...turns.map(turn => at(outer, turn)), ...turns.reverse().map(turn => at(inner, turn))];
      const moves = edge.slice(1).map(([x, y], n) => [x - edge[n][0], y - edge[n][1]]);
      this.doc.setFillColor(...CHART[i % CHART.length]);
      this.doc.lines(moves, edge[0][0], edge[0][1], [1, 1], parts.length > 1 ? "FD" : "F", true);
      from = to;
    });

    const textX = cx + outer + 34;
    const amountX = this.width - MARGIN - 48;
    let y = cy - (parts.length * line) / 2 + line / 2;
    parts.forEach((part, i) => {
      this.doc.setFillColor(...CHART[i % CHART.length]);
      this.doc.circle(textX, y, 4, "F");
      this.style(10, INK, "bold");
      const amount = formatINR(part.value);
      this.doc.text(amount, amountX, y + 3.5, { align: "right" });
      const amountW = this.doc.getTextWidth(amount);
      this.style(9.5, GRAY);
      const share = (part.value / total) * 100;
      this.doc.text(share < 0.1 ? "<0.1%" : `${share.toFixed(1)}%`, this.width - MARGIN, y + 3.5, { align: "right" });
      this.style(10, INK);
      this.fit(part.name, 10, amountX - amountW - 10 - (textX + 11));
      this.doc.text(part.name, textX + 11, y + 3.5);
      y += line;
    });
    this.y += height + 6;
  }

  /** Repeats faint slanted text over every page. Each copy sits fully inside the page. */
  watermark(text: string) {
    const angle = 35;
    const size = 12;
    this.style(size, INK, "bold");
    const length = this.doc.getTextWidth(text);
    const across = length * Math.cos((angle * Math.PI) / 180);
    const up = length * Math.sin((angle * Math.PI) / 180);
    const edge = 18;
    const columns = 4;
    const lines = 7;
    const stepX = (this.width - edge * 2 - across) / (columns - 0.5);
    const stepY = (this.height - edge * 2 - up) / (lines - 1);

    for (let page = 1; page <= this.doc.getNumberOfPages(); page++) {
      this.doc.setPage(page);
      this.doc.saveGraphicsState();
      this.doc.setGState(this.doc.GState({ opacity: 0.09 }));
      for (let line = 0; line < lines; line++) {
        for (let column = 0; column < columns; column++) {
          const x = edge + stepX * (column + (line % 2) / 2);
          this.doc.text(text, x, edge + up + stepY * line, { angle });
        }
      }
      this.doc.restoreGraphicsState();
    }
  }

  footers(siteName: string) {
    const total = this.doc.getNumberOfPages();
    const top = this.height - FOOTER_H + 12;
    for (let page = 1; page <= total; page++) {
      this.doc.setPage(page);
      this.box(MARGIN, top, this.content, 0.5, RULE);
      this.style(8, GRAY);
      this.doc.text(`${siteName}. For information only, not financial advice.`, MARGIN, top + 16);
      this.doc.text(`Page ${page} of ${total}`, this.width - MARGIN, top + 16, { align: "right" });
    }
  }
}

/** Four to seven round numbers that cover all the values and zero. */
function axisTicks(values: number[]): number[] {
  const low = Math.min(0, ...values);
  const high = Math.max(0, ...values);
  const rough = (high - low || 1) / 5;
  const power = Math.pow(10, Math.floor(Math.log10(rough)));
  const step = [1, 2, 2.5, 5, 10].map(n => n * power).find(size => size >= rough)!;
  const first = Math.floor(low / step);
  const last = Math.max(first + 1, Math.ceil(high / step));
  return Array.from({ length: last - first + 1 }, (_, i) => (first + i) * step);
}
