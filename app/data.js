// HomeLedger seed data — Keluarga Santoso, Jakarta (2 adults + 2 kids).
// Every figure is real and consistent across pages: category totals on the
// dashboard are computed from these transactions, so the numbers always add up.

export const FAMILY = {
  name: 'Keluarga Santoso',
  members: 'Budi & Sari + 2 kids',
  city: 'Jakarta',
  currency: 'IDR',
};

export const CATEGORIES = [
  { id: 'groceries', label: 'Groceries', color: '#2E7D32' },
  { id: 'rent', label: 'Rent', color: '#6D4C41' },
  { id: 'utilities', label: 'Utilities', color: '#B8860B' },
  { id: 'transport', label: 'Transport', color: '#1565C0' },
  { id: 'dining', label: 'Dining Out', color: '#E64A19' },
  { id: 'school', label: 'School & Kids', color: '#7B1FA2' },
  { id: 'health', label: 'Health', color: '#00897B' },
  { id: 'entertainment', label: 'Entertainment', color: '#C2185B' },
  { id: 'shopping', label: 'Shopping', color: '#5D4037' },
  { id: 'savings', label: 'Savings', color: '#1B4332' },
];

export const EXPENSE_CATEGORIES = CATEGORIES.map((c) => c.id);

// Six-month history for the income-vs-spending bar chart (Jun–Nov 2026).
export const MONTHLY_HISTORY = [
  { month: '2026-06', label: 'Jun', income: 17500000, expense: 15900000 },
  { month: '2026-07', label: 'Jul', income: 18000000, expense: 16400000 },
  { month: '2026-08', label: 'Aug', income: 17800000, expense: 16100000 },
  { month: '2026-09', label: 'Sep', income: 18250000, expense: 17200000 },
  { month: '2026-10', label: 'Oct', income: 17750000, expense: 16850000 },
  { month: '2026-11', label: 'Nov', income: 18750000, expense: 17450000 },
];

export const AVAILABLE_MONTHS = [
  { id: '2026-11', label: 'November 2026' },
  { id: '2026-10', label: 'October 2026' },
];

// Monthly budget limits (November targets; October uses the same limits).
export const BUDGETS = [
  { category: 'groceries', limit: 3500000 },
  { category: 'dining', limit: 1500000 },
  { category: 'transport', limit: 1500000 },
  { category: 'entertainment', limit: 1000000 },
  { category: 'shopping', limit: 1000000 },
  { category: 'utilities', limit: 1000000 },
];

export const GOALS = [
  { id: 'g-emergency', name: 'Emergency Fund', note: '6 months of expenses', target: 30000000, saved: 18500000, color: '#1B4332' },
  { id: 'g-holiday', name: 'Family Holiday', note: 'Bali trip, school break', target: 12000000, saved: 7200000, color: '#D9A441' },
  { id: 'g-house', name: 'House Down Payment', note: 'A house in Depok', target: 150000000, saved: 42000000, color: '#1565C0' },
  { id: 'g-school', name: 'Kids Education', note: 'University fund', target: 25000000, saved: 9750000, color: '#7B1FA2' },
];

export const BILLS = [
  { id: 'b-spp', name: "Kids' school fee (SPP)", due: '2026-12-05', amount: 1500000 },
  { id: 'b-pln', name: 'Electricity — PLN', due: '2026-12-12', amount: 850000 },
  { id: 'b-net', name: 'Internet — IndiHome', due: '2026-12-15', amount: 450000 },
  { id: 'b-ins', name: 'Health insurance premium', due: '2026-12-20', amount: 1250000 },
];

