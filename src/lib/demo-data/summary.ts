export type SummaryStatus = "good" | "attention";

export interface SummaryCardData {
  label: string;
  headline: string;
  status: SummaryStatus;
  sentence: string;
}

export const SUMMARY_CARDS: SummaryCardData[] = [
  {
    label: "Cash Runway",
    headline: "Cash flow positive",
    status: "good",
    sentence:
      "You're bringing in more than you're spending most months, so there's no runway countdown to worry about right now.",
  },
  {
    label: "Profit Margin Trend",
    headline: "Improving",
    status: "good",
    sentence: "Gross margin has crept up from 66.0% to 68.0% over the last quarter as freight costs have eased.",
  },
  {
    label: "Expense Trend",
    headline: "Stable",
    status: "good",
    sentence: "Operating costs are tracking within 2% of the same period last year, no unusual spikes to flag.",
  },
  {
    label: "Days Cash on Hand",
    headline: "212 days",
    status: "good",
    sentence: "At the current burn rate, you could cover expenses for over 7 months without any new income.",
  },
];
