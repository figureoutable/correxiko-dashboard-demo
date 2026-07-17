"use client";

import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { CashMonthPoint } from "@/lib/demo-data/cashflow-monthly";
import { formatGBPCompact } from "@/lib/format";
import { ChartTooltip } from "./chart-tooltip";

export function CashFlowChart({ data }: { data: CashMonthPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
        <CartesianGrid stroke="#ECEDEB" vertical={false} />
        <XAxis
          dataKey="month"
          tick={{ fontSize: 12, fill: "#8A8F8A" }}
          axisLine={{ stroke: "#E6E7E4" }}
          tickLine={false}
          interval={data.length > 12 ? 1 : 0}
        />
        <YAxis
          tick={{ fontSize: 12, fill: "#8A8F8A" }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => formatGBPCompact(v)}
          width={52}
        />
        <Tooltip content={<ChartTooltip valueFormatter={formatGBPCompact} />} />
        <Legend wrapperStyle={{ fontSize: 12, color: "#8A8F8A", paddingTop: 12 }} iconType="plainline" />
        <Line
          type="monotone"
          dataKey="closingBalanceLastYear"
          name="Last year"
          stroke="#B7BDB7"
          strokeWidth={1.75}
          strokeDasharray="5 4"
          dot={false}
        />
        <Line
          type="monotone"
          dataKey="closingBalance"
          name="This year"
          stroke="#1F4D3A"
          strokeWidth={2.5}
          dot={false}
          activeDot={{ r: 4, fill: "#1F4D3A" }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
