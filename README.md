# Correxiko Finance Dashboard

A friendly fractional CFO reporting page for **Correxiko**, a premium D2C
collagen and supplement brand. This is a **static design/layout pass** —
every number on screen is hardcoded demo data. There is no backend, no
authentication, and no live data connections.

## Stack

- **Next.js** (App Router) + TypeScript
- **Tailwind CSS v4**
- **shadcn/ui** for cards, tables, badges, toggles
- **Recharts** for charts and sparklines
- **Inter** via `next/font/google` throughout (no serif fonts)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Layout

One continuous scrollable page — no sidebar, no section tabs. Sections stack
vertically:

1. Company header + period toggle pills
2. Top summary cards (Cash Runway, Profit Margin Trend, Expense Trend, Days Cash on Hand)
3. Headline numbers with sparklines
4. Expandable Profit & Loss
5. Bank Balance + Tax position (side by side)
6. Cash Flow chart
7. Revenue by Channel + top SKUs
8. D2C Metrics
9. Working Capital

## Design direction

- Background `#F7F8F7`, white cards, soft 12–16px rounded corners
- Thin light borders; subtle shadow on hover only
- Muted forest green (`#1F4D3A`) for positive figures / “Good” badges
- Muted brick red (`#9C4838`) for declines / “Needs attention”
- Plain-English narrative sentence under headline stats throughout
