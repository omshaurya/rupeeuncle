import { useLayoutEffect, useRef, useState } from "react";
import Slider from "../ui/Slider";
import { isInputVisible } from "../../utils/formatters";
import type { CalculatorInputDef, FormulaInputs } from "../../types/calculator";

function formatDisplay(value: number, unit?: string): string {
  if (unit === "%" || unit === "yrs" || unit === "months") return String(value);
  return value.toLocaleString("en-IN");
}

function parseRaw(str: string): number {
  return Number(str.replace(/,/g, "").trim()) || 0;
}

interface Props {
  inputDefs: CalculatorInputDef[];
  values: FormulaInputs;
  onChange: (key: string, value: number) => void;
}

/**
 * Renders a calculator's input form purely from its `inputs` config array.
 * This is the core of "calculators only define inputs/formula/labels" — no
 * calculator-specific form code exists anywhere in the app. The only exception is the
 * `showIf` conditional-visibility check above, which is itself still fully generic —
 * it reads field names/values from the config, never a specific calculator's key names.
 */
function NumericInput({ def, value, onChange }: { def: CalculatorInputDef; value: number; onChange: (v: number) => void }) {
  const [focused, setFocused] = useState(false);
  const [raw, setRaw] = useState("");
  const input = useRef<HTMLInputElement>(null);
  // Focus swaps "12,00,000" for "1200000", which drops the browser's selection.
  // Select it again so that typing replaces the old amount.
  useLayoutEffect(() => { if (focused) input.current?.select(); }, [focused]);

  const displayValue = focused ? raw : formatDisplay(value, def.unit);
  return (
    <div className="flex h-11 w-36 shrink-0 sm:w-40 items-center rounded border border-muted bg-sheet px-3 text-lg font-bold tabular-nums has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-link">
      {def.unit === "₹" && <span className="text-muted">₹</span>}
      <input
        ref={input}
        aria-label={def.label + " value"}
        type="text"
        inputMode={(def.min ?? 0) < 0 ? "text" : "decimal"} // number pads on phones have no minus sign
        value={displayValue}
        onFocus={() => { setRaw(String(value)); setFocused(true); }}
        onBlur={() => {
          const parsed = parseRaw(raw);
          const clamped = Math.min(Math.max(parsed, def.min ?? 0), def.max ?? 1e9);
          onChange(clamped);
          setFocused(false);
        }}
        onChange={(e) => {
          setRaw(e.target.value);
          const number = Number(e.target.value.replace(/,/g, ""));
          if (e.target.value.trim() && number >= (def.min ?? 0) && number <= (def.max ?? 1e9)) onChange(number);
        }}
        onKeyDown={(e) => { if (e.key === "Enter") (e.target as HTMLInputElement).blur(); }}
        className="w-full min-w-0 flex-1 bg-transparent text-right outline-none"
      />
      {def.unit && def.unit !== "₹" && <span className="ml-1.5 font-semibold text-muted">{def.unit}</span>}
    </div>
  );
}

export default function CalculatorInputForm({ inputDefs, values, onChange }: Props) {
  return (
    <div className="space-y-5">
      {inputDefs.filter((def) => isInputVisible(def, values)).map((def) => {
        const value = values[def.key] ?? def.defaultValue;
        const help = def.helpText ? def.key + "-help" : undefined;
        return (
          <div key={def.key}>
            {def.type === "select" ? (
              <>
                <label htmlFor={def.key} className="mb-2 block font-semibold leading-snug">{def.label}</label>
                <select id={def.key} value={value} aria-describedby={help} onChange={(e) => onChange(def.key, Number(e.target.value))} className="field">
                  {def.options?.map((opt) => <option key={String(opt.value)} value={opt.value}>{opt.label}</option>)}
                </select>
              </>
            ) : (
              <>
                <div className="flex items-center justify-between gap-3 sm:gap-4">
                  <label htmlFor={def.key} className="min-w-0 font-semibold leading-snug [overflow-wrap:anywhere]">{def.label}</label>
                  <NumericInput def={def} value={value} onChange={(v) => onChange(def.key, v)} />
                </div>
                <Slider
                  id={def.key}
                  min={def.min ?? 0}
                  max={def.max ?? 10000000}
                  step={def.step ?? 1}
                  value={value}
                  onChange={(v) => onChange(def.key, v)}
                  aria-describedby={help}
                  aria-valuetext={(def.unit === "₹" ? "₹" : "") + formatDisplay(value, def.unit) + (def.unit && def.unit !== "₹" ? " " + def.unit : "")}
                />
              </>
            )}
            {def.helpText && <p id={help} className="mt-1 text-sm leading-snug text-muted">{def.helpText}</p>}
          </div>
        );
      })}
    </div>
  );
}
