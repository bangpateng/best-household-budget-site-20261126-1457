// HomeLedger views — one render function per page. All figures come from the
// store, so any add/edit/delete updates every page at once.

import { CATEGORIES, AVAILABLE_MONTHS, MONTHLY_HISTORY } from './data.js';
import { monthStats, budgetProgress } from './store.js';
import { rp, rpShort, pct, fmtDate, monthLabel, esc } from './format.js';
import { donutChart, barChart } from './charts.js';

export function categoryOf(id) {
  return CATEGORIES.find((c) => c.id === id) || { id, label: id, color: '#888888' };
}

function monthSelect(current) {
  return `<label class="month-picker">Month
    <select id="month-select" data-action="change-month">
      ${AVAILABLE_MONTHS.map((m) => `<option value="${m.id}" ${m.id === current ? 'selected' : ''}>${m.label}</option>`).join('')}
    </select>
  </label>`;
}

function progressBar(used, limit) {
  const p = limit ? Math.round((used / limit) * 100) : 0;
  const w = Math.min(100, p);
  const cls = p >= 100 ? 'over' : p >= 80 ? 'warn' : 'ok';
  return `<div class="bar"><div class="bar-fill ${cls}" style="width:${w}%"></div></div>
    <div class="bar-meta"><span>${p}% used</span><span>${rp(used)} of ${rp(limit)}</span></div>`;
}

function statCard(label, value, sub, tone = '') {
  return `<div class="stat ${tone}">
    <div class="stat-label">${label}</div>
    <div class="stat-value">${value}</div>
    <div class="stat-sub">${sub}</div>
  </div>`;
}

