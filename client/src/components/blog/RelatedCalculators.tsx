import CalculatorRow from "../calculators/CalculatorRow";
import { sampleCalculatorConfigs } from "../../data/calculatorConfigs/sampleConfigs";

interface Props {
  calculators: { slug: string; name: string; shortDescription: string; icon?: string }[];
}

export default function RelatedCalculators({ calculators }: Props) {
  if (calculators.length === 0) return null;
  return (
    <section>
      <h2 className="mb-3 text-2xl font-bold">Related calculators</h2>
      <ul className="border-t border-ink">
        {calculators.map(calc => (
          <CalculatorRow
            key={calc.slug}
            slug={calc.slug}
            name={calc.name}
            shortDescription={calc.shortDescription}
            category={sampleCalculatorConfigs[calc.slug]?.category?.slug}
          />
        ))}
      </ul>
    </section>
  );
}
