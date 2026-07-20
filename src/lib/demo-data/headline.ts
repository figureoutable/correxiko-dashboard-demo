import { CURRENT, addMonths, monthRange } from "./months";
import { MONTHLY_PNL, getMonthlyPnl, pctChange, sumPnl } from "./pnl";

export type PeriodKey = "this-month" | "this-quarter" | "this-fy" | "custom";

export const PERIOD_OPTIONS: { key: PeriodKey; label: string }[] = [
  { key: "this-month", label: "This month" },
  { key: "this-quarter", label: "This quarter" },
  { key: "this-fy", label: "Financial year" },
  { key: "custom", label: "Custom" },
];

export interface HeadlineStat {
  label: string;
  value: string;
  changeLabel: string;
  isPositive: boolean;
  sparkline: number[];
  sentence: string;
}

function ebitdaOf(item: { grossProfit: number; totalOpex: number }): number {
  return item.grossProfit - item.totalOpex;
}

// Hand-tuned, period-specific figures for the metrics that aren't derived
// from the monthly P&L series (cash balance, CAC, LTV). Kept small and
// plausible so the period pills visibly change the page without needing a
// full simulation underneath.
const CASH_BY_PERIOD: Record<PeriodKey, { value: number; prior: number; spark: number[] }> = {
  "this-month": { value: 62400, prior: 60500, spark: [58200, 59500, 60100, 60900, 61600, 61900, 62100, 62400] },
  "this-quarter": { value: 62400, prior: 52800, spark: [54800, 56200, 57600, 58900, 60100, 61000, 61800, 62400] },
  "this-fy": { value: 62400, prior: 47800, spark: [48900, 51200, 53400, 55800, 57900, 59600, 61100, 62400] },
  custom: { value: 62400, prior: 47800, spark: [48900, 51200, 53400, 55800, 57900, 59600, 61100, 62400] },
};

const CAC_BY_PERIOD: Record<PeriodKey, { value: number; prior: number; spark: number[] }> = {
  "this-month": { value: 24.5, prior: 23.5, spark: [22.1, 22.8, 23.4, 22.9, 23.6, 24.1, 23.8, 24.5] },
  "this-quarter": { value: 24.1, prior: 21.7, spark: [21.2, 21.9, 22.6, 23.0, 23.4, 23.7, 23.9, 24.1] },
  "this-fy": { value: 23.6, prior: 20.9, spark: [20.9, 21.4, 22.0, 22.6, 23.0, 23.2, 23.4, 23.6] },
  custom: { value: 23.2, prior: 20.1, spark: [20.1, 20.7, 21.3, 21.9, 22.4, 22.8, 23.0, 23.2] },
};

const LTV_BY_PERIOD: Record<PeriodKey, { value: number; prior: number; spark: number[] }> = {
  "this-month": { value: 78.4, prior: 71.2, spark: [68.0, 69.2, 70.5, 72.8, 74.5, 75.1, 76.8, 78.4] },
  "this-quarter": { value: 77.6, prior: 69.8, spark: [69.2, 70.5, 72.8, 74.0, 75.1, 76.0, 76.8, 77.6] },
  "this-fy": { value: 76.2, prior: 66.4, spark: [66.4, 68.0, 70.5, 72.8, 74.0, 75.1, 75.8, 76.2] },
  custom: { value: 75.4, prior: 64.8, spark: [64.8, 66.4, 68.0, 70.5, 72.8, 74.0, 74.8, 75.4] },
};

function periodMonths(period: PeriodKey) {
  if (period === "this-month") {
    return { current: [CURRENT], prior: [{ year: CURRENT.year - 1, monthIdx: CURRENT.monthIdx }] };
  }
  if (period === "this-quarter") {
    const qStart = Math.floor(CURRENT.monthIdx / 3) * 3;
    return {
      current: monthRange({ year: CURRENT.year, monthIdx: qStart }, 3),
      prior: monthRange({ year: CURRENT.year - 1, monthIdx: qStart }, 3),
    };
  }
  if (period === "this-fy") {
    return {
      current: monthRange({ year: CURRENT.year, monthIdx: 0 }, CURRENT.monthIdx + 1),
      prior: monthRange({ year: CURRENT.year - 1, monthIdx: 0 }, CURRENT.monthIdx + 1),
    };
  }
  // custom — demo defaults to last 12 months
  const currentMonths = monthRange(addMonths(CURRENT, -11), 12);
  return {
    current: currentMonths,
    prior: currentMonths.map((m) => ({ year: m.year - 1, monthIdx: m.monthIdx })),
  };
}

