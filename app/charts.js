// Hand-built SVG charts — no library, no network.
// Donut: spending share per category. Bars: income vs expense, 6 months.

import { rpShort } from './format.js';

export function donutChart(slices, size = 220) {
  const total = slices.reduce((a, s) => a + s.value, 0);
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const inner = r - 34;
  if (!total) {
    return `<svg viewBox="0 0 ${size} ${size}" class="donut" role="img" aria-label="No spending yet">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#E5E0D3" stroke-width="34"/>
      <text x="${cx}" y="${cy}" text-anchor="middle" class="donut-center">No data</text></svg>`;
  }
  let offset = 0;
  const paths = slices.map((s) => {
    const frac = s.value / total;
    const a0 = offset * Math.PI * 2 - Math.PI / 2;
    const a1 = (offset + frac) * Math.PI * 2 - Math.PI / 2;
    offset += frac;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0);
    const yi0 = cy + inner * Math.sin(a0);
    const xi1 = cx + inner * Math.cos(a1);
    const yi1 = cy + inner * Math.sin(a1);
    // A hairline gap between slices keeps them readable.
    const gap = frac >= 0.999 ? 0 : 0.012;
    const g0 = a0 + gap;
    const g1 = a1 - gap;
    const gx0 = cx + r * Math.cos(g0);
    const gy0 = cy + r * Math.sin(g0);
    const gx1 = cx + r * Math.cos(g1);
    const gy1 = cy + r * Math.sin(g1);
    const gxi0 = cx + inner * Math.cos(g0);
    const gyi0 = cy + inner * Math.sin(g0);
    const gxi1 = cx + inner * Math.cos(g1);
    const gyi1 = cy + inner * Math.sin(g1);
    if (frac >= 0.999) {
      return `<circle cx="${cx}" cy="${cy}" r="${(r + inner) / 2}" fill="none" stroke="${s.color}" stroke-width="${r - inner}"/>`;
    }
    return `<path d="M ${gx0.toFixed(1)} ${gy0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${gx1.toFixed(1)} ${gy1.toFixed(1)} L ${gxi1.toFixed(1)} ${gyi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${gxi0.toFixed(1)} ${gyi0.toFixed(1)} Z" fill="${s.color}"><title>${s.label}: ${rpShort(s.value)}</title></path>`;
  }).join('');
  return `<svg viewBox="0 0 ${size} ${size}" class="donut" role="img" aria-label="Spending by category">
    ${paths}
    <text x="${cx}" y="${cy - 6}" text-anchor="middle" class="donut-center">Total spent</text>
    <text x="${cx}" y="${cy + 18}" text-anchor="middle" class="donut-total">${rpShort(total)}</text>
  </svg>`;
}

export function barChart(months, width = 640, height = 260) {
  const max = Math.max(...months.flatMap((m) => [m.income, m.expense]), 1);
  const padL = 8;
  const padB = 30;
  const padT = 26;
  const chartH = height - padT - padB;
  const slot = (width - padL * 2) / months.length;
  const barW = Math.min(26, slot / 3.4);
  const y = (v) => padT + chartH - (v / max) * chartH;
  const bars = months.map((m, i) => {
    const x = padL + i * slot + slot / 2;
    return `<g>
      <rect x="${(x - barW - 3).toFixed(1)}" y="${y(m.income).toFixed(1)}" width="${barW}" height="${(padT + chartH - y(m.income)).toFixed(1)}" rx="3" fill="#1B4332"><title>${m.label}: income ${rpShort(m.income)}</title></rect>
      <rect x="${(x + 3).toFixed(1)}" y="${y(m.expense).toFixed(1)}" width="${barW}" height="${(padT + chartH - y(m.expense)).toFixed(1)}" rx="3" fill="#D9A441"><title>${m.label}: spending ${rpShort(m.expense)}</title></rect>
      <text x="${x.toFixed(1)}" y="${(height - 10).toFixed(1)}" text-anchor="middle" class="bar-label">${m.label}</text>
      <text x="${(x - barW / 2 - 3).toFixed(1)}" y="${(y(m.income) - 5).toFixed(1)}" text-anchor="middle" class="bar-value">${rpShort(m.income)}</text>
    </g>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" class="barchart" role="img" aria-label="Income versus spending, last 6 months">
    <line x1="${padL}" y1="${(padT + chartH).toFixed(1)}" x2="${width - padL}" y2="${(padT + chartH).toFixed(1)}" stroke="#D8D2C0" stroke-width="1"/>
    ${bars}
  </svg>`;
}
