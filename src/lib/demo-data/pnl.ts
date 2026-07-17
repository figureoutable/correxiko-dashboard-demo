import { CURRENT, MonthKey, monthLabel, monthRange, seededNoise } from "./months";
import { getRevenueSeries, MonthlyRevenuePoint } from "./revenue-series";

// Channel mix mirrors the "Revenue by Channel" section exactly for the
// current month (28,000 / 8,500 / 6,200 / 3,500 of 46,200).
const CHANNEL_MIX = {
  ukD2C: 28000 / 46200,
  usD2C: 8500 / 46200,
  qvc: 6200 / 46200,
  wholesale: 3500 / 46200,
};

const BASE_GROSS_MARGIN = 0.677;

const OPEX_PCT = {
  payrollContractors: 0.15,
  marketing: 0.172,
  fulfilment: 0.085,
  platformFees: 0.035,
  software: 0.013,
  officeAdmin: 0.028,
  professionalFees: 0.012,
};

const OTHER_INCOME_PCT = 0.003;
const OTHER_EXPENSES_PCT = 0.004;

export interface PnlLineItems {
  ukD2C: number;
  usD2C: number;
  qvc: number;
  wholesale: number;
  totalRevenue: number;
  costOfSales: number;
  grossProfit: number;
  grossMarginPct: number;
  payrollContractors: number;
  marketing: number;
  fulfilment: number;
  platformFees: number;
  software: number;
  officeAdmin: number;
  professionalFees: number;
  totalOpex: number;
  otherIncome: number;
  otherExpenses: number;
  netProfit: number;
  netMarginPct: number;
}

function computePnlFromRevenue(revenue: number, seed: number, smooth: boolean): PnlLineItems {
  const jitter = (amplitude: number, offset: number) =>
    smooth ? 0 : seededNoise(seed + offset) * amplitude;

  const gm = BASE_GROSS_MARGIN + jitter(0.02, 1);
  const grossProfit = revenue * gm;
  const costOfSales = revenue - grossProfit;

  const payrollContractors = revenue * (OPEX_PCT.payrollContractors + jitter(0.004, 4));
  const marketing = revenue * (OPEX_PCT.marketing + jitter(0.012, 2));
  const fulfilment = revenue * (OPEX_PCT.fulfilment + jitter(0.006, 3));
  const platformFees = revenue * (OPEX_PCT.platformFees + jitter(0.003, 5));
  const software = revenue * (OPEX_PCT.software + jitter(0.001, 6));
  const officeAdmin = revenue * (OPEX_PCT.officeAdmin + jitter(0.002, 7));
  const professionalFees = revenue * (OPEX_PCT.professionalFees + jitter(0.002, 8));
  const totalOpex =
    payrollContractors + marketing + fulfilment + platformFees + software + officeAdmin + professionalFees;

  const otherIncome = revenue * (OTHER_INCOME_PCT + Math.max(0, jitter(0.001, 9)));
  const otherExpenses = revenue * (OTHER_EXPENSES_PCT + Math.max(0, jitter(0.001, 10)));

  const netProfit = grossProfit - totalOpex + otherIncome - otherExpenses;

  return {
    ukD2C: revenue * CHANNEL_MIX.ukD2C,
    usD2C: revenue * CHANNEL_MIX.usD2C,
    qvc: revenue * CHANNEL_MIX.qvc,
    wholesale: revenue * CHANNEL_MIX.wholesale,
    totalRevenue: revenue,
    costOfSales,
    grossProfit,
    grossMarginPct: (grossProfit / revenue) * 100,
    payrollContractors,
    marketing,
    fulfilment,
    platformFees,
    software,
    officeAdmin,
    professionalFees,
    totalOpex,
    otherIncome,
    otherExpenses,
    netProfit,
    netMarginPct: (netProfit / revenue) * 100,
  };
}

