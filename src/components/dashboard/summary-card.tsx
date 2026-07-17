import { Card, CardContent } from "@/components/ui/card";
import { StatusBadge } from "./status-badge";
import { Narrative } from "./narrative";
import type { SummaryCardData } from "@/lib/demo-data/summary";

export function SummaryCard({ data }: { data: SummaryCardData }) {
  return (
    <Card>
      <CardContent className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {data.label}
          </span>
          <StatusBadge status={data.status} />
        </div>
        <span className="text-xl font-semibold text-foreground sm:text-2xl">{data.headline}</span>
        <Narrative>{data.sentence}</Narrative>
      </CardContent>
    </Card>
  );
}
