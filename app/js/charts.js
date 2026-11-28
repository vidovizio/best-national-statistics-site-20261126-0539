const SVG_NS = 'http://www.w3.org/2000/svg';

function niceCeil(value) {
  if (value <= 0) return 1;
  const exponent = Math.floor(Math.log10(value));
  const base = 10 ** exponent;
  const fraction = value / base;
  let nice;
  if (fraction <= 1) nice = 1;
  else if (fraction <= 2) nice = 2;
  else if (fraction <= 2.5) nice = 2.5;
  else if (fraction <= 5) nice = 5;
  else nice = 10;
  return nice * base;
}

function niceFloor(value) {
  if (value >= 0) return 0;
  return -niceCeil(Math.abs(value));
}

function ticks(min, max, count) {
  const span = max - min || 1;
  const step = niceCeil(span / count);
  const start = Math.floor(min / step) * step;
  const end = Math.ceil(max / step) * step;
  const out = [];
  for (let value = start; value <= end + step * 1e-6; value += step) {
    out.push(Number(value.toFixed(10)));
  }
  return out;
}

function text(x, y, content, className, extra = '') {
  return `<text x="${x}" y="${y}" class="${className}" ${extra}>${content}</text>`;
}

function fmtTick(value) {
  if (Math.abs(value) >= 1000) return `${(value / 1000).toLocaleString('id-ID', { maximumFractionDigits: 1 })} rb`;
  const rounded = Math.round(value * 100) / 100;
  return rounded.toLocaleString('id-ID', { maximumFractionDigits: 2 });
}

/**
 * Line chart. series: [{ label, color, points: [{x: number, y: number|null}], dashed }]
 * xValues: ordered numbers for the x axis (years).
 */
