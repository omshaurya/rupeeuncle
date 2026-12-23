import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { formatWords } from "../../utils/formatters";
import { UncleMark } from "../brand/Logo";

const YEARS = 30;
const START = 100000;
const RATE = 0.12;
const WIDTH = 1000;
const HEIGHT = 380;
const PEAK = Math.pow(1 + RATE, YEARS);

const value = (year: number) => START * Math.pow(1 + RATE, year);
const x = (year: number) => (year / YEARS) * WIDTH;
const y = (year: number) => HEIGHT - 8 - (Math.pow(1 + RATE, year) / PEAK) * (HEIGHT - 60);
const curve = (until: number) => {
  const steps = Math.max(1, Math.ceil(until * 3));
  return Array.from({ length: steps + 1 }, (_, i) => {
    const year = (until * i) / steps;
    return `${i ? "L" : "M"}${x(year).toFixed(1)} ${y(year).toFixed(1)}`;
  }).join("");
};
const FULL = curve(YEARS);

/** ₹1 lakh compounding for 30 years. Scrolling moves time forward and rolls the coin along the curve. */
export default function GrowthStory() {
  const section = useRef<HTMLElement>(null);
  const [year, setYear] = useState(YEARS);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const box = section.current!.getBoundingClientRect();
      const travel = box.height - innerHeight;
      // Start rolling a little before the section locks in place.
      const progress = travel > 0 ? (innerHeight * 0.25 - box.top) / (travel + innerHeight * 0.25) : 1;
      setYear(Math.round(Math.min(Math.max(progress * 1.06, 0), 1) * YEARS * 20) / 20);
    };
    const schedule = () => { frame ||= requestAnimationFrame(measure); };
    measure();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <section ref={section} aria-labelledby="growth-title" className="relative mt-20 bg-[#3b1a12] text-white motion-safe:h-[230vh] sm:mt-28">
      <div className="flex flex-col justify-center overflow-hidden py-16 motion-safe:sticky motion-safe:top-16 motion-safe:h-[calc(100svh-4rem)] motion-safe:py-6">
        <div className="wrap relative z-10">
          <h2 id="growth-title" className="max-w-3xl text-3xl font-extrabold sm:text-5xl short:text-2xl">Leave ₹1 lakh alone and watch what time does</h2>
          <p className="sr-only">At 12% a year, ₹1 lakh becomes {formatWords(value(10))} in 10 years, {formatWords(value(20))} in 20 and {formatWords(value(30))} in 30.</p>
          <div aria-hidden="true" className="mt-5 flex flex-wrap items-baseline gap-x-5 short:mt-2">
            <span className="text-6xl font-extrabold tracking-[-0.045em] tabular-nums text-[#f9b417] sm:text-8xl short:text-5xl">{formatWords(value(year))}</span>
            <span className="text-2xl font-semibold tabular-nums">after {Math.floor(year)} years</span>
          </div>
        </div>
        <div className="wrap mt-6 min-h-0 short:mt-1 lg:not-short:-mt-36">
          <svg viewBox={`-30 -20 ${WIDTH + 60} ${HEIGHT + 60}`} aria-hidden="true" className="mx-auto block max-h-[44svh] lg:not-short:max-h-[66svh] w-full overflow-visible">
            <path d={FULL} fill="none" stroke="#fff" strokeOpacity="0.28" strokeWidth="3" strokeDasharray="3 11" strokeLinecap="round" />
            <path d={`${curve(year)}V${HEIGHT}H0Z`} fill="#d81b66" />
            <path d={curve(year)} fill="none" stroke="#f9b417" strokeWidth="7" strokeLinecap="round" />
            <path d={`M0 ${HEIGHT}H${WIDTH}`} stroke="#fff" strokeWidth="3" />
            {[0, 10, 20, 30].map(tick => (
              <text key={tick} x={x(tick)} y={HEIGHT + 36} textAnchor={tick === 0 ? "start" : tick === YEARS ? "end" : "middle"} fill="#fff" fontWeight="600" className="text-[24px] max-sm:text-[38px]">
                {tick ? `${tick} years` : "Today"}
              </text>
            ))}
            {/* The coin's turn matches the distance it has covered. */}
            <g transform={`translate(${x(year)} ${y(year) - 34}) rotate(${(x(year) / 34) * (180 / Math.PI)})`}>
              <svg x="-34" y="-34" width="68" height="68"><UncleMark /></svg>
            </g>
          </svg>
          <p className="mt-2 text-sm sm:text-base">
            Shown at a steady 12% a year. Real returns go up and down.{" "}
            <Link to="/calculators/compound-interest-calculator" className="font-semibold underline underline-offset-4">Try your own numbers</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
