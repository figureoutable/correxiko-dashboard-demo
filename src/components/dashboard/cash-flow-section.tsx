"use client";

import { useState } from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CashFlowChart } from "./cash-flow-chart";
import { Narrative } from "./narrative";
import { PillToggle } from "./pill-toggle";
import { formatGBP } from "@/lib/format";
import {
  CASH_FLOW_NARRATIVE,
  CASH_FLOW_SUMMARY,
  CASH_MONTHS_12,
  CASH_MONTHS_24,
} from "@/lib/demo-data/cashflow-monthly";

type Range = "12" | "24";

export function CashFlowSection() {
  const [range, setRange] = useState<Range>("12");
  const data = range === "12" ? CASH_MONTHS_12 : CASH_MONTHS_24;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Cash Flow</CardTitle>
        <CardDescription>
          Closing balance by month, compared with the same months last year.
        </CardDescription>
        <CardAction>
          <PillToggle
            size="sm"
            value={range}
            onChange={setRange}
            options={[
              { value: "12", label: "12 months" },
              { value: "24", label: "24 months" },
            ]}
          />
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-border bg-muted/40 px-3.5 py-3">
            <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Closing Balance
            </div>
            <div className="mt-1 text-lg font-semibold tabular-nums">
              {formatGBP(CASH_FLOW_SUMMARY.closingBalance)}
            </div>
          </div>
          <div className="rounded-xl border border-border bg-muted/40 px-3.5 py-3">
            <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Money In
            </div>
            <div className="mt-1 text-lg font-semibold tabular-nums text-positive">
              {formatGBP(CASH_FLOW_SUMMARY.moneyIn)}
            </div>
          </div>
          <div className="rounded-xl border border-border bg-muted/40 px-3.5 py-3">
            <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Money Out
            </div>
            <div className="mt-1 text-lg font-semibold tabular-nums text-negative">
              ({formatGBP(CASH_FLOW_SUMMARY.moneyOut)})
            </div>
          </div>
          <div className="rounded-xl border border-border bg-muted/40 px-3.5 py-3">
            <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Net Movement
            </div>
            <div className="mt-1 text-lg font-semibold tabular-nums text-positive">
              {formatGBP(CASH_FLOW_SUMMARY.netMovement)}
            </div>
          </div>
        </div>

        <CashFlowChart data={data} />
        <Narrative>{CASH_FLOW_NARRATIVE}</Narrative>
      </CardContent>
    </Card>
  );
}
