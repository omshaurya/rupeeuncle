import type { Ref } from "react";
import type { CalculatorOutputDef } from "../../types/calculator";
import { formatResult, readOutput } from "../../utils/formatters";
import RollingAmount from "../ui/RollingAmount";

interface Props {
  outputDefs: CalculatorOutputDef[];
  outputs: Record<string, number>;
  ref?: Ref<HTMLDivElement>;
}

/** The main answer, large, with the figures behind it underneath. */
export default function ResultsCard({ outputDefs, outputs, ref }: Props) {
  const main = outputDefs.find(def => def.highlight) ?? outputDefs[0];
  const rest = outputDefs.filter(def => def !== main);
  const show = (def: CalculatorOutputDef) => (
    <RollingAmount value={readOutput(def, outputs[def.key]).value} format={value => formatResult(def.key, value, def.unit)} />
  );
  return (
    <div ref={ref} className="@container">
      <dl>
          <dt className="text-lg font-semibold">{readOutput(main, outputs[main.key]).label}</dt>
          <dd data-testid="main-result" className="text-[clamp(2.25rem,11cqw,5.5rem)] font-extrabold leading-[1.05] tracking-[-0.03em] tabular-nums [overflow-wrap:anywhere]">
            {show(main)}
          </dd>
      </dl>
        {rest.length > 0 && (
          <dl className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(min(11rem,100%),1fr))] gap-x-8 border-t border-ink">
            {rest.map(def => (
              <div key={def.key} className="border-b border-rule py-3">
                <dt className="leading-snug text-muted">{readOutput(def, outputs[def.key]).label}</dt>
                <dd className="text-2xl font-bold tracking-[-0.02em] tabular-nums [overflow-wrap:anywhere]">{show(def)}</dd>
              </div>
            ))}
          </dl>
        )}
    </div>
  );
}
