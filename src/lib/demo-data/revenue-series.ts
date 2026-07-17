import { CURRENT, MonthKey, monthRange, seededNoise } from "./months";

// Seasonal index by calendar month (Jan..Dec). Nov/Dec run ~38-40% above the
// yearly average, Jan/Feb sit ~20-23% below it.
const SEASONALITY: number[] = [
  0.8, 0.82, 0.92, 0.95, 1.0, 1.02, 1.0, 0.95, 1.05, 1.15, 1.38, 1.42,
];

// Average monthly revenue base per calendar year, chosen so full-year totals
// grow ~15-20% YoY across 2023-2025, and 2026 lands on the £46.2k July MTD
// figure used throughout the rest of the dashboard.
const YEAR_BASE: Record<number, number> = {
  2022: 27200,
  2023: 30500,
  2024: 35300,
  2025: 42400,
  2026: 46200,
};

function baseForYear(year: number): number {
  return YEAR_BASE[year] ?? YEAR_BASE[2026] * Math.pow(1.17, year - 2026);
}

// Budget is planned smoothly (no noise); actual results deviate from it
// month to month, which is what drives the variance columns in the P&L.
const BUDGET_VARIANCE_BY_MONTH: number[] = [
  -0.05, -0.03, 0.02, 0.03, 0.02, 0.03, 0.05, -0.02, 0.04, 0.05, 0.03, 0.01,
];

export interface MonthlyRevenuePoint {
  key: MonthKey;
  actual: number;
  budget: number;
}

const seriesStart: MonthKey = { year: 2022, monthIdx: 0 };
const seriesLength =
  (CURRENT.year - seriesStart.year) * 12 + (CURRENT.monthIdx - seriesStart.monthIdx) + 1;

function computeRevenueForMonth(m: MonthKey, index: number): MonthlyRevenuePoint {
  const base = baseForYear(m.year);
  const seasonal = SEASONALITY[m.monthIdx];
  const isCurrent = m.year === CURRENT.year && m.monthIdx === CURRENT.monthIdx;
  const noise = isCurrent ? 0 : seededNoise(index * 3.7) * 0.035;
  const actual = Math.round((base * seasonal * (1 + noise)) / 10) * 10;
  const variance = BUDGET_VARIANCE_BY_MONTH[m.monthIdx];
  const budget = Math.round(actual / (1 + variance) / 10) * 10;
  return { key: m, actual, budget };
}

const FULL_SERIES: MonthlyRevenuePoint[] = monthRange(seriesStart, seriesLength).map((m, i) =>
  computeRevenueForMonth(m, i)
);

export function getRevenueSeries(): MonthlyRevenuePoint[] {
  return FULL_SERIES;
}

export function getRevenuePoint(key: MonthKey): MonthlyRevenuePoint {
  const found = FULL_SERIES.find(
    (p) => p.key.year === key.year && p.key.monthIdx === key.monthIdx
  );
  if (!found) {
    return computeRevenueForMonth(key, 0);
  }
  return found;
}

export function getLastYearActual(key: MonthKey): number {
  const priorYear = { year: key.year - 1, monthIdx: key.monthIdx };
  return getRevenuePoint(priorYear).actual;
}
