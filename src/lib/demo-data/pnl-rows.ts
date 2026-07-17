import { PnlLineItems } from "./pnl";

export type PnlRowKind = "value" | "subtotal" | "net";

export interface PnlSubAccount {
  label: string;
  share: number; // proportion of the parent line item
}

export interface PnlRow {
  label: string;
  field?: keyof PnlLineItems;
  kind: PnlRowKind;
  subAccounts?: PnlSubAccount[];
}

export const PNL_ROWS: PnlRow[] = [
  {
    label: "Revenue",
    field: "totalRevenue",
    kind: "subtotal",
    subAccounts: [
      { label: "UK D2C", share: 28000 / 46200 },
      { label: "US D2C", share: 8500 / 46200 },
      { label: "QVC", share: 6200 / 46200 },
      { label: "Wholesale", share: 3500 / 46200 },
    ],
  },
  { label: "Cost of Sales", field: "costOfSales", kind: "value" },
  { label: "Gross Profit", field: "grossProfit", kind: "subtotal" },
  {
    label: "Payroll & Contractors",
    field: "payrollContractors",
    kind: "value",
    subAccounts: [
      { label: "Salaries", share: 0.7 },
      { label: "Contractor Fees", share: 0.2 },
      { label: "Employer NI & Pension", share: 0.1 },
    ],
  },
  {
    label: "Marketing",
    field: "marketing",
    kind: "value",
    subAccounts: [
      { label: "Paid Social", share: 0.45 },
      { label: "Paid Search", share: 0.25 },
      { label: "Affiliate & Influencer", share: 0.15 },
      { label: "Content & Creative", share: 0.15 },
    ],
  },
  { label: "Fulfilment & Shipping", field: "fulfilment", kind: "value" },
  { label: "Platform & Merchant Fees", field: "platformFees", kind: "value" },
  { label: "Software & Subscriptions", field: "software", kind: "value" },
  { label: "Office & Admin", field: "officeAdmin", kind: "value" },
  { label: "Professional Fees", field: "professionalFees", kind: "value" },
  { label: "Total Operating Expenses", field: "totalOpex", kind: "subtotal" },
  { label: "Other Income", field: "otherIncome", kind: "value" },
  { label: "Other Expenses", field: "otherExpenses", kind: "value" },
  { label: "Net Profit", field: "netProfit", kind: "net" },
];
