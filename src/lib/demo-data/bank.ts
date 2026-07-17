export interface BankAccount {
  name: string;
  balance: number;
}

export const BANK_ACCOUNTS: BankAccount[] = [
  { name: "Business Current Account", balance: 41250 },
  { name: "Business Savings Account", balance: 20600 },
  { name: "Petty Cash", balance: 550 },
];

export const TOTAL_CASH = BANK_ACCOUNTS.reduce((sum, a) => sum + a.balance, 0);

export interface TaxLiability {
  label: string;
  amount: number;
  dueDate: string;
  daysRemaining: number;
}

export const TAX_LIABILITIES: TaxLiability[] = [
  { label: "VAT Payable", amount: 9840, dueDate: "7 Aug 2026", daysRemaining: 21 },
  { label: "Corporation Tax Payable", amount: 14200, dueDate: "1 Oct 2026", daysRemaining: 76 },
];

export const TOTAL_OUTSTANDING_TAX = TAX_LIABILITIES.reduce((sum, t) => sum + t.amount, 0);

export const TAX_NARRATIVE =
  "Both bills are already set aside in the savings account, so they won't dent day-to-day cash when they fall due.";
