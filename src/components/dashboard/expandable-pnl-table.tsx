"use client";

import { Fragment, useMemo, useState } from "react";
import { ArrowDownRight, ArrowUpRight, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatGBP, formatSignedPercent } from "@/lib/format";
import { PNL_ROWS } from "@/lib/demo-data/pnl-rows";
import { getPnlComparison, pctChange, type PnlLineItems, type PnlView } from "@/lib/demo-data/pnl";

function cellValue(items: PnlLineItems, field: keyof PnlLineItems): number {
  return items[field];
}

function ChangeCell({ current, prior }: { current: number; prior: number }) {
  const change = pctChange(current, prior);
  const favourable = change >= 0;
  const Icon = favourable ? ArrowUpRight : ArrowDownRight;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 text-sm font-medium tabular-nums",
        favourable ? "text-positive" : "text-negative"
      )}
    >
      <Icon className="size-3.5 shrink-0" strokeWidth={2.5} />
      {formatSignedPercent(change)}
    </span>
  );
}

export function ExpandablePnlTable({ view }: { view: PnlView }) {
  const [expanded, setExpanded] = useState<Set<string>>(new Set(["Revenue"]));
  const comparison = useMemo(() => getPnlComparison(view), [view]);

  function toggleRow(label: string) {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(label)) next.delete(label);
      else next.add(label);
      return next;
    });
  }

  return (
    <div className="table-scroll overflow-x-auto">
      <table className="w-full min-w-[560px] text-sm">
        <thead>
          <tr className="border-b border-border text-xs text-muted-foreground">
            <th className="py-2 pr-2 text-left font-medium">Category</th>
            <th className="py-2 pr-2 text-right font-medium whitespace-nowrap">
              {comparison.periodLabel}
            </th>
            <th className="py-2 pr-2 text-right font-medium whitespace-nowrap">
              {comparison.priorLabel}
            </th>
            <th className="py-2 pl-2 text-right font-medium whitespace-nowrap">Change</th>
          </tr>
        </thead>
        <tbody>
          {PNL_ROWS.map((row) => {
            if (!row.field) return null;
            const current = cellValue(comparison.current, row.field);
            const prior = cellValue(comparison.prior, row.field);
            const hasSub = !!row.subAccounts?.length;
            const isExpanded = expanded.has(row.label);

            return (
              <Fragment key={row.label}>
                <tr
                  className={cn(
                    "border-b border-border last:border-0",
                    row.kind === "net" && "bg-muted/50",
                    row.kind === "subtotal" && "bg-muted/25"
                  )}
                >
                  <td className="py-2.5 pr-2">
                    <button
                      type="button"
                      disabled={!hasSub}
                      onClick={() => hasSub && toggleRow(row.label)}
                      className={cn(
                        "flex items-center gap-1.5 text-left",
                        hasSub && "cursor-pointer hover:text-primary",
                        !hasSub && "cursor-default"
                      )}
                    >
                      {hasSub ? (
                        <ChevronRight
                          className={cn(
                            "size-3.5 shrink-0 text-muted-foreground transition-transform",
                            isExpanded && "rotate-90"
                          )}
                          strokeWidth={2}
                        />
                      ) : (
                        <span className="inline-block size-3.5 shrink-0" />
                      )}
                      <span
                        className={cn(
                          "whitespace-nowrap",
                          (row.kind === "subtotal" || row.kind === "net") && "font-semibold",
                          row.kind === "net" && "text-foreground"
                        )}
                      >
                        {row.label}
                      </span>
                    </button>
                  </td>
                  <td
                    className={cn(
                      "py-2.5 pr-2 text-right tabular-nums whitespace-nowrap",
                      (row.kind === "subtotal" || row.kind === "net") && "font-semibold"
                    )}
                  >
                    {formatGBP(Math.round(current))}
                  </td>
                  <td className="py-2.5 pr-2 text-right tabular-nums whitespace-nowrap text-muted-foreground">
                    {formatGBP(Math.round(prior))}
                  </td>
                  <td className="py-2.5 pl-2 text-right whitespace-nowrap">
                    <ChangeCell current={current} prior={prior} />
                  </td>
                </tr>
                {hasSub &&
                  isExpanded &&
                  row.subAccounts!.map((sub) => {
                    const subCurrent = current * sub.share;
                    const subPrior = prior * sub.share;
                    return (
                      <tr
                        key={`${row.label}-${sub.label}`}
                        className="border-b border-border bg-background last:border-0"
                      >
                        <td className="py-2 pr-2 pl-9 whitespace-nowrap text-muted-foreground">
                          {sub.label}
                        </td>
                        <td className="py-2 pr-2 text-right tabular-nums whitespace-nowrap text-muted-foreground">
                          {formatGBP(Math.round(subCurrent))}
                        </td>
                        <td className="py-2 pr-2 text-right tabular-nums whitespace-nowrap text-muted-foreground">
                          {formatGBP(Math.round(subPrior))}
                        </td>
                        <td className="py-2 pl-2 text-right whitespace-nowrap">
                          <ChangeCell current={subCurrent} prior={subPrior} />
                        </td>
                      </tr>
                    );
                  })}
              </Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
