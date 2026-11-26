// Formatting helpers — Indonesian Rupiah, dates, percents.

export function rp(amount) {
  const n = Math.round(Number(amount) || 0);
  return 'Rp ' + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

// Compact form for chart labels: Rp 18,75 jt / Rp 1,3 jt
export function rpShort(amount) {
  const n = Math.round(Number(amount) || 0);
  if (Math.abs(n) >= 1000000) {
    const jt = n / 1000000;
    const s = jt % 1 === 0 ? String(jt) : jt.toFixed(2).replace(/0+$/, '').replace(/\.$/, '').replace('.', ',');
    return 'Rp ' + s + ' jt';
  }
  if (Math.abs(n) >= 1000) return 'Rp ' + Math.round(n / 1000) + ' rb';
  return 'Rp ' + n;
}

export function pct(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}

const MONTHS_ID = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

export function fmtDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS_ID[m - 1]} ${y}`;
}

export function monthLabel(monthId) {
  const [y, m] = monthId.split('-').map(Number);
  const names = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `${names[m - 1]} ${y}`;
}

export function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
