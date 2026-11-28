const idNumber = new Intl.NumberFormat('id-ID');

export function esc(value) {
  return String(value).replace(/[&<>"']/g, (ch) => {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return map[ch];
  });
}

export function num(value, digits = 0) {
  return idNumber.format(Number(value.toFixed(digits)));
}

export function dec(value, digits = 1) {
  return num(value, digits);
}

export function pct(value, digits = 2) {
  return `${num(value, digits)}%`;
}

export function signed(value, digits = 2, suffix = '') {
  const sign = value > 0 ? '+' : value < 0 ? '\u2212' : '';
  return `${sign}${num(Math.abs(value), digits)}${suffix}`;
}

export function deltaClass(value) {
  if (value > 0.0001) return 'delta';
  if (value < -0.0001) return 'delta down';
  return 'delta flat';
}

export function trend(current, previous, digits = 2, suffix = '') {
  if (previous === null || previous === undefined || previous === 0) {
    return `<span class="delta flat">tahun dasar</span>`;
  }
  const change = ((current - previous) / previous) * 100;
  const arrow = change > 0 ? '\u25B2' : change < 0 ? '\u25BC' : '\u25AC';
  return `<span class="${deltaClass(change)}">${arrow} ${num(Math.abs(change), digits)}%${suffix}</span>`;
}

/** Trend for a yearly series at a given year, showing "tahun dasar" when no earlier year exists. */
export function trendAt(series, year, digits = 2) {
  const current = series.points.find((p) => p.year === year);
  const before = series.points.find((p) => p.year === year - 1);
  if (!current) return `<span class="delta flat">tidak tersedia</span>`;
  if (!before) return `<span class="delta flat">tahun dasar</span>`;
  return trend(current.value, before.value, digits);
}

export function byYear(series) {
  const map = new Map();
  for (const point of series) map.set(point.year, point.value);
  return map;
}

export function last(series) {
  return series[series.length - 1];
}

export function previous(series) {
  return series.length > 1 ? series[series.length - 2] : null;
}

export function seriesValue(series, year) {
  const hit = series.find((point) => point.year === year);
  return hit ? hit.value : null;
}
