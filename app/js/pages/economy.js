import { chartCard, dataTable, kpiCard, legend, pageHeader, segmented, sourceLine } from '../components.js';
import { barChart, lineChart } from '../charts.js';
import { dec, num, signed, trend } from '../format.js';
import {
  EXCHANGE_RATE,
  GDP,
  GDP_GROWTH,
  GDP_PER_CAPITA,
  GINI,
  INFLATION,
  POLICY_RATE,
  POVERTY,
  RESERVES,
  SECTORS_2024,
  TRADE,
} from '../../data/economy.js';

const pick = (series, year) => series.points.find((p) => p.year === year) ?? series.points[series.points.length - 1];
const earlier = (series, year) => series.points.find((p) => p.year === year - 1);

export function initialState() {
  return { year: 2024, tradeYear: 2024 };
}

export function view(state) {
  const gdp = pick(GDP, state.year);
  const growth = pick(GDP_GROWTH, state.year);
  const perCapita = pick(GDP_PER_CAPITA, state.year);
  const inflation = pick(INFLATION, state.year);
  const poverty = pick(POVERTY, state.year);
  const gini = pick(GINI, state.year);
  const index = GDP.points.findIndex((p) => p.year === gdp.year);
  const previousGdp = index > 0 ? GDP.points[index - 1] : null;

  const gdpLine = lineChart({
    xValues: GDP.points.map((p) => p.year),
    series: [{ label: 'PDB harga berlaku', color: '#14503c', points: GDP.points, area: true }],
    width: 720,
    height: 285,
    unit: 'Rp triliun',
    yLabel: 'PDB Indonesia atas dasar harga berlaku',
  });

  const growthLine = lineChart({
    xValues: GDP_GROWTH.points.map((p) => p.year),
    series: [{ label: 'Pertumbuhan ekonomi', color: '#a6432a', points: GDP_GROWTH.points }],
    width: 720,
    height: 265,
    unit: '%',
    yLabel: 'Pertumbuhan ekonomi tahunan',
    beginAtZero: true,
  });

  const sectorBars = barChart({
    labels: SECTORS_2024.items.map((item) => item.label.split(' ')[0]),
    values: SECTORS_2024.items.map((item) => item.value),
    colors: SECTORS_2024.items.map((item) => item.color),
    width: 720,
    height: 280,
    unit: '%',
    yLabel: 'Pangsa lapangan usaha terhadap PDB 2024',
  });

  const tradeYearIndex = TRADE.years.indexOf(state.tradeYear);
  const tradeGrouped = lineChart({
    xValues: TRADE.years,
    series: [
      { label: 'Ekspor', color: '#14503c', points: TRADE.exports.map((v, i) => ({ year: TRADE.years[i], value: v })) },
      { label: 'Impor', color: '#b07d1f', points: TRADE.imports.map((v, i) => ({ year: TRADE.years[i], value: v })) },
    ],
    width: 720,
    height: 270,
    unit: 'US$ miliar',
    yLabel: 'Ekspor dan impor Indonesia',
  });

  const yearButtons = segmented({
    name: 'year',
    label: 'Tahun',
    active: state.year,
    options: GDP.points.map((p) => ({ value: p.year, label: String(p.year) })),
  });

  const tradeButtons = segmented({
    name: 'tradeYear',
    label: 'Tahun neraca dagang',
    active: state.tradeYear,
    options: TRADE.years.map((year) => ({ value: year, label: String(year) })),
  });

  const tradeBalance = TRADE.exports[tradeYearIndex] - TRADE.imports[tradeYearIndex];

  return `<div class="page">
  ${pageHeader({
    eyebrow: 'Makroekonomi',
    title: 'Ekonomi Indonesia',
    lede: 'Produk Domestik Bruto, pertumbuhan, inflasi, kemiskinan, dan struktur lapangan usaha. Pilih tahun untuk memperbarui angka dan grafik; pilih tahun neraca dagang untuk melihat ekspor dan impor.',
    chips: [
      `<b>Sumber</b> BPS dan Bank Indonesia`,
      `<b>Periode</b> 2019–2024`,
      `<b>Harga</b> Berlaku, kecuali pertumbuhan (konstan 2010)`,
    ],
  })}

  ${yearButtons}

  <div class="grid grid-kpi">
    ${kpiCard({ label: 'PDB harga berlaku', value: `Rp ${num(gdp.value, 1)}`, unit: 'triliun', year: `${gdp.year}`, delta: previousGdp ? trend(gdp.value, previousGdp.value) : '<span class="delta flat">tahun dasar</span>' })}
    ${kpiCard({ label: 'PDB per kapita', value: `Rp ${dec(perCapita.value, 1)}`, unit: 'juta', year: `${perCapita.year}`, delta: earlier(GDP_PER_CAPITA, gdp.year) ? trend(perCapita.value, earlier(GDP_PER_CAPITA, gdp.year).value) : '<span class="delta flat">tahun dasar</span>' })}
    ${kpiCard({ label: 'Pertumbuhan ekonomi', value: `${dec(growth.value, 2)}`, unit: '%', year: `${growth.year}`, delta: `<span class="${growth.value >= 0 ? 'delta' : 'delta down'}">${growth.value >= 0 ? '\u25B2' : '\u25BC'} ${dec(Math.abs(growth.value), 2)}%</span>` })}
    ${kpiCard({ label: 'Inflasi tahunan', value: `${dec(inflation.value, 2)}`, unit: '%', year: `${inflation.year}`, delta: '<span class="delta flat">IHK Desember</span>' })}
    ${kpiCard({ label: 'Penduduk miskin', value: `${dec(poverty.value, 2)}`, unit: '%', year: `${poverty.year}`, delta: earlier(POVERTY, gdp.year) ? trend(poverty.value, earlier(POVERTY, gdp.year).value) : '<span class="delta flat">tahun dasar</span>' })}
    ${kpiCard({ label: 'Rasio Gini', value: `${dec(gini.value, 3)}`, unit: 'indeks', year: `${gini.year}`, delta: '<span class="delta flat">0 = merata</span>' })}
  </div>

  <section class="section grid grid-2">
    ${chartCard({
      title: 'PDB atas dasar harga berlaku',
      subtitle: 'Rp triliun',
      body: gdpLine,
      source: GDP.source,
      note: `Tahun terpilih ${gdp.year}: Rp ${num(gdp.value, 1)} triliun.`,
      legend: legend([{ label: 'PDB', color: '#14503c', line: true }]),
    })}
    ${chartCard({
      title: 'Pertumbuhan ekonomi tahunan',
      subtitle: 'Persen, PDB harga konstan 2010',
      body: growthLine,
      source: GDP_GROWTH.source,
      note: `Tahun terpilih ${growth.year}: ${signed(growth.value, 2)}%.`,
      legend: legend([{ label: 'Pertumbuhan PDB', color: '#a6432a', line: true }]),
    })}
  </section>

  <section class="section grid grid-2">
    <div class="card">
      <h2>Struktur PDB menurut lapangan usaha</h2>
      <p class="chart-sub" style="margin-bottom:10px">Pangsa terhadap PDB harga berlaku ${SECTORS_2024.year}, persen.</p>
      ${sectorBars}
      ${sourceLine(SECTORS_2024.source)}
    </div>
    <aside class="card">
      <h2 style="font-size:1.15rem">Indikator pendukung</h2>
      <div class="prov-detail" style="grid-template-columns:1fr 1fr">
        <div class="prov-cell"><div class="k">Cadangan devisa</div><div class="v">US$ ${dec(RESERVES.value, 1)} M</div><div class="r">${RESERVES.year}</div></div>
        <div class="prov-cell"><div class="k">BI-Rate</div><div class="v">${dec(POLICY_RATE.value, 2)}%</div><div class="r">${POLICY_RATE.year}</div></div>
        <div class="prov-cell"><div class="k">Kurs JISDOR</div><div class="v">${num(EXCHANGE_RATE.value, 0)}</div><div class="r">Rp/US$ ${EXCHANGE_RATE.year}</div></div>
        <div class="prov-cell"><div class="k">Neraca dagang</div><div class="v">${tradeBalance >= 0 ? '+' : ''}US$ ${dec(tradeBalance, 1)} M</div><div class="r">${state.tradeYear}</div></div>
      </div>
      <div class="callout" style="margin-top:16px">
        <p><strong>Membaca pertumbuhan.</strong> Angka pertumbuhan memakai PDB harga konstan 2010 agar tidak terpengaruh inflasi. PDB nominal (harga berlaku) naik lebih cepat ketika inflasi tinggi, seperti pada 2022.</p>
      </div>
      ${sourceLine('Bank Indonesia — Statistik Sistem Pembayaran dan Moneter; BPS — Neraca Perdagangan')}
    </aside>
  </section>

  <section class="section">
    <div class="section-head">
      <h2>Neraca perdagangan</h2>
      <p class="section-note">Ekspor dan impor total, nilai US$ miliar.</p>
    </div>
    ${tradeButtons}
    <div class="grid grid-kpi" style="margin-bottom:16px">
      ${kpiCard({ label: 'Ekspor', value: `US$ ${dec(TRADE.exports[tradeYearIndex], 1)}`, unit: 'miliar', year: `${state.tradeYear}`, delta: tradeYearIndex > 0 ? trend(TRADE.exports[tradeYearIndex], TRADE.exports[tradeYearIndex - 1]).replace('%', '%') : '<span class="delta flat">tahun dasar</span>' })}
      ${kpiCard({ label: 'Impor', value: `US$ ${dec(TRADE.imports[tradeYearIndex], 1)}`, unit: 'miliar', year: `${state.tradeYear}`, delta: tradeYearIndex > 0 ? trend(TRADE.imports[tradeYearIndex], TRADE.imports[tradeYearIndex - 1]) : '<span class="delta flat">tahun dasar</span>' })}
      ${kpiCard({ label: 'Neraca dagang', value: `${tradeBalance >= 0 ? '+' : '\u2212'}US$ ${dec(Math.abs(tradeBalance), 1)}`, unit: 'miliar', year: `${state.tradeYear}`, delta: `<span class="${tradeBalance >= 0 ? 'delta' : 'delta down'}">${tradeBalance >= 0 ? 'surplus' : 'defisit'}</span>` })}
    </div>
    ${chartCard({
      title: 'Ekspor dan impor, 2019–2024',
      subtitle: 'US$ miliar',
      body: tradeGrouped,
      source: TRADE.source,
      note: `Tahun terpilih ${state.tradeYear}: ekspor US$ ${dec(TRADE.exports[tradeYearIndex], 1)} M, impor US$ ${dec(TRADE.imports[tradeYearIndex], 1)} M.`,
      legend: legend([
        { label: 'Ekspor', color: '#14503c', line: true },
        { label: 'Impor', color: '#b07d1f', line: true },
      ]),
    })}
  </section>

  <section class="section">
    <div class="section-head">
      <h2>Tabel indikator ekonomi</h2>
      <p class="section-note">PDB, pertumbuhan, inflasi, kemiskinan, dan Gini per tahun.</p>
    </div>
    ${dataTable({
      caption: 'Indikator makroekonomi Indonesia, 2019–2024',
      columns: [
        { label: 'Tahun' },
        { label: 'PDB (Rp triliun)' },
        { label: 'PDB/kapita (Rp juta)' },
        { label: 'Pertumbuhan (%)' },
        { label: 'Inflasi (%)' },
        { label: 'Miskin (%)' },
        { label: 'Gini' },
      ],
      rows: GDP.points.map((row) => ({
        cells: [
          String(row.year),
          num(row.value, 1),
          dec(pick(GDP_PER_CAPITA, row.year).value, 1),
          signed(pick(GDP_GROWTH, row.year).value, 2),
          dec(pick(INFLATION, row.year).value, 2),
          dec(pick(POVERTY, row.year).value, 2),
          dec(pick(GINI, row.year).value, 3),
        ],
      })),
      minWidth: 720,
    })}
    ${sourceLine('BPS — Statistik Indonesia 2024, Berita Resmi Statistik, Susenas Maret')}
  </section>
</div>`;
}

export function bind(root, state, refresh) {
  root.querySelectorAll('[data-seg="year"]').forEach((button) => {
    button.addEventListener('click', () => {
      state.year = Number(button.dataset.value);
      refresh();
    });
  });
  root.querySelectorAll('[data-seg="tradeYear"]').forEach((button) => {
    button.addEventListener('click', () => {
      state.tradeYear = Number(button.dataset.value);
      refresh();
    });
  });
}
