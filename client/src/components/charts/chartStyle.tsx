import { useEffect, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";

export const tooltipStyle = {
  background: "var(--sheet)",
  border: "1px solid var(--ink)",
  borderRadius: 4,
  color: "var(--ink)",
};

/** Legend labels stay in the text colour; only the dot carries the series colour. */
export const legendText = (label: ReactNode) => <span style={{ color: "var(--ink)", fontSize: 14 }}>{label}</span>;

/** False while printing. Fitting the paper redraws the charts, and an animation would print half finished. */
export function useAnimated() {
  const [animated, setAnimated] = useState(true);
  useEffect(() => {
    const stop = () => flushSync(() => setAnimated(false));
    const resume = () => setAnimated(true);
    window.addEventListener("beforeprint", stop);
    window.addEventListener("afterprint", resume);
    return () => {
      window.removeEventListener("beforeprint", stop);
      window.removeEventListener("afterprint", resume);
    };
  }, []);
  return animated;
}
