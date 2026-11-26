// Small SVG chart helpers. No libraries: every chart is a plain SVG string
// built from the data, so the page works offline and prints cleanly.

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

const COLORS = ['#0f766e', '#d97706', '#2563eb', '#7c3aed', '#dc2626', '#059669', '#9333ea', '#ea580c'];

export function colorAt(i) { return COLORS[i % COLORS.length]; }

// Vertical bar chart. labels: string[], values: number[].
export function barChart(labels, values, opts = {}) {
  const w = opts.width || 640, h = opts.height || 260, pad = { t: 14, r: 8, b: 30, l: 52 };
  const max = Math.max(...values.map(Math.abs), 1);
  const min = Math.min(0, ...values);
  const iw = w - pad.l - pad.r, ih = h - pad.t - pad.b;
  const zeroY = pad.t + ih * (max / (max - min));
  const bw = iw / values.length;
  let bars = '';
  values.forEach((v, i) => {
    const bh = Math.abs(v) / (max - min) * ih;
    const x = pad.l + i * bw + bw * 0.14;
    const y = v >= 0 ? zeroY - bh : zeroY;
    const col = v < 0 ? '#dc2626' : (opts.color || '#0f766e');
    bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(bw * 0.72).toFixed(1)}" height="${Math.max(bh, 1.5).toFixed(1)}" rx="2" fill="${col}"><title>${esc(labels[i])}: ${v}</title></rect>`;
    bars += `<text x="${(pad.l + i * bw + bw / 2).toFixed(1)}" y="${(h - 8).toFixed(1)}" text-anchor="middle" font-size="10" fill="#5b6472">${esc(labels[i])}</text>`;
    if (opts.showValues) bars += `<text x="${(pad.l + i * bw + bw / 2).toFixed(1)}" y="${(y - 4).toFixed(1)}" text-anchor="middle" font-size="10" fill="#14213d">${v}</text>`;
  });
  const grid = [0, 0.5, 1].map(f => {
    const y = pad.t + ih * f;
    const val = (max - (max - min) * f).toFixed(0);
    return `<line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" stroke="#e5e0d8" stroke-width="1"/><text x="${pad.l - 6}" y="${y + 3}" text-anchor="end" font-size="10" fill="#5b6472">${val}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Bar chart" class="chart">${grid}${bars}<line x1="${pad.l}" y1="${zeroY}" x2="${w - pad.r}" y2="${zeroY}" stroke="#94a3b8" stroke-width="1"/></svg>`;
}

// Line chart with dots and value labels.
export function lineChart(labels, values, opts = {}) {
  const w = opts.width || 640, h = opts.height || 260, pad = { t: 18, r: 14, b: 30, l: 52 };
  const max = Math.max(...values), min = Math.min(...values);
  const span = (max - min) || 1;
  const iw = w - pad.l - pad.r, ih = h - pad.t - pad.b;
  const px = i => pad.l + (iw * i) / (values.length - 1);
  const py = v => pad.t + ih * (1 - (v - min) / span);
  const pts = values.map((v, i) => `${px(i).toFixed(1)},${py(v).toFixed(1)}`).join(' ');
  const dots = values.map((v, i) =>
    `<circle cx="${px(i).toFixed(1)}" cy="${py(v).toFixed(1)}" r="3.5" fill="#0f766e"><title>${esc(labels[i])}: ${v}</title></circle>` +
    `<text x="${px(i).toFixed(1)}" y="${(py(v) - 8).toFixed(1)}" text-anchor="middle" font-size="10" fill="#14213d">${v}</text>`).join('');
  const xlabels = labels.map((l, i) => `<text x="${px(i).toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="10" fill="#5b6472">${esc(l)}</text>`).join('');
  const grid = [0, 0.5, 1].map(f => {
    const y = pad.t + ih * f;
    return `<line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" stroke="#e5e0d8" stroke-width="1"/><text x="${pad.l - 6}" y="${y + 3}" text-anchor="end" font-size="10" fill="#5b6472">${(min + span * (1 - f)).toFixed(1)}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Line chart" class="chart">${grid}<polyline points="${pts}" fill="none" stroke="#0f766e" stroke-width="2.5" stroke-linejoin="round"/>${dots}${xlabels}</svg>`;
}

// Horizontal bars: [{label, value, suffix}].
export function hbars(rows, opts = {}) {
  const w = opts.width || 640, rowH = opts.rowH || 30;
  const h = rows.length * rowH + 8;
  const max = Math.max(...rows.map(r => r.value), 1);
  const labelW = opts.labelW || 210;
  let out = '';
  rows.forEach((r, i) => {
    const y = 6 + i * rowH;
    const bw = (w - labelW - 64) * (r.value / max);
    out += `<text x="0" y="${y + 15}" font-size="12" fill="#14213d">${esc(r.label)}</text>`;
    out += `<rect x="${labelW}" y="${y + 4}" width="${Math.max(bw, 2).toFixed(1)}" height="16" rx="3" fill="${colorAt(i)}"><title>${esc(r.label)}: ${r.value}${r.suffix || ''}</title></rect>`;
    out += `<text x="${labelW + bw + 6}" y="${y + 16}" font-size="12" fill="#14213d">${r.value}${r.suffix || ''}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Horizontal bar chart" class="chart">${out}</svg>`;
}

// Donut chart with a centre label. rows: [{label, value}].
export function donut(rows, opts = {}) {
  const size = opts.size || 220, r = 80, cx = size / 2, cy = size / 2;
  const total = rows.reduce((a, b) => a + b.value, 0);
  let acc = 0, paths = '';
  rows.forEach((row, i) => {
    const a0 = (acc / total) * Math.PI * 2 - Math.PI / 2;
    acc += row.value;
    const a1 = (acc / total) * Math.PI * 2 - Math.PI / 2;
    const large = (a1 - a0) > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    paths += `<path d="M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${colorAt(i)}"><title>${esc(row.label)}: ${row.value}%</title></path>`;
  });
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Donut chart" class="donut"><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#eee9df" stroke-width="34"/>${paths}<circle cx="${cx}" cy="${cy}" r="52" fill="#fffdf8"/><text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="13" font-weight="700" fill="#14213d">${esc(opts.centre || '')}</text><text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="#5b6472">${esc(opts.centreSub || '')}</text></svg>`;
}

// Population pyramid from AGE_BANDS: {band, share, male}.
export function pyramid(bands) {
  const w = 640, rowH = 24, h = bands.length * rowH + 34;
  const maxShare = Math.max(...bands.map(b => b.share * Math.max(b.male, 1 - b.male)));
  const half = (w - 90) / 2, mid = w / 2;
  let rows = '';
  bands.forEach((b, i) => {
    const y = 26 + i * rowH;
    const mW = (b.share * b.male / maxShare) * half;
    const fW = (b.share * (1 - b.male) / maxShare) * half;
    rows += `<text x="${mid}" y="${y + 13}" text-anchor="middle" font-size="11" fill="#14213d">${b.band}</text>`;
    rows += `<rect x="${(mid - 34 - mW).toFixed(1)}" y="${y + 2}" width="${mW.toFixed(1)}" height="16" rx="2" fill="#0f766e"><title>Male ${b.band}: ${(b.share * b.male).toFixed(1)}% of population</title></rect>`;
    rows += `<rect x="${(mid + 34).toFixed(1)}" y="${y + 2}" width="${fW.toFixed(1)}" height="16" rx="2" fill="#d97706"><title>Female ${b.band}: ${(b.share * (1 - b.male)).toFixed(1)}% of population</title></rect>`;
    rows += `<text x="${(mid - 40 - mW).toFixed(1)}" y="${y + 14}" text-anchor="end" font-size="10" fill="#5b6472">${(b.share * b.male).toFixed(1)}%</text>`;
    rows += `<text x="${(mid + 40 + fW).toFixed(1)}" y="${y + 14}" font-size="10" fill="#5b6472">${(b.share * (1 - b.male)).toFixed(1)}%</text>`;
  });
  const head = `<text x="${mid - 60}" y="14" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">Male</text><text x="${mid + 60}" y="14" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706">Female</text>`;
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Population pyramid" class="chart">${head}${rows}</svg>`;
}
