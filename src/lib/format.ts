export function formatGBP(value: number, opts?: { decimals?: number }): string {
  const decimals = opts?.decimals ?? 0;
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function formatGBPCompact(value: number): string {
  if (Math.abs(value) >= 1000) {
    return `£${(value / 1000).toFixed(value % 1000 === 0 ? 0 : 1)}k`;
  }
  return formatGBP(value);
}

export function formatNumber(value: number, decimals = 0): string {
  return new Intl.NumberFormat("en-GB", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function formatPercent(value: number, decimals = 1): string {
  return `${value >= 0 ? "" : ""}${value.toFixed(decimals)}%`;
}

export function formatSignedPercent(value: number, decimals = 1): string {
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(decimals)}%`;
}

export type TrendDirection = "up" | "down" | "flat";

export function trendDirection(value: number, threshold = 0.05): TrendDirection {
  if (value > threshold) return "up";
  if (value < -threshold) return "down";
  return "flat";
}
