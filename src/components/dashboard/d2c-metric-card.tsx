import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Narrative } from "./narrative";
import { cn } from "@/lib/utils";
import type { D2cKpiData } from "@/lib/demo-data/d2c";

export function D2cMetricCard({ data }: { data: D2cKpiData }) {
  const Icon = data.changeDirection === "up" ? ArrowUpRight : ArrowDownRight;

  return (
    <Card>
      <CardContent className="flex flex-col gap-2.5">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {data.label}
        </span>
        <span className="text-2xl font-semibold tabular-nums text-foreground">{data.value}</span>
        <span
          className={cn(
            "inline-flex items-center gap-1 text-xs font-medium",
            data.isPositive ? "text-positive" : "text-negative"
          )}
        >
          <Icon className="size-3.5" strokeWidth={2} />
          {data.changeLabel}
        </span>
        <Narrative>{data.sentence}</Narrative>
      </CardContent>
    </Card>
  );
}
