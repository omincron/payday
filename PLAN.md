# Monthly Payments Tracker — Project Plan

## Goal
A minimal, clean web app to track monthly payments — replacing a Google Sheets workflow.
The app should feel fast, simple, and focused. No clutter.

---

## Tech Stack
- **Frontend**: React (single page, no routing needed)
- **Styling**: Tailwind CSS
- **Storage**: localStorage (persists data between sessions, no backend needed)
- **Hosting**: Can be run locally or deployed to Vercel / Netlify

---

## Data Model

Each payment entry has:
```json
{
  "id": "uuid",
  "name": "string",
  "amount": "number",
  "dueDate": "string (YYYY-MM-DD)",
  "paid": "boolean"
}
```

---

## Features

### Core (must have)
- [ ] Add a new payment (name, amount, due date)
- [ ] Edit an existing payment (name, amount, due date)
- [ ] List all payments for the selected month
- [ ] Mark a payment as paid / unpaid (toggle)
- [ ] Delete a payment (with confirmation prompt)
- [ ] Persist all data in localStorage, keyed by month (`payments_2026-06`)
- [ ] Month navigation (previous / next month buttons)

### UI / UX
- [ ] Minimal, clean design — no unnecessary elements
- [ ] Clear visual difference between paid and unpaid entries
- [ ] Overdue indicator — unpaid entries past their due date highlighted in red/orange
- [ ] Show total amount due vs total paid at a glance
- [ ] Sorted by due date by default
- [ ] Empty state message when no payments exist for the selected month
- [ ] Mobile responsive layout

### Data safety
- [ ] Export current month's payments as CSV (one-click download, opens in Excel/Sheets)

### Out of scope (keep it simple)
- No user accounts / login
- No backend or database
- No categories or filters
- No recurring payment logic (re-enter each month manually)
- Currency is fixed to € (euro)

---

## App Structure

```
src/
├── App.jsx               # Root component, holds state
├── components/
│   ├── PaymentList.jsx   # Renders list of payments
│   ├── PaymentItem.jsx   # Single payment row with mark-as-paid toggle
│   ├── AddPaymentForm.jsx # Form to add a new payment
│   └── Summary.jsx       # Total paid / unpaid summary
├── hooks/
│   └── usePayments.js    # All payment logic + localStorage sync
└── index.css             # Tailwind base styles
```

---

## localStorage Schema

Key: `payments_YYYY-MM` (one key per month, e.g. `payments_2026-06`)
Value: JSON array of payment objects for that month

```js
const key = `payments_${year}-${month.toString().padStart(2, '0')}`;
localStorage.setItem(key, JSON.stringify(payments));
```

---

## UI Layout (rough wireframe)

```
┌─────────────────────────────────────┐
│  Monthly Payments                   │
│  ← June 2026 →                      │
├─────────────────────────────────────┤
│  Total: €1,240                      │
│  Paid: €540  |  Left: €700          │
├─────────────────────────────────────┤
│  [+ Add Payment]  [↓ CSV]               │
├─────────────────────────────────────┤
│  ✓  Rent          €700  Jun 1       │
│  ○  Internet      €40   Jun 5       │
│  🔴 Electricity   €90   Jun 10  ← overdue │
│  ...                                │
│                                     │
│  (empty state: "No payments yet     │
│   for June. Add one above.")        │
└─────────────────────────────────────┘
```

---

## How to Use with Claude Code

1. Open this file in your project folder
2. Tell Claude Code: _"Follow the plan in PLAN.md and build the app"_
3. Claude Code will scaffold the components, hook, and storage logic
4. Run with `npm run dev` (Vite recommended)

---

## Notes
- Keep the UI brutally simple — one screen, no modals if possible
- Use an inline form or a small form above the list to add/edit payments
- Paid items can be visually dimmed or struck through
- Overdue items (unpaid + due date in the past) highlighted in red/orange
- Currency is hardcoded to € (euro)
- Delete must show a confirmation before removing a payment
- Export saves `payments_YYYY-MM.csv`; opens directly in Excel or Google Sheets