function sumRange(months: { year: number; monthIdx: number }[]) {
  const items = months
    .map((m) => getMonthlyPnl(m))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .map((p) => p.actual);
  return sumPnl(items);
}

function sparkFor(months: { year: number; monthIdx: number }[], field: "totalRevenue" | "grossMarginPct" | "ebitda") {
  return months.map((m) => {
    const item = getMonthlyPnl(m)?.actual;
    if (!item) return 0;
    if (field === "ebitda") return Math.round(ebitdaOf(item));
    return field === "grossMarginPct" ? Number(item.grossMarginPct.toFixed(1)) : Math.round(item.totalRevenue);
  });
}

function last8(months: { year: number; monthIdx: number }[]) {
  return months.slice(-8);
}

export function getHeadlineStats(period: PeriodKey): HeadlineStat[] {
  const { current, prior } = periodMonths(period);
  const currentPnl = sumRange(current);
  const priorPnl = sumRange(prior);
  const currentEbitda = ebitdaOf(currentPnl);
  const priorEbitda = ebitdaOf(priorPnl);

  const sparkMonths = last8(MONTHLY_PNL.map((p) => p.key));

  const cash = CASH_BY_PERIOD[period];
  const cac = CAC_BY_PERIOD[period];
  const ltv = LTV_BY_PERIOD[period];

  const revChange = pctChange(currentPnl.totalRevenue, priorPnl.totalRevenue);
  const gmChange = currentPnl.grossMarginPct - priorPnl.grossMarginPct;
  const ebitdaChange = pctChange(currentEbitda, priorEbitda);
  const cashChange = pctChange(cash.value, cash.prior);
  const cacChange = pctChange(cac.value, cac.prior);
  const ltvChange = pctChange(ltv.value, ltv.prior);

  return [
    {
      label: "Revenue",
      value: `£${Math.round(currentPnl.totalRevenue).toLocaleString("en-GB")}`,
      changeLabel: `${revChange >= 0 ? "+" : ""}${revChange.toFixed(1)}% vs last year`,
      isPositive: revChange >= 0,
      sparkline: sparkFor(sparkMonths, "totalRevenue"),
      sentence:
        "Sales are up on the same period last year, led by UK D2C and a quieter but useful lift from QVC.",
    },
    {
      label: "Gross Margin",
      value: `${currentPnl.grossMarginPct.toFixed(1)}%`,
      changeLabel: `${gmChange >= 0 ? "+" : ""}${gmChange.toFixed(1)} pts vs last year`,
      isPositive: gmChange >= 0,
      sparkline: sparkFor(sparkMonths, "grossMarginPct"),
      sentence:
        "You're keeping more of each pound of sales after product and shipping costs than you were a year ago.",
    },
    {
      label: "EBITDA",
      value: `£${Math.round(currentEbitda).toLocaleString("en-GB")}`,
      changeLabel: `${ebitdaChange >= 0 ? "+" : ""}${ebitdaChange.toFixed(1)}% vs last year`,
      isPositive: ebitdaChange >= 0,
      sparkline: sparkFor(sparkMonths, "ebitda"),
      sentence:
        "Trading profit is healthy for the period, with marketing and fulfilment still the biggest cost levers.",
    },
    {
      label: "Cash Position",
      value: `£${cash.value.toLocaleString("en-GB")}`,
      changeLabel: `${cashChange >= 0 ? "+" : ""}${cashChange.toFixed(1)}% vs last year`,
      isPositive: cashChange >= 0,
      sparkline: cash.spark,
      sentence:
        "Cash has grown by an average of £4,200 a month over the last 3 months, so there's no runway concern at the current rate.",
    },
    {
      label: "Blended CAC",
      value: `£${cac.value.toFixed(2)}`,
      changeLabel: `${cacChange >= 0 ? "+" : ""}${cacChange.toFixed(1)}% vs last year`,
      isPositive: cacChange <= 0,
      sparkline: cac.spark,
      sentence:
        "Acquisition costs have edged up year on year, mostly from Meta, but LTV still covers the spend comfortably.",
    },
    {
      label: "Customer LTV",
      value: `£${ltv.value.toFixed(2)}`,
      changeLabel: `${ltvChange >= 0 ? "+" : ""}${ltvChange.toFixed(1)}% vs last year`,
      isPositive: ltvChange >= 0,
      sparkline: ltv.spark,
      sentence:
        "Each customer is worth more over their lifetime than a year ago, helped by stronger repeat purchase rates.",
    },
  ];
}
