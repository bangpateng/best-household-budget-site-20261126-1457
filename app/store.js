// HomeLedger store — localStorage persistence + seed + all CRUD.
// The seed loads on first visit; every change (add/edit/delete transaction,
// budget limit, goal deposit) is saved and reflected on every page.

import { TRANSACTIONS, BUDGETS, GOALS, BILLS } from './data.js';

const KEY = 'homeledger-v1';

function seed() {
  return {
    transactions: structuredClone(TRANSACTIONS),
    budgets: structuredClone(BUDGETS),
    goals: structuredClone(GOALS),
    bills: structuredClone(BILLS),
    month: '2026-11',
  };
}

export function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
      const s = seed();
      save(s);
      return s;
    }
    const data = JSON.parse(raw);
    if (!Array.isArray(data.transactions) || !Array.isArray(data.budgets) || !Array.isArray(data.goals)) {
      const s = seed();
      save(s);
      return s;
    }
    return data;
  } catch {
    const s = seed();
    try { save(s); } catch { /* storage unavailable: run in-memory */ }
    return s;
  }
}

export function save(data) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

export function reset() {
  const s = seed();
  save(s);
  return s;
}

let counter = 0;
export function newId(prefix) {
  counter += 1;
  return `${prefix}-u${Date.now().toString(36)}${counter}`;
}

// ---- derived figures for one month (YYYY-MM) ----
export function monthStats(data, month) {
  const txns = data.transactions.filter((t) => t.date.startsWith(month));
  let income = 0;
  let expense = 0;
  const byCategory = {};
  for (const t of txns) {
    if (t.type === 'income') income += t.amount;
    else {
      expense += t.amount;
      byCategory[t.category] = (byCategory[t.category] || 0) + t.amount;
    }
  }
  return { income, expense, remaining: income - expense, byCategory, txns };
}

export function budgetProgress(data, month) {
  const { byCategory } = monthStats(data, month);
  return data.budgets.map((b) => ({
    ...b,
    spent: byCategory[b.category] || 0,
    remaining: b.limit - (byCategory[b.category] || 0),
  }));
}

// ---- mutations (each caller saves + re-renders) ----
export function addTransaction(data, txn) {
  const amount = Math.round(Number(txn.amount));
  if (!txn.desc || !txn.desc.trim()) return { ok: false, error: 'Description is required.' };
  if (!Number.isFinite(amount) || amount <= 0) return { ok: false, error: 'Amount must be more than Rp 0.' };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(txn.date)) return { ok: false, error: 'Pick a valid date.' };
  const item = {
    id: newId('t'),
    date: txn.date,
    desc: txn.desc.trim().slice(0, 80),
    category: txn.type === 'income' ? 'income' : txn.category,
    amount,
    type: txn.type,
  };
  data.transactions.push(item);
  save(data);
  return { ok: true, item };
}

export function updateTransaction(data, id, patch) {
  const t = data.transactions.find((x) => x.id === id);
  if (!t) return { ok: false, error: 'Transaction not found.' };
  const amount = Math.round(Number(patch.amount));
  if (!patch.desc || !patch.desc.trim()) return { ok: false, error: 'Description is required.' };
  if (!Number.isFinite(amount) || amount <= 0) return { ok: false, error: 'Amount must be more than Rp 0.' };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(patch.date)) return { ok: false, error: 'Pick a valid date.' };
  t.date = patch.date;
  t.desc = patch.desc.trim().slice(0, 80);
  t.category = patch.type === 'income' ? 'income' : patch.category;
  t.amount = amount;
  t.type = patch.type;
  save(data);
  return { ok: true, item: t };
}

export function deleteTransaction(data, id) {
  const i = data.transactions.findIndex((x) => x.id === id);
  if (i === -1) return false;
  data.transactions.splice(i, 1);
  save(data);
  return true;
}

export function setBudgetLimit(data, category, limit) {
  const n = Math.round(Number(limit));
  if (!Number.isFinite(n) || n <= 0) return { ok: false, error: 'Limit must be more than Rp 0.' };
  const b = data.budgets.find((x) => x.category === category);
  if (!b) return { ok: false, error: 'Budget not found.' };
  b.limit = n;
  save(data);
  return { ok: true };
}

export function addGoalFunds(data, goalId, amount) {
  const n = Math.round(Number(amount));
  if (!Number.isFinite(n) || n === 0) return { ok: false, error: 'Enter an amount other than Rp 0.' };
  const g = data.goals.find((x) => x.id === goalId);
  if (!g) return { ok: false, error: 'Goal not found.' };
  g.saved = Math.max(0, g.saved + n);
  save(data);
  return { ok: true, goal: g };
}

export function addGoal(data, name, target) {
  const t = Math.round(Number(target));
  if (!name || !name.trim()) return { ok: false, error: 'Give the goal a name.' };
  if (!Number.isFinite(t) || t <= 0) return { ok: false, error: 'Target must be more than Rp 0.' };
  const g = { id: newId('g'), name: name.trim().slice(0, 60), note: 'New goal', target: t, saved: 0, color: '#D9A441' };
  data.goals.push(g);
  save(data);
  return { ok: true, goal: g };
}
