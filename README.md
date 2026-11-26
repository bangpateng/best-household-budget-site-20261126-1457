[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/bangpateng/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/bangpateng/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

# HomeLedger — Household Budget Planner

A household budget site for Keluarga Santoso, Jakarta: a real, working planner
in plain HTML, CSS and JavaScript — no framework, no build step, no network
requests. Open it in a desktop browser or on a phone and it just works.

## What it does

- **Dashboard** — this month's income, spending, leftover and savings rate;
  a donut of spending by category; a 6-month income-vs-spending bar chart;
  budget progress; the 5 latest transactions; upcoming bills; savings goals.
- **Transactions** — every transaction with date, description, category and
  amount. Add, edit and delete transactions; filter by category or month;
  search by text. Every number on every page updates at once.
- **Budgets** — a card per category with monthly limit, spent, remaining and a
  progress bar (green under 80%, gold to 100%, red over). Change any limit
  and the bar moves immediately. Dining Out is already over budget — on purpose.
- **Goals** — savings goals (emergency fund, family holiday, house down
  payment, kids' education) with progress; add funds or withdraw; create a
  new goal.
- **Reports** — 6-month trend, spending ranking, daily average, change vs last
  month, and three money-saving tips computed from the family's own data.

All data is stored in your browser (localStorage). Realistic demo data for
November 2026 loads on first visit: Rp 18.750.000 income (salary +
freelance), Rp 17.450.000 spending across 10 categories, Rp 1.300.000 left
over. Switch to October 2026 to see that month's figures. **Reset demo
data** in the footer restores the seed.

## Run it

```bash
node serve.ts
# open http://localhost:8080
```

Or serve `app/` with any static HTTP server. The hand-in program is
`main.ts` (Node 22): it copies `app/` and `screenshots/` to `/output` and
writes `dossier.json`.

## Structure

```
app/
  index.html   shell + nav
  style.css    all styling
  main.js      bootstrap + hash router + events
  store.js     localStorage + seed + CRUD
  data.js      seed data (transactions, budgets, goals, bills)
  format.js    Rupiah / date / percent formatting
  charts.js    hand-built SVG donut + bar chart
  views.js     one render function per page
main.ts        hand-in program (copies app/ + screenshots/, writes dossier.json)
serve.ts       tiny static dev server
```

## License

MIT — see [LICENSE](LICENSE).
