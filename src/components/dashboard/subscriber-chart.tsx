"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { SubscriberPoint } from "@/lib/demo-data/d2c";
import { formatNumber } from "@/lib/format";
import { ChartTooltip } from "./chart-tooltip";

export function SubscriberChart({ data }: { data: SubscriberPoint[] }) {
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
          domain={[1700, 2400]}
          width={44}
        />
        <Tooltip content={<ChartTooltip valueFormatter={(v) => formatNumber(v)} />} />
        <Line
          type="monotone"
          dataKey="subscribers"
          name="Active Subscribers"
          stroke="#1F4D3A"
          strokeWidth={2.5}
          dot={{ r: 3, fill: "#1F4D3A", strokeWidth: 0 }}
          activeDot={{ r: 5 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
