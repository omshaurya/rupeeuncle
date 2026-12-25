import {
  BarChart,
  Bar,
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
  bars: { key: string; label: string; color: string }[];
}

export default function YearlyBarChart({ data, bars }: Props) {
  const animated = useAnimated();
  return (
    <div className="h-96 w-full" role="img" aria-label="Year-wise bar chart">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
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
          {bars.map((bar) => (
            <Bar
              key={bar.key}
              dataKey={bar.key}
              name={bar.label}
              fill={bar.color}
              radius={[2, 2, 0, 0]}
              isAnimationActive={animated}
              animationDuration={600}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
