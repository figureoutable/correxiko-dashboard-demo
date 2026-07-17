import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkline } from "./sparkline";
import { Narrative } from "./narrative";
import { cn } from "@/lib/utils";
import type { HeadlineStat } from "@/lib/demo-data/headline";

export function HeadlineStatCard({ stat }: { stat: HeadlineStat }) {
  const goingUp = stat.changeLabel.trim().startsWith("+");
  const Icon = goingUp ? ArrowUpRight : ArrowDownRight;

  return (
    <Card>
      <CardContent className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {stat.label}
            </span>
            <div className="mt-1.5 text-2xl font-semibold tabular-nums text-foreground">
              {stat.value}
            </div>
          </div>
          <Sparkline data={stat.sparkline} positive={stat.isPositive} />
        </div>
        <span
          className={cn(
            "inline-flex items-center gap-1 text-xs font-medium",
            stat.isPositive ? "text-positive" : "text-negative"
          )}
        >
          <Icon className="size-3.5" strokeWidth={2} />
          {stat.changeLabel}
        </span>
        <Narrative>{stat.sentence}</Narrative>
      </CardContent>
    </Card>
  );
}
