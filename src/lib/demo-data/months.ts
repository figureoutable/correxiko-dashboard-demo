// Shared month/date scaffolding for all demo datasets.
// "Current" period is fixed to Jul 2026 (MTD) so every section of the
// dashboard tells one consistent story.

export const MONTH_LABELS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export const CURRENT_YEAR = 2026;
export const CURRENT_MONTH_IDX = 6; // July, 0-indexed

export interface MonthKey {
  year: number;
  monthIdx: number; // 0-11
}

export function monthLabel(m: MonthKey, withYear = true): string {
  const label = MONTH_LABELS[m.monthIdx];
  return withYear ? `${label} ${String(m.year).slice(2)}` : label;
}

export function addMonths(m: MonthKey, delta: number): MonthKey {
  const total = m.year * 12 + m.monthIdx + delta;
  return { year: Math.floor(total / 12), monthIdx: ((total % 12) + 12) % 12 };
}

export function monthRange(start: MonthKey, count: number): MonthKey[] {
  return Array.from({ length: count }, (_, i) => addMonths(start, i));
}

export function isSameMonth(a: MonthKey, b: MonthKey): boolean {
  return a.year === b.year && a.monthIdx === b.monthIdx;
}

export const CURRENT: MonthKey = { year: CURRENT_YEAR, monthIdx: CURRENT_MONTH_IDX };

// Deterministic pseudo-random noise generator (seeded, SSR-safe).
export function seededNoise(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1; // range [-1, 1]
}
