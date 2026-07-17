"use client";

import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { ChannelData } from "@/lib/demo-data/channels";
import { formatGBPCompact } from "@/lib/format";
import { ChartTooltip } from "./chart-tooltip";

const BAR_COLORS = ["#1F4D3A", "#3E6B57", "#7C9E8C", "#B7C7BD"];

export function ChannelRevenueChart({ data }: { data: ChannelData[] }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} layout="vertical" margin={{ top: 4, right: 24, left: 8, bottom: 4 }}>
        <CartesianGrid stroke="#ECEDEB" horizontal={false} />
        <XAxis
          type="number"
          tick={{ fontSize: 12, fill: "#8A8F8A" }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => formatGBPCompact(v)}
        />
        <YAxis
          type="category"
          dataKey="channel"
          tick={{ fontSize: 13, fill: "#1A1D1B" }}
          axisLine={false}
          tickLine={false}
          width={72}
        />
        <Tooltip content={<ChartTooltip valueFormatter={formatGBPCompact} />} cursor={{ fill: "#F1F2F0" }} />
        <Bar dataKey="revenue" name="Revenue" radius={[0, 8, 8, 0]} barSize={26}>
          {data.map((entry, i) => (
            <Cell key={entry.channel} fill={BAR_COLORS[i % BAR_COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
