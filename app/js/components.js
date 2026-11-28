import { esc, num } from './format.js';

export function kpiCard({ label, value, unit, year, source, delta = '', href = '' }) {
  const inner = `
  <span class="kpi-label">${esc(label)}</span>
  <span class="kpi-value">${value}${unit ? `<small>${esc(unit)}</small>` : ''}</span>
  <span class="kpi-foot"><span class="yr">${esc(year)}</span>${delta || `<span>${esc(source || '')}</span>`}</span>`;
  return href ? `<a class="kpi" href="${esc(href)}" style="text-decoration:none">${inner}</a>` : `<div class="kpi">${inner}</div>`;
}

export function dataTable({ caption, columns, rows, footer = '', minWidth = 520, rowClass = '' }) {
  const head = columns
    .map((col) => `<th scope="col"${col.align === 'left' ? ' style="text-align:left"' : ''}>${esc(col.label)}</th>`)
    .join('');
  const body = rows
    .map((row, index) => {
      const cells = row.cells
        .map((cell, cellIndex) => {
          const isFirst = cellIndex === 0;
          return `<td class="${isFirst ? '' : 'num'}">${cell}</td>`;
        })
        .join('');
      const cls = typeof rowClass === 'function' ? rowClass(row, index) : rowClass;
      return `<tr${cls ? ` class="${cls}"` : ''}${row.id ? ` data-row="${esc(row.id)}"` : ''}>${cells}</tr>`;
    })
    .join('');
  return `<div class="table-scroll" role="region" aria-label="${esc(caption || 'Tabel data')}" tabindex="0">
  <table class="data"${minWidth ? ` style="min-width:${minWidth}px"` : ''}>
    ${caption ? `<caption>${esc(caption)}</caption>` : ''}
    <thead><tr>${head}</tr></thead>
    <tbody>${body}</tbody>
    ${footer ? `<tfoot>${footer}</tfoot>` : ''}
  </table>
</div>`;
}

export function sourceLine(text) {
  return `<span class="src">Sumber: <b>${esc(text)}</b></span>`;
}

export function chartCard({ title, subtitle, body, note, source, legend = '' }) {
  return `<section class="card chart-card">
  <div class="chart-head">
    <div>
      <h3 class="chart-title">${esc(title)}</h3>
      ${subtitle ? `<p class="chart-sub">${esc(subtitle)}</p>` : ''}
    </div>
  </div>
  ${legend ? `<div class="chart-legend">${legend}</div>` : ''}
  <div class="chart-box">${body}</div>
  ${note || source ? `<p class="chart-note"><span>${esc(note || '')}</span><span>Sumber: <b>${esc(source || '')}</b></span></p>` : ''}
</section>`;
}

export function legend(items) {
  return items
    .map(
      (item) =>
        `<span class="legend-item"><span class="legend-swatch ${item.line ? 'line' : ''}" style="background:${item.color}"></span>${esc(item.label)}</span>`,
    )
    .join('');
}

export function segmented({ name, options, active, label = 'Tahun' }) {
  const buttons = options
    .map(
      (option) =>
        `<button type="button" data-seg="${esc(name)}" data-value="${esc(option.value)}" aria-pressed="${String(option.value) === String(active)}">${esc(option.label)}</button>`,
    )
    .join('');
  return `<div class="controls">
  <span class="controls-label">${esc(label)}</span>
  <div class="segmented" role="group" aria-label="${esc(label)}">${buttons}</div>
</div>`;
}

export function select({ id, label, options, active }) {
  const opts = options
    .map((option) => `<option value="${esc(option.value)}"${String(option.value) === String(active) ? ' selected' : ''}>${esc(option.label)}</option>`)
    .join('');
  return `<div class="select-wrap"><label class="controls-label" for="${esc(id)}">${esc(label)}</label><select id="${esc(id)}">${opts}</select></div>`;
}

export function pageHeader({ eyebrow, title, lede, chips = [] }) {
  return `<div class="page-head">
  ${eyebrow ? `<span class="eyebrow">${esc(eyebrow)}</span>` : ''}
  <h1>${esc(title)}</h1>
  <p class="lede">${lede}</p>
  ${chips.length ? `<div class="meta-row">${chips.map((chip) => `<span class="chip">${chip}</span>`).join('')}</div>` : ''}
</div>`;
}

export function statChip(label, value) {
  return `<b>${esc(label)}</b> ${esc(value)}`;
}

export function callout(html) {
  return `<div class="callout">${html}</div>`;
}

export function formatValue(value, digits = 0) {
  return num(value, digits);
}
