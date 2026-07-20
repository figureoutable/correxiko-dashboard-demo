export interface ChannelData {
  channel: string;
  revenue: number;
  marginPct: number;
  newPct: number; // new customer share
  repeatPct: number; // repeat / returning customer share
}

export const CHANNEL_REVENUE: ChannelData[] = [
  { channel: "UK D2C", revenue: 28000, marginPct: 71, newPct: 55, repeatPct: 45 },
  { channel: "US D2C", revenue: 8500, marginPct: 65, newPct: 56, repeatPct: 44 },
  { channel: "QVC", revenue: 6200, marginPct: 52, newPct: 82, repeatPct: 18 },
  { channel: "Wholesale", revenue: 3500, marginPct: 48, newPct: 100, repeatPct: 0 },
];

export const TOTAL_CHANNEL_REVENUE = CHANNEL_REVENUE.reduce((s, c) => s + c.revenue, 0);

export interface SkuData {
  sku: string;
  revenue: number;
  units: number;
  marginPct: number;
}

export const TOP_SKUS: SkuData[] = [
  { sku: "Marine Collagen Powder 1kg", revenue: 11400, units: 950, marginPct: 74 },
  { sku: "Marine Collagen Capsules", revenue: 8200, units: 1640, marginPct: 69 },
  { sku: "Collagen Powder 14 Day Pack", revenue: 6100, units: 1220, marginPct: 66 },
  { sku: "Omega 3 Capsules", revenue: 4300, units: 860, marginPct: 61 },
  { sku: "ProBio+ Probiotic", revenue: 3200, units: 640, marginPct: 58 },
];

export const CHANNEL_NARRATIVE =
  "UK D2C is still doing the heavy lifting on both revenue and margin, while QVC and Wholesale bring in useful extra volume at a thinner margin.";
