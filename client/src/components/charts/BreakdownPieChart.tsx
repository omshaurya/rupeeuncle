import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { legendText, tooltipStyle, useAnimated } from "./chartStyle";
import { formatINR } from "../../utils/formatters";

interface Props {
  data: { name: string; value: number }[];
}

const COLORS = [1, 2, 3, 4, 5, 6].map(n => `var(--chart-${n})`);

export default function BreakdownPieChart({ data }: Props) {
  const animated = useAnimated();
  return (
    <div className="h-80 w-full" role="img" aria-label={"Breakdown: " + data.map(d => d.name + " " + formatINR(d.value)).join(", ")}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={70}
            outerRadius={110}
            stroke="var(--paper)"
            strokeWidth={3}
            isAnimationActive={animated}
            animationDuration={600}
          >
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={value => formatINR(Number(value))} contentStyle={tooltipStyle} itemStyle={{ color: "var(--ink)" }} />
          <Legend itemSorter={null} iconType="circle" formatter={legendText} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