export function sumPnl(items: PnlLineItems[]): PnlLineItems {
  const sum = items.reduce<Omit<PnlLineItems, "grossMarginPct" | "netMarginPct">>(
    (acc, it) => ({
      ukD2C: acc.ukD2C + it.ukD2C,
      usD2C: acc.usD2C + it.usD2C,
      qvc: acc.qvc + it.qvc,
      wholesale: acc.wholesale + it.wholesale,
      totalRevenue: acc.totalRevenue + it.totalRevenue,
      costOfSales: acc.costOfSales + it.costOfSales,
      grossProfit: acc.grossProfit + it.grossProfit,
      payrollContractors: acc.payrollContractors + it.payrollContractors,
      marketing: acc.marketing + it.marketing,
      fulfilment: acc.fulfilment + it.fulfilment,
      platformFees: acc.platformFees + it.platformFees,
      software: acc.software + it.software,
      officeAdmin: acc.officeAdmin + it.officeAdmin,
      professionalFees: acc.professionalFees + it.professionalFees,
      totalOpex: acc.totalOpex + it.totalOpex,
      otherIncome: acc.otherIncome + it.otherIncome,
      otherExpenses: acc.otherExpenses + it.otherExpenses,
      netProfit: acc.netProfit + it.netProfit,
    }),
    {
      ukD2C: 0,
      usD2C: 0,
      qvc: 0,
      wholesale: 0,
      totalRevenue: 0,
      costOfSales: 0,
      grossProfit: 0,
      payrollContractors: 0,
      marketing: 0,
      fulfilment: 0,
      platformFees: 0,
      software: 0,
      officeAdmin: 0,
      professionalFees: 0,
      totalOpex: 0,
      otherIncome: 0,
      otherExpenses: 0,
      netProfit: 0,
    }
  );
  return {
    ...sum,
    grossMarginPct: (sum.grossProfit / sum.totalRevenue) * 100,
    netMarginPct: (sum.netProfit / sum.totalRevenue) * 100,
  };
}

export interface PnlPeriod {
  label: string;
  key: MonthKey;
  actual: PnlLineItems;
}

const revenueSeries = getRevenueSeries();

// The current month is pinned to the exact headline figures used elsewhere
// on the page (Revenue £46,200, Gross Margin 68%) so every section agrees.
const CURRENT_MONTH_ACTUAL: PnlLineItems = (() => {
  const totalRevenue = 46200;
  const grossMarginPct = 68;
  const grossProfit = totalRevenue * (grossMarginPct / 100);
  const costOfSales = totalRevenue - grossProfit;
  const netProfit = 7453;
  const otherIncome = totalRevenue * OTHER_INCOME_PCT;
  const otherExpenses = totalRevenue * OTHER_EXPENSES_PCT;
  const totalOpexTarget = grossProfit + otherIncome - otherExpenses - netProfit;
  const rawOpex = {
    payrollContractors: totalRevenue * OPEX_PCT.payrollContractors,
    marketing: totalRevenue * OPEX_PCT.marketing,
    fulfilment: totalRevenue * OPEX_PCT.fulfilment,
    platformFees: totalRevenue * OPEX_PCT.platformFees,
    software: totalRevenue * OPEX_PCT.software,
    officeAdmin: totalRevenue * OPEX_PCT.officeAdmin,
    professionalFees: totalRevenue * OPEX_PCT.professionalFees,
  };
  const rawTotal = Object.values(rawOpex).reduce((a, b) => a + b, 0);
  const scale = totalOpexTarget / rawTotal;
  const payrollContractors = rawOpex.payrollContractors * scale;
  const marketing = rawOpex.marketing * scale;
  const fulfilment = rawOpex.fulfilment * scale;
  const platformFees = rawOpex.platformFees * scale;
  const software = rawOpex.software * scale;
  const officeAdmin = rawOpex.officeAdmin * scale;
  const professionalFees = rawOpex.professionalFees * scale;
  return {
    ukD2C: 28000,
    usD2C: 8500,
    qvc: 6200,
    wholesale: 3500,
    totalRevenue,
    costOfSales,
    grossProfit,
    grossMarginPct,
    payrollContractors,
    marketing,
    fulfilment,
    platformFees,
    software,
    officeAdmin,
    professionalFees,
    totalOpex: totalOpexTarget,
    otherIncome,
    otherExpenses,
    netProfit,
    netMarginPct: (netProfit / totalRevenue) * 100,
  };
})();

