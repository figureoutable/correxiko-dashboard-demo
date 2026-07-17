import { addMonths, CURRENT, monthLabel, monthRange, seededNoise } from "./months";

export interface CashMonthPoint {
  month: string;
  closingBalance: number;
  closingBalanceLastYear: number;
}

// 24 months of closing balance, gently trending upward with realistic month
// to month wobble. The current month lands on £62,400 to match the
// headline "Cash Position" figure used elsewhere on the page.
const END_BALANCE = 62400;
const START_BALANCE_24MO_AGO = 31800;

function buildBalances(months: number, endValue: number, startValue: number): number[] {
  const values: number[] = [];
  for (let i = 0; i < months; i++) {
    const progress = i / (months - 1);
    const trend = startValue + (endValue - startValue) * progress;
    const noise = seededNoise(i * 4.2) * 1400;
    values.push(Math.round((trend + noise) / 10) * 10);
  }
  values[values.length - 1] = endValue;
  return values;
}

const balances24 = buildBalances(24, END_BALANCE, START_BALANCE_24MO_AGO);

export const CASH_MONTHS_24: CashMonthPoint[] = monthRange(addMonths(CURRENT, -23), 24).map((key, i) => ({
  month: monthLabel(key),
  closingBalance: balances24[i],
  closingBalanceLastYear: balances24[Math.max(0, i - 12)] ?? balances24[0],
}));

export const CASH_MONTHS_12: CashMonthPoint[] = CASH_MONTHS_24.slice(-12);

export interface CashFlowSummary {
  closingBalance: number;
  moneyIn: number;
  moneyOut: number;
  netMovement: number;
}

export const CASH_FLOW_SUMMARY: CashFlowSummary = {
  closingBalance: 62400,
  moneyIn: 48900,
  moneyOut: 41300,
  netMovement: 7600,
};

export const CASH_FLOW_NARRATIVE =
  "Cash has grown consistently, averaging £6,800 a month over the last 3 months, mostly thanks to stronger D2C repeat revenue and tighter marketing spend.";