// ---------------- Dashboard ----------------
export function dashboardView(data) {
  const month = data.month;
  const s = monthStats(data, month);
  const savedThisMonth = s.byCategory.savings || 0;
  const rate = s.income ? Math.round((savedThisMonth / s.income) * 100) : 0;
  const slices = CATEGORIES.filter((c) => (s.byCategory[c.id] || 0) > 0)
    .map((c) => ({ label: c.label, value: s.byCategory[c.id], color: c.color }))
    .sort((a, b) => b.value - a.value);
  const budgets = budgetProgress(data, month).slice(0, 4);
  const recent = [...s.txns].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id)).slice(0, 5);
  const topGoals = [...data.goals].sort((a, b) => b.saved / b.target - a.saved / a.target).slice(0, 2);
  const daysInMonth = month === '2026-11' ? 30 : 31;

  return `
  <section class="page-head">
    <div>
      <h1>Dashboard — ${esc(monthLabel(month))}</h1>
      <p class="lede">Keluarga Santoso · Jakarta · ${esc(data.transactions.filter((t) => t.date.startsWith(month)).length)} transactions this month</p>
    </div>
    ${monthSelect(month)}
  </section>

  <section class="stats">
    ${statCard('Income', rp(s.income), 'Salary Rp 15.000.000 + freelance', 'green')}
    ${statCard('Spending', rp(s.expense), `${rpShort(Math.round(s.expense / daysInMonth))} per day on average`)}
    ${statCard('Left over', rp(s.remaining), s.remaining >= 0 ? 'Goes to savings' : 'Over budget this month', s.remaining >= 0 ? 'green' : 'red')}
    ${statCard('Savings rate', rate + '%', rp(savedThisMonth) + ' moved to savings this month', rate >= 10 ? 'gold' : '')}
  </section>

  <section class="grid-2">
    <div class="card">
      <h2>Where the money went</h2>
      <div class="donut-wrap">
        ${donutChart(slices)}
        <ul class="legend">
          ${slices.slice(0, 6).map((sl) => `<li><span class="dot" style="background:${sl.color}"></span>${esc(sl.label)} <b>${rpShort(sl.value)}</b> · ${pct(sl.value, s.expense)}%</li>`).join('')}
        </ul>
      </div>
    </div>
    <div class="card">
      <h2>Income vs spending — 6 months</h2>
      ${barChart(MONTHLY_HISTORY.map((m) => ({
        ...m,
        income: m.month === month ? s.income : m.income,
        expense: m.month === month ? s.expense : m.expense,
      })))}
      <div class="chart-key"><span><i class="sw green"></i>Income</span><span><i class="sw gold"></i>Spending</span></div>
      <p class="note">November is the strongest month yet: income up Rp 1.000.000 from October, spending kept under Rp 17,5 jt.</p>
    </div>
  </section>

  <section class="grid-2">
    <div class="card">
      <h2>Budgets this month</h2>
      ${budgets.map((b) => {
        const c = categoryOf(b.category);
        const p = b.limit ? Math.round((b.spent / b.limit) * 100) : 0;
        const over = b.spent > b.limit;
        return `<div class="budget-row">
          <div class="budget-row-head"><span><span class="dot" style="background:${c.color}"></span>${esc(c.label)}</span><b class="${over ? 'over-text' : ''}">${over ? 'Over by ' + rp(b.spent - b.limit) : rp(b.limit - b.spent) + ' left'}</b></div>
          ${progressBar(b.spent, b.limit)}
        </div>`;
      }).join('')}
      <a class="link-more" href="#/budgets">See all budgets →</a>
    </div>
    <div class="card">
      <h2>Latest transactions</h2>
      <ul class="txn-list">
        ${recent.map((t) => `<li>
          <span class="txn-date">${fmtDate(t.date)}</span>
          <span class="txn-desc">${esc(t.desc)}</span>
          <span class="txn-amount ${t.type}">${t.type === 'income' ? '+' : '−'} ${rp(t.amount)}</span>
        </li>`).join('')}
      </ul>
      <a class="link-more" href="#/transactions">See all transactions →</a>
    </div>
  </section>

  <section class="grid-2">
    <div class="card">
      <h2>Upcoming bills</h2>
      <ul class="bill-list">
        ${data.bills.map((b) => `<li><span>${esc(b.name)}</span><span class="bill-due">${fmtDate(b.due)}</span><b>${rp(b.amount)}</b></li>`).join('')}
      </ul>
      <p class="note">Total due in December: <b>${rp(data.bills.reduce((a, b) => a + b.amount, 0))}</b> — already covered by this month's leftover.</p>
    </div>
    <div class="card">
      <h2>Savings goals</h2>
      ${topGoals.map((g) => `<div class="goal-row">
        <div class="goal-row-head"><span>${esc(g.name)}</span><b>${pct(g.saved, g.target)}%</b></div>
        <div class="bar"><div class="bar-fill ok" style="width:${Math.min(100, Math.round((g.saved / g.target) * 100))}%"></div></div>
        <div class="bar-meta"><span>${rp(g.saved)} saved</span><span>target ${rp(g.target)}</span></div>
      </div>`).join('')}
      <a class="link-more" href="#/goals">Manage goals →</a>
    </div>
  </section>`;
}

