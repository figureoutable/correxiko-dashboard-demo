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
// from the monthly P&L series (cash balance, CAC, churn). Kept small and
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

const CHURN_BY_PERIOD: Record<PeriodKey, { value: number; prior: number; spark: number[] }> = {
  "this-month": { value: 4.2, prior: 5.8, spark: [5.1, 4.9, 4.8, 4.7, 4.6, 4.4, 4.3, 4.2] },
  "this-quarter": { value: 4.4, prior: 5.9, spark: [5.3, 5.1, 4.9, 4.8, 4.6, 4.5, 4.4, 4.4] },
  "this-fy": { value: 4.6, prior: 6.1, spark: [5.6, 5.4, 5.2, 5.0, 4.9, 4.8, 4.7, 4.6] },
  custom: { value: 4.7, prior: 6.3, spark: [5.8, 5.6, 5.4, 5.2, 5.0, 4.9, 4.8, 4.7] },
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
  const churn = CHURN_BY_PERIOD[period];

  const revChange = pctChange(currentPnl.totalRevenue, priorPnl.totalRevenue);
  const gmChange = currentPnl.grossMarginPct - priorPnl.grossMarginPct;
  const ebitdaChange = pctChange(currentEbitda, priorEbitda);
  const cashChange = pctChange(cash.value, cash.prior);
  const cacChange = pctChange(cac.value, cac.prior);
  const churnChange = pctChange(churn.value, churn.prior);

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
      label: "Subscriber Churn",
      value: `${churn.value.toFixed(1)}%`,
      changeLabel: `${churnChange >= 0 ? "+" : ""}${churnChange.toFixed(1)}% vs last year`,
      isPositive: churnChange <= 0,
      sparkline: churn.spark,
      sentence:
        "Fewer people are cancelling than this time last year, which is quietly one of the strongest retention signals on the page.",
    },
  ];
}
