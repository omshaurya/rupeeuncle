import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";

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
    return () => observer.disconnect();
  }, []);
  return <div className={`overflow-x-clip ${pie ? "h-80" : "h-96"}`} ref={ref}>
    {visible && <Suspense fallback={null}>{children}</Suspense>}
  </div>;
}
