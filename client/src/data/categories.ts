import { sampleCalculatorConfigs } from "./calculatorConfigs/sampleConfigs";
import { CATEGORY_META } from "./categoryMeta";

const all = Object.values(sampleCalculatorConfigs);

/** Categories in display order, with their names and calculators taken from the configs. */
export const CATEGORIES = CATEGORY_META.map(meta => {
  const calculators = all.filter(calc => calc.category?.slug === meta.slug);
  return { ...meta, name: calculators[0]?.category?.name ?? meta.slug, calculators };
}).filter(category => category.calculators.length > 0);

export const CALCULATOR_COUNT = all.length;