// Transactions. November sums (checked): income 18,750,000; expenses
// groceries 3,250,000 · rent 4,000,000 · utilities 850,000 · transport
// 1,200,000 · dining 1,850,000 · school 1,500,000 · health 650,000 ·
// entertainment 750,000 · shopping 900,000 · savings 2,500,000 = 17,450,000.
// October sums: income 17,750,000; expenses 16,850,000.
export const TRANSACTIONS = [
  // ---- November 2026: income ----
  { id: 't-n01', date: '2026-11-01', desc: 'Salary — Budi (PT Nusantara)', category: 'income', amount: 15000000, type: 'income' },
  { id: 't-n02', date: '2026-11-14', desc: 'Freelance design — Sari', category: 'income', amount: 3750000, type: 'income' },
  // ---- November 2026: expenses ----
  { id: 't-n03', date: '2026-11-01', desc: 'Monthly house rent', category: 'rent', amount: 4000000, type: 'expense' },
  { id: 't-n04', date: '2026-11-01', desc: 'Transfer to emergency fund', category: 'savings', amount: 1500000, type: 'expense' },
  { id: 't-n05', date: '2026-11-02', desc: 'Pasar Minggu — vegetables & fruit', category: 'groceries', amount: 650000, type: 'expense' },
  { id: 't-n06', date: '2026-11-02', desc: 'Netflix subscription', category: 'entertainment', amount: 186000, type: 'expense' },
  { id: 't-n07', date: '2026-11-03', desc: 'Gojek to the office', category: 'transport', amount: 85000, type: 'expense' },
  { id: 't-n08', date: '2026-11-04', desc: 'Warung Padang — family dinner', category: 'dining', amount: 320000, type: 'expense' },
  { id: 't-n09', date: '2026-11-05', desc: 'SPP — kids elementary school', category: 'school', amount: 1000000, type: 'expense' },
  { id: 't-n10', date: '2026-11-05', desc: 'Token listrik PLN', category: 'utilities', amount: 350000, type: 'expense' },
  { id: 't-n11', date: '2026-11-06', desc: 'Bensin — Pertamina', category: 'transport', amount: 300000, type: 'expense' },
  { id: 't-n12', date: '2026-11-06', desc: 'Spotify Premium', category: 'entertainment', amount: 65000, type: 'expense' },
  { id: 't-n13', date: '2026-11-07', desc: 'Super Indo — weekly groceries', category: 'groceries', amount: 480000, type: 'expense' },
  { id: 't-n14', date: '2026-11-07', desc: 'Apotek — fever medicine', category: 'health', amount: 180000, type: 'expense' },
  { id: 't-n15', date: '2026-11-08', desc: 'Coffee & lunch with client', category: 'dining', amount: 145000, type: 'expense' },
  { id: 't-n16', date: '2026-11-09', desc: 'PDAM water bill', category: 'utilities', amount: 180000, type: 'expense' },
  { id: 't-n17', date: '2026-11-09', desc: 'Books & stationery for kids', category: 'school', amount: 220000, type: 'expense' },
  { id: 't-n18', date: '2026-11-10', desc: 'MRT & bus — work commute', category: 'transport', amount: 120000, type: 'expense' },
  { id: 't-n19', date: '2026-11-10', desc: 'Kids clothes — Matahari', category: 'shopping', amount: 350000, type: 'expense' },
  { id: 't-n20', date: '2026-11-11', desc: 'Restaurant dinner with friends', category: 'dining', amount: 410000, type: 'expense' },
  { id: 't-n21', date: '2026-11-12', desc: 'Pasar Minggu — fish & chicken', category: 'groceries', amount: 720000, type: 'expense' },
  { id: 't-n22', date: '2026-11-14', desc: 'Cinema — family movie night', category: 'entertainment', amount: 299000, type: 'expense' },
  { id: 't-n23', date: '2026-11-15', desc: 'Transfer to holiday fund', category: 'savings', amount: 1000000, type: 'expense' },
  { id: 't-n24', date: '2026-11-15', desc: 'Piano lessons — kids', category: 'school', amount: 280000, type: 'expense' },
  { id: 't-n25', date: '2026-11-16', desc: 'Dentist — kids checkup', category: 'health', amount: 320000, type: 'expense' },
  { id: 't-n26', date: '2026-11-17', desc: 'Bakso & es teh — lunch', category: 'dining', amount: 95000, type: 'expense' },
  { id: 't-n27', date: '2026-11-18', desc: 'Bensin — Pertamina', category: 'transport', amount: 295000, type: 'expense' },
  { id: 't-n28', date: '2026-11-18', desc: 'Shoes — kids school shoes', category: 'shopping', amount: 280000, type: 'expense' },
  { id: 't-n29', date: '2026-11-19', desc: 'Game top-up — kids', category: 'entertainment', amount: 200000, type: 'expense' },
  { id: 't-n30', date: '2026-11-20', desc: 'Pizza night — family', category: 'dining', amount: 280000, type: 'expense' },
  { id: 't-n31', date: '2026-11-21', desc: 'Super Indo — weekly groceries', category: 'groceries', amount: 590000, type: 'expense' },
  { id: 't-n32', date: '2026-11-22', desc: 'Vitamins & supplements', category: 'health', amount: 150000, type: 'expense' },
  { id: 't-n33', date: '2026-11-23', desc: 'Seafood dinner — family', category: 'dining', amount: 600000, type: 'expense' },
  { id: 't-n34', date: '2026-11-24', desc: 'Token listrik PLN', category: 'utilities', amount: 320000, type: 'expense' },
  { id: 't-n35', date: '2026-11-24', desc: 'Toll & parking', category: 'transport', amount: 180000, type: 'expense' },
  { id: 't-n36', date: '2026-11-25', desc: 'Household supplies — Ace', category: 'shopping', amount: 270000, type: 'expense' },
  { id: 't-n37', date: '2026-11-26', desc: 'Gojek — airport pickup', category: 'transport', amount: 220000, type: 'expense' },
  { id: 't-n38', date: '2026-11-27', desc: 'Pasar Minggu — rice & cooking oil', category: 'groceries', amount: 810000, type: 'expense' },
  // ---- October 2026: income ----
  { id: 't-o01', date: '2026-10-01', desc: 'Salary — Budi (PT Nusantara)', category: 'income', amount: 15000000, type: 'income' },
  { id: 't-o02', date: '2026-10-13', desc: 'Freelance design — Sari', category: 'income', amount: 2750000, type: 'income' },
  // ---- October 2026: expenses ----
  { id: 't-o03', date: '2026-10-01', desc: 'Monthly house rent', category: 'rent', amount: 4000000, type: 'expense' },
  { id: 't-o04', date: '2026-10-01', desc: 'Transfer to emergency fund', category: 'savings', amount: 1900000, type: 'expense' },
  { id: 't-o05', date: '2026-10-03', desc: 'Pasar Minggu — vegetables & fruit', category: 'groceries', amount: 1450000, type: 'expense' },
  { id: 't-o06', date: '2026-10-05', desc: 'SPP — kids elementary school', category: 'school', amount: 1000000, type: 'expense' },
  { id: 't-o07', date: '2026-10-06', desc: 'Token listrik PLN', category: 'utilities', amount: 330000, type: 'expense' },
  { id: 't-o08', date: '2026-10-08', desc: 'Bensin — Pertamina', category: 'transport', amount: 290000, type: 'expense' },
  { id: 't-o09', date: '2026-10-11', desc: 'Restaurant dinner — anniversary', category: 'dining', amount: 520000, type: 'expense' },
  { id: 't-o10', date: '2026-10-14', desc: 'Super Indo — weekly groceries', category: 'groceries', amount: 680000, type: 'expense' },
  { id: 't-o11', date: '2026-10-15', desc: 'Transfer to holiday fund', category: 'savings', amount: 1000000, type: 'expense' },
  { id: 't-o12', date: '2026-10-17', desc: 'Piano lessons — kids', category: 'school', amount: 280000, type: 'expense' },
  { id: 't-o13', date: '2026-10-19', desc: 'Cinema — family movie night', category: 'entertainment', amount: 290000, type: 'expense' },
  { id: 't-o14', date: '2026-10-21', desc: 'Gojek to the office', category: 'transport', amount: 95000, type: 'expense' },
  { id: 't-o15', date: '2026-10-22', desc: 'Bakso & es teh — lunch', category: 'dining', amount: 110000, type: 'expense' },
  { id: 't-o16', date: '2026-10-23', desc: 'Apotek — vitamins', category: 'health', amount: 140000, type: 'expense' },
  { id: 't-o17', date: '2026-10-24', desc: 'Super Indo — weekly groceries', category: 'groceries', amount: 820000, type: 'expense' },
  { id: 't-o18', date: '2026-10-25', desc: 'PDAM water bill', category: 'utilities', amount: 170000, type: 'expense' },
  { id: 't-o19', date: '2026-10-26', desc: 'Kids clothes — Matahari', category: 'shopping', amount: 310000, type: 'expense' },
  { id: 't-o20', date: '2026-10-27', desc: 'Warung Padang — family dinner', category: 'dining', amount: 340000, type: 'expense' },
  { id: 't-o21', date: '2026-10-28', desc: 'MRT & bus — work commute', category: 'transport', amount: 130000, type: 'expense' },
  { id: 't-o22', date: '2026-10-29', desc: 'Dentist — kids checkup', category: 'health', amount: 280000, type: 'expense' },
  { id: 't-o23', date: '2026-10-30', desc: 'Bensin — Pertamina', category: 'transport', amount: 265000, type: 'expense' },
  { id: 't-o24', date: '2026-10-31', desc: 'Netflix subscription', category: 'entertainment', amount: 186000, type: 'expense' },
  { id: 't-o25', date: '2026-10-31', desc: 'Seafood dinner — family', category: 'dining', amount: 680000, type: 'expense' },
  { id: 't-o26', date: '2026-10-31', desc: 'Household supplies — Ace', category: 'shopping', amount: 290000, type: 'expense' },
  { id: 't-o27', date: '2026-10-31', desc: 'Game top-up — kids', category: 'entertainment', amount: 214000, type: 'expense' },
  { id: 't-o28', date: '2026-10-31', desc: 'Token listrik PLN', category: 'utilities', amount: 290000, type: 'expense' },
  { id: 't-o29', date: '2026-10-31', desc: 'Toll & parking', category: 'transport', amount: 370000, type: 'expense' },
  { id: 't-o30', date: '2026-10-31', desc: 'Shoes — kids school shoes', category: 'shopping', amount: 250000, type: 'expense' },
  { id: 't-o31', date: '2026-10-31', desc: 'School books & supplies', category: 'school', amount: 170000, type: 'expense' },
];
