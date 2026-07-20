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
import type { CacLtvPoint } from "@/lib/demo-data/d2c";
import { formatGBP } from "@/lib/format";
import { ChartTooltip } from "./chart-tooltip";

export function CacLtvChart({ data }: { data: CacLtvPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={data} margin={{ top: 8, right: 12, left: -8, bottom: 0 }}>
        <CartesianGrid stroke="#ECEDEB" vertical={false} />
        <XAxis
          dataKey="month"
          tick={{ fontSize: 12, fill: "#8A8F8A" }}
          axisLine={{ stroke: "#E6E7E4" }}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 12, fill: "#8A8F8A" }}
          axisLine={false}
          tickLine={false}
          domain={[0, 90]}
          tickFormatter={(v) => `£${v}`}
          width={44}
        />
        <Tooltip content={<ChartTooltip valueFormatter={(v) => formatGBP(v, { decimals: 2 })} />} />
        <Legend wrapperStyle={{ fontSize: 12, color: "#8A8F8A", paddingTop: 12 }} iconType="plainline" />
        <Line
          type="monotone"
          dataKey="ltv"
          name="Customer LTV"
          stroke="#1F4D3A"
          strokeWidth={2.5}
          dot={{ r: 3, fill: "#1F4D3A", strokeWidth: 0 }}
          activeDot={{ r: 5 }}
        />
        <Line
          type="monotone"
          dataKey="cac"
          name="Blended CAC"
          stroke="#9C4838"
          strokeWidth={2}
          strokeDasharray="5 4"
          dot={false}
          activeDot={{ r: 4, fill: "#9C4838" }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
