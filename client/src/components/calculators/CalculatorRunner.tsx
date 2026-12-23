import { lazy, useEffect, useMemo, useRef, useState } from "react";
import type { CalculatorConfig, FormulaInputs } from "../../types/calculator";
import { getFormula } from "../../engine/formulaRegistry";
import { useLocation } from "react-router-dom";
import { inputHash, readInputs } from "../../utils/calculatorLinks";
import { formatResult, readOutput, scheduleHeaders } from "../../utils/formatters";
import { track } from "../../utils/analytics";
import { useRecentCalculations } from "../../hooks/useRecentCalculations";
import CalculatorInputForm from "./CalculatorInputForm";
import ResultsCard from "./ResultsCard";
import ProjectionTable from "./ProjectionTable";
import CalculatorActionBar from "./CalculatorActionBar";
import DeferredChart from "../charts/DeferredChart";

const ProjectionLineChart = lazy(() => import("../charts/ProjectionLineChart"));
const BreakdownPieChart = lazy(() => import("../charts/BreakdownPieChart"));
const YearlyBarChart = lazy(() => import("../charts/YearlyBarChart"));

interface Props {
  config: CalculatorConfig;
}

export default function CalculatorRunner({ config }: Props) {
  const formula = useMemo(() => getFormula(config.formulaKey), [config.formulaKey]);
  const { saveCalculation } = useRecentCalculations();

  const { search, hash } = useLocation();
  const initialInputs = useMemo(() => readInputs(config.inputs, search, hash), [config.inputs, search, hash]);
  const [inputs, setInputs] = useState<FormulaInputs>(initialInputs);
  const used = useRef(false);
  useEffect(() => { setInputs(initialInputs); }, [initialInputs]);

  const result = useMemo(() => formula(inputs), [formula, inputs]);

  useEffect(() => {
    const timeout = setTimeout(() => saveCalculation(config.slug, config.name, inputs), 800);
    return () => clearTimeout(timeout);
  }, [inputs, config.slug, config.name, saveCalculation]);

  const handleInputChange = (key: string, value: number) => {
    if (value === inputs[key]) return;
    if (!used.current) track("calculator_used", config.slug);
    used.current = true;
    setInputs(prev => ({ ...prev, [key]: value }));
  };

  const handleDownloadPdf = async () => {
    const { exportToPDF } = await import("../../engine/pdfEngine");
    await exportToPDF(config, inputs, result);
    track("report_download", config.slug);
  };
  const handleDownloadCsv = async () => {
    const { exportToCSV } = await import("../../engine/csvEngine");
    exportToCSV(config, inputs, result);
    track("report_download", config.slug);
  };
  const handlePrint = () => window.print();
  const shareUrl = () => window.location.origin + window.location.pathname + inputHash(inputs);
  const handleShare = async () => {
    await navigator.clipboard.writeText(shareUrl());
    track("share", config.slug);
  };

  const headers = scheduleHeaders(config.formulaKey);
  const lineKeys = ["invested", "returns", "balance"];
  const lineColors = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)"];

  const hasLine = config.chartTypes.includes("line") && result.yearlyData.length > 0;
  const hasPie  = config.chartTypes.includes("pie") && result.pieData.length > 0;
  const hasBar  = config.chartTypes.includes("bar") && headers[0] === "Year" && config.generatesYearlyTable && result.yearlyData.length > 0;
  const hasTable = config.generatesYearlyTable && result.yearlyData.length > 0;
  const hasInsights = result.insights && result.insights.length > 0;

  const main = config.outputs.find(def => def.highlight) ?? config.outputs[0];
  const answer = readOutput(main, result.outputs[main.key]);
  const results = useRef<HTMLDivElement>(null);
  const form = useRef<HTMLDivElement>(null);
  const [showMini, setShowMini] = useState(false);
  // On phones the answer sits below the inputs, so keep it in view while they are being changed.
  useEffect(() => {
    const seen = new Map<Element, boolean>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) seen.set(entry.target, entry.isIntersecting);
      setShowMini(!!seen.get(form.current!) && !seen.get(results.current!));
    });
    observer.observe(form.current!);
    observer.observe(results.current!);
    return () => observer.disconnect();
  }, []);

  const title = "mb-4 text-xl font-bold";
  return (
    <>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-10 lg:grid-cols-[minmax(20rem,25rem)_minmax(0,1fr)]">
        <div ref={form} className="self-start rounded bg-tint p-5 sm:p-7 lg:sticky lg:top-20 lg:max-h-[calc(100dvh-6rem)] lg:overflow-y-auto print:hidden">
          <h2 className="mb-5 text-xl font-bold">Your numbers</h2>
          <CalculatorInputForm inputDefs={config.inputs} values={inputs} onChange={handleInputChange} />
        </div>

        <div className="min-w-0 space-y-12">
          <div>
            <ResultsCard ref={results} outputDefs={config.outputs} outputs={result.outputs} />
            {hasInsights && (
              <ul className="mt-6 max-w-[65ch] space-y-2 leading-relaxed">
                {result.insights!.map(insight => <li key={insight}>{insight}</li>)}
              </ul>
            )}
          </div>

          <CalculatorActionBar
            onDownloadPdf={handleDownloadPdf}
            onDownloadCsv={handleDownloadCsv}
            onPrint={handlePrint}
            onShare={handleShare}
            shareUrl={shareUrl}
          />

          {hasLine && (
            <section>
              <h3 className={title}>How it changes over time</h3>
              <DeferredChart>
                <ProjectionLineChart
                  data={result.yearlyData}
                  lines={lineKeys.map((key, i) => ({
                    key,
                    label: headers[i + 1],
                    color: lineColors[i],
                  })).filter(line => line.label)}
                />
              </DeferredChart>
            </section>
          )}

          {(hasPie || hasBar) && (
            <div className={hasPie && hasBar ? "grid gap-12 xl:grid-cols-[2fr_3fr]" : ""}>
              {hasPie && (
                <section className="min-w-0">
                  <h3 className={title}>Breakdown</h3>
                  <DeferredChart pie><BreakdownPieChart data={result.pieData} /></DeferredChart>
                </section>
              )}
              {hasBar && (
                <section className="min-w-0">
                  <h3 className={title}>Year by year</h3>
                  <DeferredChart>
                    <YearlyBarChart
                      data={result.yearlyData}
                      bars={[
                        { key: "invested", label: headers[1], color: "var(--chart-1)" },
                        { key: "returns", label: headers[2], color: "var(--chart-2)" },
                      ].filter(bar => bar.label)}
                    />
                  </DeferredChart>
                </section>
              )}
            </div>
          )}

          {hasTable && (
            <section>
              <h3 className={title}>{headers[0] === "Year" ? "Yearly schedule" : headers[0] + " breakdown"}</h3>
              <ProjectionTable data={result.yearlyData} headers={headers} />
            </section>
          )}

          {(config.formulaExplanation || config.exampleCalculation) && (
            <div className="grid gap-x-12 gap-y-8 border-t border-ink pt-6 md:grid-cols-2">
              {config.formulaExplanation && (
                <section>
                  <h3 className="mb-2 text-xl font-bold">The formula</h3>
                  <p className="leading-relaxed text-muted [overflow-wrap:anywhere]">{config.formulaExplanation}</p>
                </section>
              )}
              {config.exampleCalculation && (
                <section>
                  <h3 className="mb-2 text-xl font-bold">A worked example</h3>
                  <p className="leading-relaxed text-muted [overflow-wrap:anywhere]">{config.exampleCalculation}</p>
                </section>
              )}
            </div>
          )}
          <p className="text-sm text-muted">Results are estimates for information only. They aren’t financial advice.</p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className={`fixed inset-x-0 bottom-0 z-30 bg-cat text-on-cat transition-transform duration-200 lg:hidden print:hidden ${showMini ? "" : "translate-y-full"}`}
      >
        <div className="wrap flex items-baseline justify-between gap-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <span className="min-w-0 leading-tight">{answer.label}</span>
          <span className="shrink-0 text-2xl font-extrabold tracking-[-0.03em] tabular-nums">
            {formatResult(main.key, answer.value, main.unit)}
          </span>
        </div>
      </div>
    </>
  );
}
