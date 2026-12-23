import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import CoinStacks from "../coins/CoinStacks";
import RollingAmount from "../ui/RollingAmount";
import Slider from "../ui/Slider";
import { sipFormula } from "../../engine/formulas/sip";
import { inputHash } from "../../utils/calculatorLinks";
import { formatINR, formatWords } from "../../utils/formatters";

const FIELDS = [
  { key: "monthlyInvestment", label: "Every month", min: 500, max: 100000, step: 500, show: (v: number) => formatINR(v) },
  { key: "investmentPeriodYears", label: "For", min: 3, max: 30, step: 1, show: (v: number) => v + " years" },
  { key: "annualReturnRate", label: "At a yearly return of", min: 1, max: 20, step: 0.5, show: (v: number) => v + "%" },
] as const;

/** The home page opens on a working SIP estimate. The coins are its year-by-year result. */
export default function SipHero() {
  const [inputs, setInputs] = useState({ monthlyInvestment: 10000, investmentPeriodYears: 15, annualReturnRate: 12 });
  const { outputs, yearlyData } = useMemo(() => sipFormula(inputs), [inputs]);

  return (
    <section className="overflow-hidden bg-brand text-on-brand" aria-labelledby="home-title">
      <div className="wrap grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-6">
        <div className="pt-9 sm:pt-14 lg:pt-16">
          <h1 id="home-title" className="text-[2.6rem] font-extrabold leading-[0.98] sm:text-6xl xl:text-7xl">
            Free financial calculators for India
          </h1>
        </div>

        <div className="relative -mx-5 h-72 sm:mx-0 sm:h-96 lg:row-span-2 lg:-mr-8 lg:h-auto lg:min-h-[38rem]">
          <CoinStacks
            rows={yearlyData}
            label={`Coin stacks for each of ${inputs.investmentPeriodYears} years, growing to ${formatWords(outputs.maturityAmount)}, of which ${formatWords(outputs.totalInvestedAmount)} is money paid in.`}
          />
        </div>

        <div className="pb-10 lg:pb-14 lg:pt-8">
          <p className="text-lg font-semibold">Your SIP could grow to</p>
          <p className="text-5xl font-extrabold tracking-[-0.04em] tabular-nums sm:text-6xl" data-testid="hero-total">
            <RollingAmount value={outputs.maturityAmount} format={formatWords} />
          </p>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 font-semibold">
            <li className="flex items-center gap-2"><span className="size-3.5 rounded-full bg-[#6b2f1c]" />{formatWords(outputs.totalInvestedAmount)} paid in</li>
            <li className="flex items-center gap-2"><span className="size-3.5 rounded-full bg-[#e0246f]" />{formatWords(outputs.estimatedReturns)} growth</li>
          </ul>

          <div className="mt-6 max-w-md">
            {FIELDS.map(({ key, label, min, max, step, show }) => (
              <div key={key}>
                <label htmlFor={"hero-" + key} className="flex justify-between gap-4 font-semibold">
                  {label}<span className="tabular-nums">{show(inputs[key])}</span>
                </label>
                <Slider
                  id={"hero-" + key}
                  min={min}
                  max={max}
                  step={step}
                  value={inputs[key]}
                  aria-valuetext={show(inputs[key])}
                  onChange={value => setInputs(prev => ({ ...prev, [key]: value }))}
                  className="[--bar:#261310] [--cat:#fff] [--track:rgb(38_19_16/.28)]"
                />
              </div>
            ))}
          </div>

          <Link
            to={"/calculators/sip-calculator" + inputHash(inputs)}
            className="mt-3 inline-flex min-h-12 items-center gap-2 rounded bg-on-brand px-5 font-semibold text-white transition-colors hover:bg-[#ad1259]"
          >
            See the year-by-year plan <ArrowRight size={18} />
          </Link>
          <p className="mt-3 max-w-md text-sm">An estimate at a steady rate. Market returns vary and aren’t guaranteed.</p>
        </div>
      </div>
    </section>
  );
}
