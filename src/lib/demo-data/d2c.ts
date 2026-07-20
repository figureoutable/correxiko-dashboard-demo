export interface D2cKpiData {
  label: string;
  value: string;
  changeLabel: string;
  changeDirection: "up" | "down";
  isPositive: boolean;
  sentence: string;
}

export const D2C_KPIS: D2cKpiData[] = [
  {
    label: "Blended CAC",
    value: "£24.50",
    changeLabel: "+4.3% vs last month",
    changeDirection: "up",
    isPositive: false,
    sentence: "It's costing a bit more to win each new customer, mostly down to rising Meta ad costs.",
  },
  {
    label: "Customer LTV",
    value: "£78.40",
    changeLabel: "+5.1% vs last month",
    changeDirection: "up",
    isPositive: true,
    sentence: "Lifetime value is climbing as more first-time buyers come back for a second or third order.",
  },
  {
    label: "LTV:CAC Ratio",
    value: "3.2x",
    changeLabel: "+0.1x vs last month",
    changeDirection: "up",
    isPositive: true,
    sentence: "Customers are worth just over 3x what it costs to acquire them, comfortably above the 3x rule of thumb.",
  },
  {
    label: "AOV",
    value: "£52.00",
    changeLabel: "+1.9% vs last month",
    changeDirection: "up",
    isPositive: true,
    sentence: "Shoppers are adding slightly more to their basket, likely helped by the bundle promotion.",
  },
  {
    label: "Repeat Purchase Rate",
    value: "38%",
    changeLabel: "+2.0 pts vs last month",
    changeDirection: "up",
    isPositive: true,
    sentence: "Nearly two in five customers place another order within 90 days — a healthy signal for ecommerce LTV.",
  },
  {
    label: "New Customers",
    value: "950",
    changeLabel: "+3.8% vs last month",
    changeDirection: "up",
    isPositive: true,
    sentence: "Acquisition volume is solid this month, with Meta and Google still bringing most of the new buyers.",
  },
];

export interface CacLtvPoint {
  month: string;
  cac: number;
  ltv: number;
}

// Trailing 12 months — LTV gently rising as repeat rates improve; CAC
// drifts a little higher but stays well below LTV throughout.
export const CAC_LTV_TREND: CacLtvPoint[] = [
  { month: "Aug 25", cac: 21.2, ltv: 68.0 },
  { month: "Sep 25", cac: 21.8, ltv: 69.2 },
  { month: "Oct 25", cac: 22.4, ltv: 70.5 },
  { month: "Nov 25", cac: 23.1, ltv: 72.8 },
  { month: "Dec 25", cac: 24.0, ltv: 74.5 },
  { month: "Jan 26", cac: 22.8, ltv: 73.2 },
  { month: "Feb 26", cac: 23.2, ltv: 74.0 },
  { month: "Mar 26", cac: 23.5, ltv: 75.1 },
  { month: "Apr 26", cac: 23.8, ltv: 76.0 },
  { month: "May 26", cac: 24.0, ltv: 76.8 },
  { month: "Jun 26", cac: 24.2, ltv: 77.6 },
  { month: "Jul 26", cac: 24.5, ltv: 78.4 },
];

export interface ChannelCacRow {
  channel: string;
  spend: number;
  newCustomers: number;
  cac: number;
  roas: number;
}

export const CHANNEL_CAC: ChannelCacRow[] = [
  { channel: "Meta", spend: 11500, newCustomers: 340, cac: 33.8, roas: 3.6 },
  { channel: "Google", spend: 6200, newCustomers: 260, cac: 23.8, roas: 4.3 },
  { channel: "TikTok", spend: 3100, newCustomers: 155, cac: 20.0, roas: 3.0 },
  { channel: "Affiliate", spend: 1900, newCustomers: 105, cac: 18.1, roas: 5.1 },
  { channel: "Email / Organic", spend: 600, newCustomers: 90, cac: 6.7, roas: 9.8 },
];

export const TOTAL_MARKETING_SPEND = CHANNEL_CAC.reduce((s, c) => s + c.spend, 0);
export const TOTAL_NEW_CUSTOMERS = CHANNEL_CAC.reduce((s, c) => s + c.newCustomers, 0);