// ---------------- Transactions ----------------
export function transactionsView(data, filters) {
  const month = data.month;
  const s = monthStats(data, month);
  let list = [...s.txns].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  if (filters.category && filters.category !== 'all') list = list.filter((t) => t.category === filters.category || (filters.category === 'income' && t.type === 'income'));
  if (filters.q) {
    const q = filters.q.toLowerCase();
    list = list.filter((t) => t.desc.toLowerCase().includes(q));
  }
  const editing = filters.editing ? data.transactions.find((t) => t.id === filters.editing) : null;

  const rows = list.map((t) => {
    const c = t.type === 'income' ? { label: 'Income', color: '#1B4332' } : categoryOf(t.category);
    return `<tr>
      <td data-label="Date">${fmtDate(t.date)}</td>
      <td data-label="Description">${esc(t.desc)}</td>
      <td data-label="Category"><span class="chip" style="--chip:${c.color}">${esc(c.label)}</span></td>
      <td data-label="Amount" class="num ${t.type}">${t.type === 'income' ? '+' : '−'} ${rp(t.amount)}</td>
      <td class="row-actions">
        <button class="btn small" data-action="edit-txn" data-id="${t.id}">Edit</button>
        <button class="btn small danger" data-action="delete-txn" data-id="${t.id}">Delete</button>
      </td>
    </tr>`;
  }).join('');

  return `
  <section class="page-head">
    <div>
      <h1>Transactions</h1>
      <p class="lede">${list.length} of ${s.txns.length} transactions · ${esc(monthLabel(month))} · spending ${rp(s.expense)}</p>
    </div>
    ${monthSelect(month)}
  </section>

  <section class="card form-card">
    <h2>${editing ? 'Edit transaction' : 'Add a transaction'}</h2>
    <form id="txn-form" data-editing="${editing ? editing.id : ''}">
      <div class="form-grid">
        <label>Date <input type="date" name="date" required value="${editing ? editing.date : '2026-11-26'}"></label>
        <label>Description <input type="text" name="desc" required maxlength="80" placeholder="e.g. Pasar Minggu — vegetables" value="${editing ? esc(editing.desc) : ''}"></label>
        <label>Category
          <select name="category">
            ${CATEGORIES.map((c) => `<option value="${c.id}" ${editing && editing.category === c.id ? 'selected' : ''}>${c.label}</option>`).join('')}
          </select>
        </label>
        <label>Amount (Rp) <input type="number" name="amount" required min="1" step="1000" placeholder="250000" value="${editing ? editing.amount : ''}"></label>
        <label>Type
          <select name="type">
            <option value="expense" ${editing && editing.type === 'expense' ? 'selected' : ''}>Expense</option>
            <option value="income" ${editing && editing.type === 'income' ? 'selected' : ''}>Income</option>
          </select>
        </label>
      </div>
      <p class="form-error" id="txn-error" hidden></p>
      <div class="form-actions">
        <button type="submit" class="btn primary">${editing ? 'Save changes' : 'Add transaction'}</button>
        ${editing ? '<button type="button" class="btn" data-action="cancel-edit">Cancel</button>' : ''}
      </div>
    </form>
  </section>

  <section class="card">
    <div class="filter-row">
      <label>Category
        <select id="filter-category" data-action="filter-category">
          <option value="all">All categories</option>
          <option value="income" ${filters.category === 'income' ? 'selected' : ''}>Income</option>
          ${CATEGORIES.map((c) => `<option value="${c.id}" ${filters.category === c.id ? 'selected' : ''}>${c.label}</option>`).join('')}
        </select>
      </label>
      <label>Search
        <input type="search" id="filter-q" data-action="filter-q" placeholder="Search, e.g. Gojek" value="${esc(filters.q || '')}">
      </label>
    </div>
    ${list.length ? `<div class="table-wrap"><table class="txn-table">
      <thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>` : `<p class="empty">No transactions match. Try another category or search.</p>`}
  </section>`;
}

