// HomeLedger bootstrap — hash router + event wiring.
// Pages: #/ (dashboard), #/transactions, #/budgets, #/goals, #/reports.
// All state lives in the store (localStorage); every mutation re-renders.

import { load, save, reset, addTransaction, updateTransaction, deleteTransaction, setBudgetLimit, addGoalFunds, addGoal } from './store.js';
import { dashboardView, transactionsView, budgetsView, goalsView, reportsView } from './views.js';

const app = document.getElementById('app');
let data = load();

// Filters + edit state for the transactions page (kept in memory, not saved).
const txnState = { category: 'all', q: '', editing: null };

const ROUTES = [
  { hash: '#/', label: 'Dashboard', render: () => dashboardView(data) },
  { hash: '#/transactions', label: 'Transactions', render: () => transactionsView(data, txnState) },
  { hash: '#/budgets', label: 'Budgets', render: () => budgetsView(data) },
  { hash: '#/goals', label: 'Goals', render: () => goalsView(data) },
  { hash: '#/reports', label: 'Reports', render: () => reportsView(data) },
];

function currentRoute() {
  const hash = location.hash || '#/';
  return ROUTES.find((r) => hash === r.hash || hash.startsWith(r.hash + '/')) || ROUTES[0];
}

function render() {
  const route = currentRoute();
  app.innerHTML = route.render();
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === route.hash);
    if (a.getAttribute('href') === route.hash) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
}

function showError(id, msg) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
}

// ---- global click delegation ----
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;

  if (action === 'delete-txn') {
    const row = data.transactions.find((t) => t.id === btn.dataset.id);
    if (row && confirm(`Delete "${row.desc}" (${row.amount.toLocaleString('id-ID')} IDR)?`)) {
      deleteTransaction(data, btn.dataset.id);
      render();
    }
  }
  if (action === 'edit-txn') {
    txnState.editing = btn.dataset.id;
    location.hash = '#/transactions';
    render();
    document.getElementById('txn-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  if (action === 'cancel-edit') {
    txnState.editing = null;
    render();
  }
  if (action === 'reset-data') {
    if (confirm('Reset all data back to the Santoso family demo data?')) {
      data = reset();
      txnState.category = 'all';
      txnState.q = '';
      txnState.editing = null;
      render();
    }
  }
});

// ---- change + input delegation ----
document.addEventListener('change', (e) => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  if (el.dataset.action === 'change-month') {
    data.month = el.value;
    save(data);
    render();
  }
  if (el.dataset.action === 'filter-category') {
    txnState.category = el.value;
    render();
    document.getElementById('filter-category')?.focus();
  }
});

document.addEventListener('input', (e) => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  if (el.dataset.action === 'filter-q') {
    txnState.q = el.value;
    // Re-render only the list, keeping the search box focused.
    const pos = el.selectionStart;
    render();
    const next = document.getElementById('filter-q');
    if (next) {
      next.focus();
      next.setSelectionRange(pos, pos);
    }
  }
});

// ---- form submits ----
document.addEventListener('submit', (e) => {
  const form = e.target;
  e.preventDefault();

  if (form.id === 'txn-form') {
    const fd = new FormData(form);
    const payload = {
      date: String(fd.get('date') || ''),
      desc: String(fd.get('desc') || ''),
      category: String(fd.get('category') || 'groceries'),
      amount: Number(fd.get('amount')),
      type: String(fd.get('type') || 'expense'),
    };
    const editingId = form.dataset.editing;
    const res = editingId ? updateTransaction(data, editingId, payload) : addTransaction(data, payload);
    if (!res.ok) return showError('txn-error', res.error);
    txnState.editing = null;
    const txnMonth = payload.date.slice(0, 7);
    if (txnMonth === '2026-11' || txnMonth === '2026-10') data.month = txnMonth;
    save(data);
    render();
  }

  if (form.classList.contains('limit-form')) {
    const fd = new FormData(form);
    const res = setBudgetLimit(data, form.dataset.category, Number(fd.get('limit')));
    if (!res.ok) alert(res.error);
    render();
  }

  if (form.classList.contains('fund-form')) {
    const fd = new FormData(form);
    const op = String(fd.get('op') || 'add');
    const amount = Number(fd.get('amount'));
    const signed = op === 'take' ? -Math.abs(amount) : Math.abs(amount);
    const res = addGoalFunds(data, form.dataset.goal, signed);
    if (!res.ok) alert(res.error);
    render();
  }

  if (form.id === 'goal-form') {
    const fd = new FormData(form);
    const res = addGoal(data, String(fd.get('name') || ''), Number(fd.get('target')));
    if (!res.ok) return showError('goal-error', res.error);
    render();
  }
});

window.addEventListener('hashchange', render);
render();
