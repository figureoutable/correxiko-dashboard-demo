"use client";

import { useMemo, useState } from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { SiteHeader } from "./site-header";
import { PillToggle } from "./pill-toggle";
import { SummaryCard } from "./summary-card";
import { HeadlineStatCard } from "./headline-stat-card";
import { ExpandablePnlTable } from "./expandable-pnl-table";
import { CashFlowSection } from "./cash-flow-section";
import { ChannelRevenueChart } from "./channel-revenue-chart";
import { CacLtvChart } from "./cac-ltv-chart";
import { D2cMetricCard } from "./d2c-metric-card";
import { Narrative } from "./narrative";
import { StatusBadge } from "./status-badge";
import { SectionHeading } from "./section-heading";
import { cn } from "@/lib/utils";
import { formatGBP, formatNumber } from "@/lib/format";
import { SUMMARY_CARDS } from "@/lib/demo-data/summary";
import { getHeadlineStats, PERIOD_OPTIONS, type PeriodKey } from "@/lib/demo-data/headline";
import type { PnlView } from "@/lib/demo-data/pnl";
import {
  BANK_ACCOUNTS,
  TAX_LIABILITIES,
  TAX_NARRATIVE,
  TOTAL_CASH,
  TOTAL_OUTSTANDING_TAX,
} from "@/lib/demo-data/bank";
import {
  CHANNEL_NARRATIVE,
  CHANNEL_REVENUE,
  TOP_SKUS,
  TOTAL_CHANNEL_REVENUE,
} from "@/lib/demo-data/channels";
import {
  CAC_LTV_TREND,
  CHANNEL_CAC,
  D2C_KPIS,
  TOTAL_MARKETING_SPEND,
  TOTAL_NEW_CUSTOMERS,
} from "@/lib/demo-data/d2c";
import {
  STOCK_LEVELS,
  WORKING_CAPITAL_NARRATIVE,
  WORKING_CAPITAL_ROWS,
} from "@/lib/demo-data/working-capital";