export function lineChart({ xValues, series, width = 720, height = 300, yLabel = '', unit = '', beginAtZero = false, endLabel = true }) {
  const pad = { top: 18, right: 16, bottom: 34, left: 52 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const allValues = series.flatMap((s) => s.points.map((p) => p.y)).filter((v) => v !== null && Number.isFinite(v));
  const rawMin = Math.min(...allValues);
  const rawMax = Math.max(...allValues);
  const span = rawMax - rawMin || Math.abs(rawMax) || 1;
  const yMin = beginAtZero ? 0 : rawMin - span * 0.18;
  const yMax = rawMax + span * 0.18;
  const yTicks = ticks(yMin, yMax, 4);

  const xMin = Math.min(...xValues);
  const xMax = Math.max(...xValues);
  const xScale = (value) => pad.left + ((value - xMin) / (xMax - xMin || 1)) * plotW;
  const yScale = (value) => pad.top + plotH - ((value - yTicks[0]) / (yTicks[yTicks.length - 1] - yTicks[0] || 1)) * plotH;

  const parts = [];
  parts.push(`<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeAttr(yLabel)}" preserveAspectRatio="xMidYMid meet">`);

  for (const tick of yTicks) {
    const y = yScale(tick);
    parts.push(`<line x1="${pad.left}" y1="${y.toFixed(1)}" x2="${width - pad.right}" y2="${y.toFixed(1)}" class="grid-line" />`);
    parts.push(text(pad.left - 9, y + 4, fmtTick(tick), 'axis-label', 'text-anchor="end"'));
  }

  for (const xv of xValues) {
    const x = xScale(xv);
    parts.push(text(x, height - pad.bottom + 20, String(xv), 'axis-label', 'text-anchor="middle"'));
  }

  parts.push(`<line x1="${pad.left}" y1="${pad.top + plotH}" x2="${width - pad.right}" y2="${pad.top + plotH}" class="axis-line" />`);

  for (const s of series) {
    const valid = s.points.filter((p) => p.y !== null && Number.isFinite(p.y));
    if (!valid.length) continue;
    const d = valid
      .map((p, i) => `${i === 0 ? 'M' : 'L'}${xScale(p.x).toFixed(1)},${yScale(p.y).toFixed(1)}`)
      .join(' ');
    if (s.area) {
      const firstX = xScale(valid[0].x).toFixed(1);
      const lastX = xScale(valid[valid.length - 1].x).toFixed(1);
      const baseY = yScale(Math.max(yTicks[0], 0));
      parts.push(`<path d="${d} L${lastX},${baseY} L${firstX},${baseY} Z" fill="${s.color}" opacity="0.10" />`);
    }
    parts.push(`<path d="${d}" fill="none" stroke="${s.color}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" ${s.dashed ? 'stroke-dasharray="6 5"' : ''} />`);
    for (const p of valid) {
      parts.push(`<circle cx="${xScale(p.x).toFixed(1)}" cy="${yScale(p.y).toFixed(1)}" r="4.2" fill="#fffdf7" stroke="${s.color}" stroke-width="2.4"><title>${escapeAttr(s.label)} ${p.x}: ${fmtTick(p.y)} ${escapeAttr(unit)}</title></circle>`);
    }
  }

  if (endLabel) {
    for (const s of series) {
      const valid = s.points.filter((p) => p.y !== null && Number.isFinite(p.y));
      if (!valid.length) continue;
      const lastPoint = valid[valid.length - 1];
      const x = xScale(lastPoint.x);
      const y = yScale(lastPoint.y);
      parts.push(text(Math.min(x, width - pad.right - 2), y - 12, fmtTick(lastPoint.y), 'value-label', 'text-anchor="end"'));
    }
  }

  parts.push('</svg>');
  return parts.join('');
}

export function barChart({ labels, values, colors, width = 720, height = 290, unit = '', yLabel = '', valueLabels = true }) {
  const pad = { top: 22, right: 12, bottom: 42, left: 48 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const maxValue = Math.max(...values, 0);
  const yTicks = ticks(0, maxValue * 1.12, 4);
  const yScale = (value) => pad.top + plotH - (value / (yTicks[yTicks.length - 1] || 1)) * plotH;
  const slot = plotW / labels.length;
  const barW = Math.min(46, slot * 0.62);

  const parts = [`<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeAttr(yLabel)}" preserveAspectRatio="xMidYMid meet">`];

  for (const tick of yTicks) {
    const y = yScale(tick);
    parts.push(`<line x1="${pad.left}" y1="${y.toFixed(1)}" x2="${width - pad.right}" y2="${y.toFixed(1)}" class="grid-line" />`);
    parts.push(text(pad.left - 9, y + 4, fmtTick(tick), 'axis-label', 'text-anchor="end"'));
  }

  labels.forEach((label, index) => {
    const value = values[index];
    const x = pad.left + slot * index + (slot - barW) / 2;
    const y = yScale(value);
    const h = Math.max(1, pad.top + plotH - y);
    const fill = colors ? colors[index % colors.length] : 'var(--c1)';
    parts.push(`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${fill}"><title>${escapeAttr(label)}: ${fmtTick(value)} ${escapeAttr(unit)}</title></rect>`);
    if (valueLabels) {
      parts.push(text(x + barW / 2, y - 7, fmtTick(value), 'value-label', 'text-anchor="middle"'));
    }
    const lines = String(label).split(' ');
    const short = lines.length > 2 ? `${lines[0]} ${lines[1]}` : label;
    parts.push(text(pad.left + slot * index + slot / 2, height - pad.bottom + 18, escapeAttr(short), 'axis-label', 'text-anchor="middle"'));
  });

  parts.push(`<line x1="${pad.left}" y1="${pad.top + plotH}" x2="${width - pad.right}" y2="${pad.top + plotH}" class="axis-line" />`);
  parts.push('</svg>');
  return parts.join('');
}

export function groupedBarChart({ labels, series, width = 720, height = 300, unit = '', yLabel = '' }) {
  const pad = { top: 22, right: 12, bottom: 42, left: 56 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const allValues = series.flatMap((s) => s.values);
  const yTicks = ticks(0, Math.max(...allValues) * 1.1, 4);
  const yScale = (value) => pad.top + plotH - (value / (yTicks[yTicks.length - 1] || 1)) * plotH;
  const slot = plotW / labels.length;
  const groupW = slot * 0.68;
  const barW = groupW / series.length;

  const parts = [`<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeAttr(yLabel)}" preserveAspectRatio="xMidYMid meet">`];

  for (const tick of yTicks) {
    const y = yScale(tick);
    parts.push(`<line x1="${pad.left}" y1="${y.toFixed(1)}" x2="${width - pad.right}" y2="${y.toFixed(1)}" class="grid-line" />`);
    parts.push(text(pad.left - 9, y + 4, fmtTick(tick), 'axis-label', 'text-anchor="end"'));
  }

  labels.forEach((label, index) => {
    const groupStart = pad.left + slot * index + (slot - groupW) / 2;
    series.forEach((s, sIndex) => {
      const value = s.values[index];
      const x = groupStart + barW * sIndex;
      const y = yScale(value);
      const h = Math.max(1, pad.top + plotH - y);
      parts.push(`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(barW - 2).toFixed(1)}" height="${h.toFixed(1)}" rx="2" fill="${s.color}"><title>${escapeAttr(s.label)} ${label}: ${fmtTick(value)} ${escapeAttr(unit)}</title></rect>`);
    });
    parts.push(text(pad.left + slot * index + slot / 2, height - pad.bottom + 18, escapeAttr(label), 'axis-label', 'text-anchor="middle"'));
  });

  parts.push(`<line x1="${pad.left}" y1="${pad.top + plotH}" x2="${width - pad.right}" y2="${pad.top + plotH}" class="axis-line" />`);
  parts.push('</svg>');
  return parts.join('');
}

/** Horizontal ranked bars with labels and values on the right. */
export function rankedBars({ items, width = 720, rowHeight = 32, unit = '', maxItems = 10 }) {
  const rows = items.slice(0, maxItems);
  const pad = { top: 6, right: 62, bottom: 6, left: 0 };
  const labelW = 210;
  const height = rows.length * rowHeight + pad.top + pad.bottom;
  const plotW = width - labelW - pad.right;
  const maxValue = Math.max(...rows.map((r) => r.value));

  const parts = [`<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Peringkat" preserveAspectRatio="xMidYMid meet">`];
  rows.forEach((row, index) => {
    const y = pad.top + index * rowHeight;
    const barH = rowHeight - 12;
    const barW = Math.max(2, (row.value / maxValue) * plotW);
    parts.push(text(labelW - 10, y + barH - 2, escapeAttr(row.label), 'rank-label', 'text-anchor="end"'));
    parts.push(`<rect x="${labelW}" y="${y + 1}" width="${plotW}" height="${barH}" rx="3" fill="#ece5d5" />`);
    parts.push(`<rect x="${labelW}" y="${y + 1}" width="${barW.toFixed(1)}" height="${barH}" rx="3" fill="${row.color || '#14503c'}"><title>${escapeAttr(row.label)}: ${fmtTick(row.value)} ${escapeAttr(unit)}</title></rect>`);
    parts.push(text(labelW + plotW + 8, y + barH - 2, `${fmtTick(row.value)}`, 'rank-value'));
  });
  parts.push('</svg>');
  return parts.join('');
}

export function shareBar({ items, width = 720, unit = '%' }) {
  const total = items.reduce((sum, item) => sum + item.value, 0);
  const segs = items
    .map((item) => {
      const share = (item.value / total) * 100;
      return `<span class="sharebar-seg" style="width:${share.toFixed(3)}%;background:${item.color}" title="${escapeAttr(item.label)}: ${share.toFixed(1)}${unit}"></span>`;
    })
    .join('');
  const legend = items
    .map((item) => {
      const share = (item.value / total) * 100;
      return `<li><span class="sw" style="background:${item.color}"></span>${escapeAttr(item.label)}<span class="val">${share.toFixed(1).replace('.', ',')}%</span></li>`;
    })
    .join('');
  return `<div class="sharebar" style="max-width:${width}px">
  <div class="sharebar-track" role="img" aria-label="Komposisi">${segs}</div>
  <ul class="sharebar-legend">${legend}</ul>
</div>`;
}

export function escapeAttr(value) {
  return String(value).replace(/[&<>"']/g, (ch) => {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return map[ch];
  });
}

/** Compact sparkline for the hero: no axes, a soft area, a dot on the last point. */
export function sparkline({ points, width = 420, height = 150, stroke = '#e8c27a', fill = '#e8c27a', label = '' }) {
  const values = points.map((p) => p.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const padX = 6;
  const padY = 14;
  const x = (i) => padX + (i / (points.length - 1 || 1)) * (width - padX * 2);
  const y = (v) => padY + (1 - (v - min) / (max - min || 1)) * (height - padY * 2);

  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  const area = `${line} L${x(points.length - 1).toFixed(1)},${height} L${x(0).toFixed(1)},${height} Z`;
  const lastPoint = points[points.length - 1];

  const dots = points
    .map((p, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="${i === points.length - 1 ? 3.6 : 2.2}" fill="${i === points.length - 1 ? stroke : '#0b3327'}" stroke="${stroke}" stroke-width="1.6" />`)
    .join('');

  return `<svg class="spark" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeAttr(label)}" preserveAspectRatio="none">
    <path d="${area}" fill="${fill}" opacity="0.14" />
    <path d="${line}" fill="none" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
    ${dots}
    <text x="${padX}" y="${padY - 2}" class="spark-label">${escapeAttr(String(points[0].year))}</text>
    <text x="${width - padX}" y="${padY - 2}" class="spark-label" text-anchor="end">${escapeAttr(String(lastPoint.year))}</text>
  </svg>`;
}

export { niceCeil };
