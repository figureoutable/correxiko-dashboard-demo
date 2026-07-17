export interface WorkingCapitalRow {
  label: string;
  value: string;
  indent?: boolean;
  note?: string;
}

export const WORKING_CAPITAL_ROWS: WorkingCapitalRow[] = [
  { label: "Stock Cover", value: "78 days", note: "Across all finished goods SKUs" },
  { label: "Aged Stock Value", value: "£4,200", note: "Stock held over 90 days" },
  { label: "Debtor Days — D2C", value: "0 days", indent: true, note: "Paid at point of sale" },
  { label: "Debtor Days — QVC", value: "45 days", indent: true, note: "45-day account terms" },
  { label: "Debtor Days — Wholesale", value: "30 days", indent: true, note: "30-day account terms" },
  { label: "Creditor Days", value: "35 days", note: "Average supplier payment terms" },
];

export const WORKING_CAPITAL_NARRATIVE =
  "Stock is turning over roughly every 11 weeks and customers on account terms pay within a month and a half, so cash isn't getting tied up for long.";

export interface StockRow {
  sku: string;
  stockUnits: number;
  weeksCover: number;
  reorder: boolean;
}

export const STOCK_LEVELS: StockRow[] = [
  { sku: "Marine Collagen Powder 1kg", stockUnits: 1450, weeksCover: 6.6, reorder: false },
  { sku: "Marine Collagen Capsules", stockUnits: 1100, weeksCover: 2.9, reorder: true },
  { sku: "Collagen Powder 14 Day Pack", stockUnits: 2400, weeksCover: 8.5, reorder: false },
  { sku: "Omega 3 Capsules", stockUnits: 700, weeksCover: 3.5, reorder: true },
  { sku: "ProBio+ Probiotic", stockUnits: 1600, weeksCover: 10.8, reorder: false },
];