function pnlPointFromRevenuePoint(p: MonthlyRevenuePoint, index: number): PnlPeriod {
  const isCurrent = p.key.year === CURRENT.year && p.key.monthIdx === CURRENT.monthIdx;
  return {
    label: monthLabel(p.key),
    key: p.key,
    actual: isCurrent ? CURRENT_MONTH_ACTUAL : computePnlFromRevenue(p.actual, index, false),
  };
}

export const MONTHLY_PNL: PnlPeriod[] = revenueSeries.map((p, i) => pnlPointFromRevenuePoint(p, i));

export function getMonthlyPnl(key: MonthKey): PnlPeriod | undefined {
  return MONTHLY_PNL.find((p) => p.key.year === key.year && p.key.monthIdx === key.monthIdx);
}

function quarterMonths(year: number, q: number): MonthKey[] {
  const startMonth = (q - 1) * 3;
  return monthRange({ year, monthIdx: startMonth }, 3);
}

function pnlForMonths(months: MonthKey[]): PnlLineItems | undefined {
  const items = months.map((m) => getMonthlyPnl(m)).filter(Boolean) as PnlPeriod[];
  if (items.length === 0) return undefined;
  return sumPnl(items.map((p) => p.actual));
}

export type PnlView = "monthly" | "quarterly" | "annual";

export interface PnlComparison {
  view: PnlView;
  periodLabel: string;
  priorLabel: string;
  current: PnlLineItems;
  prior: PnlLineItems;
}

const currentQuarter = Math.floor(CURRENT.monthIdx / 3) + 1;
let lastCompleteQuarterYear = CURRENT.year;
let lastCompleteQuarter = currentQuarter - 1;
if (lastCompleteQuarter === 0) {
  lastCompleteQuarter = 4;
  lastCompleteQuarterYear -= 1;
}

const lastCompleteYear = CURRENT.year - 1;

export function getPnlComparison(view: PnlView): PnlComparison {
  if (view === "monthly") {
    const current = getMonthlyPnl(CURRENT)!.actual;
    const prior = getMonthlyPnl({ year: CURRENT.year - 1, monthIdx: CURRENT.monthIdx })!.actual;
    return {
      view,
      periodLabel: monthLabel(CURRENT),
      priorLabel: monthLabel({ year: CURRENT.year - 1, monthIdx: CURRENT.monthIdx }),
      current,
      prior,
    };
  }
  if (view === "quarterly") {
    const currentMonths = quarterMonths(lastCompleteQuarterYear, lastCompleteQuarter);
    const priorMonths = quarterMonths(lastCompleteQuarterYear - 1, lastCompleteQuarter);
    return {
      view,
      periodLabel: `Q${lastCompleteQuarter} '${String(lastCompleteQuarterYear).slice(2)}`,
      priorLabel: `Q${lastCompleteQuarter} '${String(lastCompleteQuarterYear - 1).slice(2)}`,
      current: pnlForMonths(currentMonths)!,
      prior: pnlForMonths(priorMonths)!,
    };
  }
  const currentMonths = monthRange({ year: lastCompleteYear, monthIdx: 0 }, 12);
  const priorMonths = monthRange({ year: lastCompleteYear - 1, monthIdx: 0 }, 12);
  return {
    view,
    periodLabel: String(lastCompleteYear),
    priorLabel: String(lastCompleteYear - 1),
    current: pnlForMonths(currentMonths)!,
    prior: pnlForMonths(priorMonths)!,
  };
}

export function pctChange(current: number, prior: number): number {
  if (prior === 0) return 0;
  return ((current - prior) / prior) * 100;
}
