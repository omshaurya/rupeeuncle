import { useEffect, useState } from "react";

/** The woven line work printed on banknotes. Every category has its own rosette. */
const FIGURES: Record<string, [outer: number, inner: number]> = {
  investment: [12, 8],
  loans: [8, 6],
  banking: [16, 10],
  tax: [10, 5],
  "personal-finance": [9, 7],
  insurance: [14, 6],
  business: [7, 9],
};

/** One wave wrapped round a circle. Copies at evenly spaced phases weave into a lattice. */
function wave(radius: number, height: number, lobes: number, phase: number) {
  let d = "";
  for (let i = 0; i <= 540; i++) {
    const a = (i / 540) * Math.PI * 2;
    const r = radius + height * Math.sin(a * lobes + phase) + height * 0.35 * Math.sin(a * lobes * 2 - phase);
    d += (i ? "L" : "M") + (200 + r * Math.cos(a)).toFixed(1) + " " + (200 + r * Math.sin(a)).toFixed(1);
  }
  return d;
}

export function engraving(figure: string) {
  const [outer, inner] = FIGURES[figure] ?? FIGURES.investment;
  const phases = (n: number) => Array.from({ length: n }, (_, i) => (i / n) * Math.PI * 2);
  return [
    ...phases(12).map(phase => wave(150, 34, outer, phase)),
    ...phases(9).map(phase => wave(68, 26, inner, phase)),
  ];
}

export default function Engraving({ figure, className = "" }: { figure: string; className?: string }) {
  // Drawn after mount to keep decoration out of the prerendered HTML.
  const [paths, setPaths] = useState<string[]>([]);
  useEffect(() => setPaths(engraving(figure)), [figure]);
  return (
    <svg key={figure} viewBox="0 0 400 400" aria-hidden="true" className={"engraving pointer-events-none " + className}>
      {paths.map((d, i) => <path key={i} d={d} pathLength={1} strokeWidth={0.8} style={{ animationDelay: i * 40 + "ms" }} />)}
    </svg>
  );
}
