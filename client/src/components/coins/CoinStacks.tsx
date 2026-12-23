import { useEffect, useRef, useState } from "react";
import type { YearlyRow } from "../../types/calculator";
import { formatWords } from "../../utils/formatters";
import type { CoinPalette, CoinScene } from "./coinScene";

const COLORS: CoinPalette = { invested: "#6b2f1c", growth: "#e0246f" };

/**
 * One stack of coins per year: brown is money paid in, pink is growth.
 * The SVG bars are in the prerendered page and stay if WebGL is missing or too slow.
 */
export default function CoinStacks({ rows, label }: { rows: YearlyRow[]; label: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const tag = useRef<HTMLDivElement>(null);
  const scene = useRef<CoinScene | null>(null);
  const latest = useRef(rows);
  const [ready, setReady] = useState(false);
  const [year, setYear] = useState(rows.length - 1);

  useEffect(() => {
    let cancelled = false;
    const start = () => import("./coinScene").then(async ({ createCoinScene }) => {
      await document.fonts?.load("700 138px 'Figtree Variable'", "₹").catch(() => {});
      if (cancelled || !canvas.current) return;
      scene.current = createCoinScene(canvas.current, {
        palette: COLORS,
        still: matchMedia("(prefers-reduced-motion: reduce)").matches,
        onSlow() {
          scene.current?.dispose();
          scene.current = null;
          setReady(false);
        },
        onMark(index, x, y) {
          setYear(index);
          if (!tag.current) return;
          const half = tag.current.offsetWidth / 2;
          const left = Math.min(Math.max(x, half + 12), canvas.current!.clientWidth - half - 12);
          tag.current.style.transform = `translate(${left - half}px, ${Math.max(y - tag.current.offsetHeight - 10, 0)}px)`;
        },
      });
      scene.current.update(latest.current);
      setReady(true);
    }).catch(() => { /* No WebGL: the bars stay. */ });
    // Let the page become usable before fetching the 3D code.
    const idle = "requestIdleCallback" in window ? requestIdleCallback(start, { timeout: 1200 }) : (setTimeout(start, 300) as unknown as number);
    return () => {
      cancelled = true;
      if ("cancelIdleCallback" in window) cancelIdleCallback(idle);
      else clearTimeout(idle);
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  useEffect(() => {
    latest.current = rows;
    scene.current?.update(rows);
  }, [rows]);

  const peak = Math.max(...rows.map(row => row.balance), 1);
  const step = 100 / rows.length;
  const shown = rows[Math.min(year, rows.length - 1)];

  return (
    <div className="relative h-full w-full" role="img" aria-label={label}>
      {!ready && (
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-x-[6%] bottom-[12%] h-[68%] w-[88%]" aria-hidden="true">
          {rows.map((row, i) => {
            const total = row.balance / peak * 100;
            const own = row.invested / peak * 100;
            return <g key={row.year}>
              <rect x={i * step} width={step * 0.8} y={100 - total} height={total} fill={COLORS.growth} />
              <rect x={i * step} width={step * 0.8} y={100 - own} height={own} fill={COLORS.invested} />
            </g>;
          })}
        </svg>
      )}
      <canvas ref={canvas} className={`absolute inset-0 h-full w-full touch-pan-y ${ready ? "" : "invisible"}`} />
      <div ref={tag} aria-hidden="true" className={`pointer-events-none absolute left-0 top-0 whitespace-nowrap rounded bg-on-brand px-2.5 py-1.5 text-sm font-semibold text-white ${ready ? "" : "invisible"}`}>
        Year {shown?.year}: {formatWords(shown?.balance ?? 0)}
      </div>
    </div>
  );
}
