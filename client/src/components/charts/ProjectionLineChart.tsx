import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import type { YearlyRow } from "../../types/calculator";
import { legendText, tooltipStyle, useAnimated } from "./chartStyle";
import { formatCompactINR, formatINR } from "../../utils/formatters";

interface Props {
  data: YearlyRow[];
  /** Which numeric keys from YearlyRow to plot as lines, with display labels and colors. */
  lines: { key: string; label: string; color: string }[];
}

export default function ProjectionLineChart({ data, lines }: Props) {
  const animated = useAnimated();
  return (
    <div className="h-96 w-full" role="img" aria-label="Year-wise projection line chart">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="var(--rule)" />
          <XAxis
            dataKey="year"
            tickFormatter={(y) => `Yr ${y}`}
            minTickGap={16}
            tick={{ fontSize: 13, fill: "var(--muted)" }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            tickFormatter={(v) => formatCompactINR(v)}
            tick={{ fontSize: 13, fill: "var(--muted)" }}
            tickLine={false}
            axisLine={false}
            width={64}
          />
          <Tooltip
            formatter={value => formatINR(Number(value))}
            labelFormatter={(y) => `Year ${y}`}
            contentStyle={tooltipStyle}
          />
          <Legend itemSorter={null} iconType="circle" formatter={legendText} />
          {lines.map((line) => (
            <Line
              key={line.key}
              type="monotone"
              dataKey={line.key}
              name={line.label}
              stroke={line.color}
              strokeWidth={3}
              dot={data.length === 1} // a single year has no line to draw
              isAnimationActive={animated}
              animationDuration={600}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
