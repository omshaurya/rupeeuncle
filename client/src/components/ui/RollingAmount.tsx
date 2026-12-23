import { useEffect, useRef } from "react";

/** Counts from the previous amount to the new one. React always renders the exact final text. */
export default function RollingAmount({ value, format }: { value: number; format: (value: number) => string }) {
  const element = useRef<HTMLSpanElement>(null);
  const shown = useRef(value);
  const text = format(value);

  useEffect(() => {
    const from = shown.current;
    const target = element.current;
    if (!target || from === value || !Number.isFinite(from) || !Number.isFinite(value) || from < 0 || value < 0 ||
      matchMedia("(prefers-reduced-motion: reduce)").matches) {
      shown.current = value;
      return;
    }
    let stopped = false;
    let stop = () => {};
    // Fetched on the first change, so opening a page doesn't wait for it.
    import("motion").then(({ animate }) => {
      if (stopped) return;
      const controls = animate(from, value, {
        duration: 0.45,
        ease: "easeOut",
        onUpdate: now => {
          shown.current = now;
          target.textContent = format(Math.round(now));
        },
        onComplete: () => {
          shown.current = value;
          target.textContent = text;
        },
      });
      stop = () => controls.stop();
    }).catch(() => { shown.current = value; });
    return () => {
      stopped = true;
      stop();
      target.textContent = text;
    };
  }, [value, text, format]);

  return <span ref={element}>{text}</span>;
}
