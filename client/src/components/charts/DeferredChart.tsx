import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import ErrorBoundary from "../ErrorBoundary";

const SHOW_ALL = "showallcharts";

/** Draws every chart on the page and resolves once they have finished animating (or after 5 seconds). */
export async function showAllCharts() {
  window.dispatchEvent(new Event(SHOW_ALL));
  const boxes = [...document.querySelectorAll("[data-chart]")];
  const started = performance.now();
  const pause = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
  while (boxes.some(box => !box.querySelector(".recharts-surface")) && performance.now() - started < 5000) await pause(50);
  if (boxes.length) await pause(800);
}

// Reserve the final height and fetch the chart library only near the viewport.
export default function DeferredChart({ children, pie }: { children: ReactNode; pie?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        observer.disconnect();
        setVisible(true);
      }
    }, { rootMargin: "200px" });
    observer.observe(ref.current!);
    const show = () => setVisible(true);
    window.addEventListener(SHOW_ALL, show);
    return () => {
      observer.disconnect();
      window.removeEventListener(SHOW_ALL, show);
    };
  }, []);
  return <div data-chart className={`overflow-x-clip ${pie ? "h-80" : "h-96"}`} ref={ref}>
    {visible && <ErrorBoundary fallback={<p className="text-muted">The chart couldn’t load. Reload the page to see it.</p>}><Suspense fallback={null}>{children}</Suspense></ErrorBoundary>}
  </div>;
}