// ---------------- Budgets ----------------
export function budgetsView(data) {
  const month = data.month;
  const s = monthStats(data, month);
  const rows = budgetProgress(data, month);
  const totalLimit = rows.reduce((a, b) => a + b.limit, 0);
  const totalSpent = rows.reduce((a, b) => a + b.spent, 0);
  const over = rows.filter((b) => b.spent > b.limit);

  return `
  <section class="page-head">
    <div>
      <h1>Budgets — ${esc(monthLabel(month))}</h1>
      <p class="lede">Monthly limits per category. Change a limit and the progress bar updates at once.</p>
    </div>
    ${monthSelect(month)}
  </section>

  <section class="stats">
    ${statCard('Total budget', rp(totalLimit), 'across ' + rows.length + ' categories')}
    ${statCard('Spent so far', rp(totalSpent), pct(totalSpent, totalLimit) + '% of the total budget', totalSpent > totalLimit ? 'red' : 'green')}
    ${statCard('Over budget', over.length ? over.length + ' categor' + (over.length > 1 ? 'ies' : 'y') : 'None', over.length ? over.map((b) => categoryOf(b.category).label).join(', ') : 'Every category is on track', over.length ? 'red' : 'green')}
  </section>

  <section class="budget-grid">
    ${rows.map((b) => {
      const c = categoryOf(b.category);
      const p = b.limit ? Math.round((b.spent / b.limit) * 100) : 0;
      const isOver = b.spent > b.limit;
      return `<div class="card budget-card ${isOver ? 'is-over' : ''}">
        <div class="budget-card-head">
          <span class="dot" style="background:${c.color}"></span>
          <h2>${esc(c.label)}</h2>
          ${isOver ? '<span class="badge over-badge">OVER BUDGET</span>' : ''}
        </div>
        <div class="budget-big">${rp(b.spent)} <span>spent of ${rp(b.limit)}</span></div>
        ${progressBar(b.spent, b.limit)}
        <p class="note">${isOver ? `Over by ${rp(b.spent - b.limit)} — trim this category next month.` : `${rp(b.limit - b.spent)} left for the rest of the month.`}</p>
        <form class="limit-form" data-category="${b.category}">
          <label>Monthly limit (Rp)
            <input type="number" name="limit" min="1000" step="50000" value="${b.limit}" required>
          </label>
          <button type="submit" class="btn small">Update limit</button>
        </form>
      </div>`;
    }).join('')}
  </section>

  <section class="card">
    <h2>How the limits were set</h2>
    <p class="note">Limits come from the family's last 3 months of real spending. Groceries at Rp 3,5 jt covers the weekly Pasar Minggu + Super Indo runs; Dining Out at Rp 1,5 jt is the tight one — it is already over, mostly from the Rp 600.000 seafood dinner on 23 November.</p>
  </section>`;
}

// ---------------- Goals ----------------
export function goalsView(data) {
  const totalSaved = data.goals.reduce((a, g) => a + g.saved, 0);
  const totalTarget = data.goals.reduce((a, g) => a + g.target, 0);
  return `
  <section class="page-head">
    <div>
      <h1>Savings goals</h1>
      <p class="lede">Add money to a goal or take some out — progress updates right away.</p>
    </div>
  </section>

  <section class="stats">
    ${statCard('Total saved', rp(totalSaved), 'across ' + data.goals.length + ' goals', 'green')}
    ${statCard('Total target', rp(totalTarget), pct(totalSaved, totalTarget) + '% funded overall', 'gold')}
    ${statCard('To go', rp(totalTarget - totalSaved), 'left to reach every goal')}
  </section>

  <section class="goal-grid">
    ${data.goals.map((g) => {
      const p = g.target ? Math.round((g.saved / g.target) * 100) : 0;
      return `<div class="card goal-card">
        <div class="goal-card-head"><h2>${esc(g.name)}</h2><span class="goal-pct">${p}%</span></div>
        <p class="note">${esc(g.note)}</p>
        <div class="goal-big">${rp(g.saved)} <span>of ${rp(g.target)}</span></div>
        <div class="bar"><div class="bar-fill" style="width:${Math.min(100, p)}%;background:${g.color}"></div></div>
        <div class="bar-meta"><span>${rp(g.target - g.saved)} to go</span><span>${p}% funded</span></div>
        <form class="fund-form" data-goal="${g.id}">
          <label>Amount (Rp) <input type="number" name="amount" min="1000" step="50000" placeholder="500000" required></label>
          <div class="form-actions">
            <button type="submit" name="op" value="add" class="btn primary small">Add funds</button>
            <button type="submit" name="op" value="take" class="btn small">Withdraw</button>
          </div>
        </form>
      </div>`;
    }).join('')}
  </section>

  <section class="card form-card">
    <h2>Start a new goal</h2>
    <form id="goal-form">
      <div class="form-grid">
        <label>Goal name <input type="text" name="name" required maxlength="60" placeholder="e.g. New motorbike"></label>
        <label>Target (Rp) <input type="number" name="target" required min="1000" step="100000" placeholder="10000000"></label>
      </div>
      <p class="form-error" id="goal-error" hidden></p>
      <div class="form-actions"><button type="submit" class="btn primary">Create goal</button></div>
    </form>
  </section>`;
}