export function DashboardPage() {
  const [period, setPeriod] = useState<PeriodKey>("this-month");
  const [pnlView, setPnlView] = useState<PnlView>("monthly");
  const headlines = useMemo(() => getHeadlineStats(period), [period]);
  const blendedCac = TOTAL_MARKETING_SPEND / TOTAL_NEW_CUSTOMERS;

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        <div className="flex flex-col gap-5 sm:gap-6">
          <SiteHeader />

          <div className="overflow-x-auto pb-1">
            <PillToggle
              value={period}
              onChange={setPeriod}
              options={PERIOD_OPTIONS.map((o) => ({ value: o.key, label: o.label }))}
              className="w-max max-w-none"
            />
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-8 sm:mt-10 sm:gap-10">
          {/* Top summary cards */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {SUMMARY_CARDS.map((card) => (
              <SummaryCard key={card.label} data={card} />
            ))}
          </section>

          {/* Headline numbers */}
          <section>
            <SectionHeading title="Headline numbers" className="mb-3" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {headlines.map((stat) => (
                <HeadlineStatCard key={stat.label} stat={stat} />
              ))}
            </div>
          </section>

          {/* Profit & Loss */}
          <section>
            <Card>
              <CardHeader>
                <CardTitle>Profit & Loss</CardTitle>
                <CardDescription>Click a category to see the accounts behind it.</CardDescription>
                <CardAction>
                  <PillToggle
                    size="sm"
                    value={pnlView}
                    onChange={setPnlView}
                    options={[
                      { value: "monthly", label: "Monthly" },
                      { value: "quarterly", label: "Quarterly" },
                      { value: "annual", label: "Annual" },
                    ]}
                  />
                </CardAction>
              </CardHeader>
              <CardContent>
                <ExpandablePnlTable view={pnlView} />
              </CardContent>
            </Card>
          </section>

          {/* Bank Balance + Cash Position / Tax */}
          <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle>Bank Balance</CardTitle>
                  <StatusBadge status="good" />
                </div>
                <CardDescription>Where the cash is sitting today.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-2.5">
                  {BANK_ACCOUNTS.map((account) => (
                    <div
                      key={account.name}
                      className="flex items-center justify-between gap-3 rounded-xl border border-border px-3.5 py-3"
                    >
                      <span className="text-sm text-foreground">{account.name}</span>
                      <span className="text-sm font-semibold tabular-nums">
                        {formatGBP(account.balance)}
                      </span>
                    </div>
                  ))}
                  <div className="mt-1 flex items-center justify-between gap-3 rounded-xl bg-muted/60 px-3.5 py-3">
                    <span className="text-sm font-semibold">Total Cash</span>
                    <span className="text-base font-semibold tabular-nums text-positive">
                      {formatGBP(TOTAL_CASH)}
                    </span>
                  </div>
                </div>
                <Narrative className="mt-4">
                  Most of the cash is in the current account for day-to-day trading, with a
                  healthy buffer parked in savings.
                </Narrative>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle>Cash Position — Tax</CardTitle>
                  <StatusBadge status="good" />
                </div>
                <CardDescription>Upcoming tax bills and how long you have to pay them.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                {TAX_LIABILITIES.map((tax) => (
                  <div
                    key={tax.label}
                    className="rounded-xl border border-border px-3.5 py-3.5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-sm font-medium">{tax.label}</div>
                        <div className="mt-0.5 text-xs text-muted-foreground">
                          Due {tax.dueDate}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-base font-semibold tabular-nums">
                          {formatGBP(tax.amount)}
                        </div>
                        <div className="mt-0.5 text-xs text-muted-foreground">
                          {tax.daysRemaining} days left
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                <div className="rounded-xl bg-muted/60 px-3.5 py-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold">Total Outstanding Tax</span>
                    <span className="text-base font-semibold tabular-nums">
                      {formatGBP(TOTAL_OUTSTANDING_TAX)}
                    </span>
                  </div>
                  <Narrative className="mt-2">{TAX_NARRATIVE}</Narrative>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Cash Flow */}
          <section>
            <CashFlowSection />
          </section>

          {/* Revenue by Channel */}
          <section>
            <SectionHeading title="Revenue by Channel" className="mb-3" />
            <div className="grid grid-cols-1 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Channel mix this month</CardTitle>
                  <CardDescription>
                    Revenue, margin, and new vs repeat customer split by channel.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-5">
                  <ChannelRevenueChart data={CHANNEL_REVENUE} />
                  <div className="table-scroll overflow-x-auto">
                    <Table className="min-w-[640px]">
                      <TableHeader>
                        <TableRow>
                          <TableHead>Channel</TableHead>
                          <TableHead className="text-right">Revenue</TableHead>
                          <TableHead className="text-right">% of Total</TableHead>
                          <TableHead className="text-right">Gross Margin</TableHead>
                          <TableHead className="text-right">New</TableHead>
                          <TableHead className="text-right">Repeat</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {CHANNEL_REVENUE.map((c) => (
                          <TableRow key={c.channel}>
                            <TableCell className="font-medium">{c.channel}</TableCell>
                            <TableCell className="text-right tabular-nums">
                              {formatGBP(c.revenue)}
                            </TableCell>
                            <TableCell className="text-right tabular-nums text-muted-foreground">
                              {((c.revenue / TOTAL_CHANNEL_REVENUE) * 100).toFixed(1)}%
                            </TableCell>
                            <TableCell className="text-right font-medium tabular-nums text-positive">
                              {c.marginPct}%
                            </TableCell>
                            <TableCell className="text-right tabular-nums text-muted-foreground">
                              {c.newPct}%
                            </TableCell>
                            <TableCell className="text-right tabular-nums text-muted-foreground">
                              {c.repeatPct}%
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                  <Narrative>{CHANNEL_NARRATIVE}</Narrative>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Top 5 SKUs (D2C)</CardTitle>
                  <CardDescription>
                    Best-selling products across UK & US direct-to-consumer channels.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="table-scroll overflow-x-auto">
                    <Table className="min-w-[520px]">
                      <TableHeader>
                        <TableRow>
                          <TableHead>SKU</TableHead>
                          <TableHead className="text-right">Revenue</TableHead>
                          <TableHead className="text-right">Units Sold</TableHead>
                          <TableHead className="text-right">Gross Margin</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {TOP_SKUS.map((sku) => (
                          <TableRow key={sku.sku}>
                            <TableCell className="font-medium">{sku.sku}</TableCell>
                            <TableCell className="text-right tabular-nums">
                              {formatGBP(sku.revenue)}
                            </TableCell>
                            <TableCell className="text-right tabular-nums text-muted-foreground">
                              {formatNumber(sku.units)}
                            </TableCell>
                            <TableCell className="text-right font-medium tabular-nums text-positive">
                              {sku.marginPct}%
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                  <Narrative className="mt-4">
                    Marine Collagen Powder 1kg remains the hero SKU — strong revenue and the
                    fattest margin of the range.
                  </Narrative>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* D2C Metrics */}
          <section>
            <SectionHeading title="D2C Metrics" className="mb-3" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {D2C_KPIS.map((kpi) => (
                <D2cMetricCard key={kpi.label} data={kpi} />
              ))}
            </div>

            <Card className="mt-4">
              <CardHeader>
                <CardTitle>CAC vs Customer LTV</CardTitle>
                <CardDescription>
                  Trailing 12 months — what it costs to win a customer vs what they&apos;re worth
                  over time.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <CacLtvChart data={CAC_LTV_TREND} />
                <Narrative className="mt-4">
                  LTV has risen from £68 to £78 over the year while CAC stayed in the low-to-mid
                  £20s, so the gap between the two keeps widening in your favour.
                </Narrative>
              </CardContent>
            </Card>

            <Card className="mt-4">
              <CardHeader>
                <CardTitle>CAC & ROAS by Channel</CardTitle>
                <CardDescription>
                  Marketing spend, acquisition cost and return on ad spend this month.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="table-scroll overflow-x-auto">
                  <Table className="min-w-[560px]">
                    <TableHeader>
                      <TableRow>
                        <TableHead>Channel</TableHead>
                        <TableHead className="text-right">Spend</TableHead>
                        <TableHead className="text-right">New Customers</TableHead>
                        <TableHead className="text-right">CAC</TableHead>
                        <TableHead className="text-right">ROAS</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {CHANNEL_CAC.map((c) => (
                        <TableRow key={c.channel}>
                          <TableCell className="font-medium">{c.channel}</TableCell>
                          <TableCell className="text-right tabular-nums">
                            {formatGBP(c.spend)}
                          </TableCell>
                          <TableCell className="text-right tabular-nums text-muted-foreground">
                            {formatNumber(c.newCustomers)}
                          </TableCell>
                          <TableCell className="text-right font-medium tabular-nums">
                            {formatGBP(c.cac, { decimals: 2 })}
                          </TableCell>
                          <TableCell className="text-right tabular-nums text-positive">
                            {c.roas.toFixed(1)}x
                          </TableCell>
                        </TableRow>
                      ))}
                      <TableRow className="bg-muted/40">
                        <TableCell className="font-semibold">Blended</TableCell>
                        <TableCell className="text-right font-semibold tabular-nums">
                          {formatGBP(TOTAL_MARKETING_SPEND)}
                        </TableCell>
                        <TableCell className="text-right font-semibold tabular-nums">
                          {formatNumber(TOTAL_NEW_CUSTOMERS)}
                        </TableCell>
                        <TableCell className="text-right font-semibold tabular-nums">
                          {formatGBP(blendedCac, { decimals: 2 })}
                        </TableCell>
                        <TableCell />
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
                <Narrative className="mt-4">
                  Email and affiliate are the cheapest ways to win customers; Meta still brings
                  volume but at the highest cost per acquisition.
                </Narrative>
              </CardContent>
            </Card>
          </section>

          {/* Working Capital */}
          <section>
            <SectionHeading title="Working Capital" className="mb-3" />
            <div className="grid grid-cols-1 gap-4">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle>Stock, debtors & creditors</CardTitle>
                    <StatusBadge status="good" />
                  </div>
                  <CardDescription>
                    How quickly stock turns, customers pay, and suppliers get paid.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="table-scroll overflow-x-auto">
                    <Table className="min-w-[480px]">
                      <TableHeader>
                        <TableRow>
                          <TableHead>Metric</TableHead>
                          <TableHead className="text-right">Value</TableHead>
                          <TableHead>Note</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {WORKING_CAPITAL_ROWS.map((row) => (
                          <TableRow key={row.label}>
                            <TableCell
                              className={cn(
                                "font-medium",
                                row.indent && "pl-8 text-muted-foreground font-normal"
                              )}
                            >
                              {row.label}
                            </TableCell>
                            <TableCell className="text-right font-semibold tabular-nums">
                              {row.value}
                            </TableCell>
                            <TableCell className="text-muted-foreground">{row.note}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                  <Narrative className="mt-4">{WORKING_CAPITAL_NARRATIVE}</Narrative>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle>Stock levels by SKU</CardTitle>
                    <StatusBadge status="attention" />
                  </div>
                  <CardDescription>
                    Weeks of cover remaining — anything under 4 weeks is flagged to reorder.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="table-scroll overflow-x-auto">
                    <Table className="min-w-[560px]">
                      <TableHeader>
                        <TableRow>
                          <TableHead>SKU</TableHead>
                          <TableHead className="text-right">Stock Units</TableHead>
                          <TableHead className="text-right">Weeks of Cover</TableHead>
                          <TableHead className="text-right">Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {STOCK_LEVELS.map((row) => (
                          <TableRow key={row.sku}>
                            <TableCell className="font-medium">{row.sku}</TableCell>
                            <TableCell className="text-right tabular-nums">
                              {formatNumber(row.stockUnits)}
                            </TableCell>
                            <TableCell
                              className={cn(
                                "text-right font-medium tabular-nums",
                                row.reorder ? "text-negative" : "text-positive"
                              )}
                            >
                              {row.weeksCover.toFixed(1)} wks
                            </TableCell>
                            <TableCell className="text-right">
                              {row.reorder ? (
                                <Badge variant="negative">Reorder now</Badge>
                              ) : (
                                <Badge variant="positive">Healthy</Badge>
                              )}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                  <Narrative className="mt-4">
                    Capsules and Omega 3 are running light — worth placing a reorder this week so
                    you don&apos;t risk stockouts into August.
                  </Narrative>
                </CardContent>
              </Card>
            </div>
          </section>

          <footer className="border-t border-border pt-6 pb-2 text-center text-xs text-muted-foreground">
            Prepared for Correxiko · demo data as of 17 Jul 2026 · not live figures
          </footer>
        </div>
      </div>
    </div>
  );
}
