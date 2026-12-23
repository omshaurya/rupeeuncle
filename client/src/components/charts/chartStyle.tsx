import type { ReactNode } from "react";

export const tooltipStyle = {
  background: "var(--sheet)",
  border: "1px solid var(--ink)",
  borderRadius: 4,
  color: "var(--ink)",
};

/** Legend labels stay in the text colour; only the dot carries the series colour. */
export const legendText = (label: ReactNode) => <span style={{ color: "var(--ink)", fontSize: 14 }}>{label}</span>;
