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
    label: "AOV",
    value: "£52.00",
    changeLabel: "+1.9% vs last month",
    changeDirection: "up",
    isPositive: true,
    sentence: "Shoppers are adding slightly more to their basket, likely helped by the bundle promotion.",
  },
  {
    label: "Active Subscribers",
    value: "2,340",
    changeLabel: "+2.6% vs last month",
    changeDirection: "up",
    isPositive: true,
    sentence: "The subscriber base keeps growing steadily, up from 1,800 twelve months ago.",
  },
  {
    label: "Subscriber Churn",
    value: "4.2%",
    changeLabel: "-0.3 pts vs last month",
    changeDirection: "down",
    isPositive: true,
    sentence: "Fewer subscribers are cancelling each month, a good sign that the product experience is landing well.",
  },
  {
    label: "MRR from Subscriptions",
    value: "£31,000",
    changeLabel: "+3.4% vs last month",
    changeDirection: "up",
    isPositive: true,
    sentence: "Recurring subscription revenue now covers a healthy chunk of fixed costs every month.",
  },
  {
    label: "LTV:CAC Ratio",
    value: "3.2x",
    changeLabel: "+0.1x vs last month",
    changeDirection: "up",
    isPositive: true,
    sentence: "Customers are worth just over 3x what it costs to acquire them, comfortably above the 3x rule of thumb.",
  },
];

export interface SubscriberPoint {
  month: string;
  subscribers: number;
}

export const SUBSCRIBER_GROWTH: SubscriberPoint[] = [
  { month: "Aug 25", subscribers: 1800 },
  { month: "Sep 25", subscribers: 1850 },
  { month: "Oct 25", subscribers: 1895 },
  { month: "Nov 25", subscribers: 1960 },
  { month: "Dec 25", subscribers: 2050 },
  { month: "Jan 26", subscribers: 2090 },
  { month: "Feb 26", subscribers: 2120 },
  { month: "Mar 26", subscribers: 2155 },
  { month: "Apr 26", subscribers: 2190 },
  { month: "May 26", subscribers: 2230 },
  { month: "Jun 26", subscribers: 2280 },
  { month: "Jul 26", subscribers: 2340 },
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