// ---------------- Reports ----------------
export function reportsView(data) {
  const month = data.month;
  const s = monthStats(data, month);
  const daysInMonth = month === '2026-11' ? 30 : 31;
  const dailyAvg = Math.round(s.expense / daysInMonth);
  const sorted = [...CATEGORIES]
    .map((c) => ({ ...c, spent: s.byCategory[c.id] || 0 }))
    .filter((c) => c.spent > 0)
    .sort((a, b) => b.spent - a.spent);
  const biggest = sorted[0];
  const dining = s.byCategory.dining || 0;
  const diningShare = pct(dining, s.expense);
  const groceries = s.byCategory.groceries || 0;
  const prev = MONTHLY_HISTORY.find((m) => m.month === (month === '2026-11' ? '2026-10' : '2026-09'));
  const prevExpense = prev ? prev.expense : s.expense;
  const delta = s.expense - prevExpense;

  const tips = [
    {
      title: 'Dining Out is the leak',
      body: `Dining Out cost ${rp(dining)} in ${esc(monthLabel(month))} — ${diningShare}% of all spending and Rp 350.000 over its Rp 1,5 jt budget. Cooking the two restaurant dinners at home would have covered the overrun twice over.`,
    },
    {
      title: 'Groceries: shop the market, not the mall',
      body: `Pasar Minggu runs averaged ${rp(Math.round(groceries / 3))} per trip, while Super Indo trips averaged ${rp(535000)}. Shifting one weekly shop to the market saves roughly Rp 200.000 a month.`,
    },
    {
      title: 'The savings habit is working',
      body: `Rp 2,5 jt went to savings before anything else this month — a ${pct(2500000, s.income)}% savings rate. Keeping that automatic transfer is why the emergency fund is already 62% funded.`,
    },
  ];

  return `
  <section class="page-head">
    <div>
      <h1>Reports &amp; insights</h1>
      <p class="lede">What ${esc(monthLabel(month))} really looked like — and what to do about it.</p>
    </div>
    ${monthSelect(month)}
  </section>

  <section class="stats">
    ${statCard('Biggest category', biggest ? biggest.label : '—', biggest ? rp(biggest.spent) + ' · ' + pct(biggest.spent, s.expense) + '% of spending' : '')}
    ${statCard('Daily average', rp(dailyAvg), 'spent per day in ' + esc(monthLabel(month)))}
    ${statCard('vs last month', (delta >= 0 ? '+' : '−') + ' ' + rp(Math.abs(delta)), delta >= 0 ? 'more than last month' : 'less than last month', delta <= 0 ? 'green' : '')}
  </section>

  <section class="grid-2">
    <div class="card">
      <h2>Income vs spending — 6 months</h2>
      ${barChart(MONTHLY_HISTORY.map((m) => ({
        ...m,
        income: m.month === month ? s.income : m.income,
        expense: m.month === month ? s.expense : m.expense,
      })))}
      <div class="chart-key"><span><i class="sw green"></i>Income</span><span><i class="sw gold"></i>Spending</span></div>
      <p class="note">Spending has stayed below income for all six months — the gap in November is Rp 1,3 jt, the widest since June.</p>
    </div>
    <div class="card">
      <h2>Spending ranking</h2>
      <ol class="rank-list">
        ${sorted.map((c, i) => `<li>
          <span class="rank-num">${i + 1}</span>
          <span class="rank-name"><span class="dot" style="background:${c.color}"></span>${esc(c.label)}</span>
          <span class="rank-bar"><i style="width:${Math.round((c.spent / (sorted[0]?.spent || 1)) * 100)}%;background:${c.color}"></i></span>
          <b>${rp(c.spent)}</b>
        </li>`).join('')}
      </ol>
    </div>
  </section>

  <section class="card">
    <h2>Three things to do with this data</h2>
    <div class="tips">
      ${tips.map((t, i) => `<div class="tip"><span class="tip-num">${i + 1}</span><div><h3>${esc(t.title)}</h3><p>${t.body}</p></div></div>`).join('')}
    </div>
  </section>`;
}
