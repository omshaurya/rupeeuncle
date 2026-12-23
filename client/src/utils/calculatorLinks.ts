import type { CalculatorInputDef, FormulaInputs } from "../types/calculator";

export function readInputs(defs: CalculatorInputDef[], search: string, hash: string): FormulaInputs {
  // Accept old query links too. New links keep amounts out of HTTP requests.
  const params = new URLSearchParams(hash.startsWith("#inputs=") ? hash.slice(8) : search);
  return Object.fromEntries(defs.map(def => {
    const raw = params.get(def.key);
    const value = Number(raw);
    const valid = raw?.trim() && Number.isFinite(value) && (def.type === "select"
      ? def.options?.some(option => Number(option.value) === value)
      : value >= (def.min ?? 0) && value <= (def.max ?? 1e9));
    return [def.key, valid ? value : def.defaultValue];
  }));
}

export function inputHash(inputs: FormulaInputs) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(inputs)) params.set(key, String(value));
  return "#inputs=" + params.toString();
}
