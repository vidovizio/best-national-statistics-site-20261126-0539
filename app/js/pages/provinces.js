import { chartCard, dataTable, kpiCard, pageHeader, select, sourceLine } from '../components.js';
import { barChart, rankedBars } from '../charts.js';
import { dec, num } from '../format.js';
import {
  METRICS,
  PROVINCES,
  PROVINCE_YEAR,
  REGIONS,
  nationalPopulation,
  weightedAverage,
} from '../../data/provinces.js';

const metricByKey = (key) => METRICS.find((metric) => metric.key === key) ?? METRICS[0];

function filteredRows(state) {
  const rows = state.region === 'Semua' ? [...PROVINCES] : PROVINCES.filter((row) => row.region === state.region);
  return rows.sort((a, b) => {
    const av = a[state.metric];
    const bv = b[state.metric];
    return state.order === 'asc' ? av - bv : bv - av;
  });
}

function barColor(metric, value, rows) {
  if (metric.better === 'none') return '#14503c';
  const values = rows.map((row) => row[metric.key]);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const t = max === min ? 0.5 : (value - min) / (max - min);
  const strength = metric.better === 'high' ? t : 1 - t;
  return strength > 0.66 ? '#14503c' : strength > 0.33 ? '#b07d1f' : '#a6432a';
}

export function initialState() {
  return { metric: 'gdpPerCapita', region: 'Semua', order: 'desc', province: 'DKI Jakarta' };
}

export function view(state) {
  const metric = metricByKey(state.metric);
  const rows = filteredRows(state);
  const national = {
    population: nationalPopulation(),
    gdpPerCapita: weightedAverage(PROVINCES, 'gdpPerCapita'),
    unemployment: weightedAverage(PROVINCES, 'unemployment'),
    poverty: weightedAverage(PROVINCES, 'poverty'),
    hdi: weightedAverage(PROVINCES, 'hdi'),
    lifeExpectancy: weightedAverage(PROVINCES, 'lifeExpectancy'),
  };
  const selected = PROVINCES.find((row) => row.name === state.province) ?? PROVINCES[0];
  const selectedRank = [...PROVINCES].sort((a, b) => b[state.metric] - a[state.metric]).findIndex((row) => row.name === selected.name) + 1;

  const ranked = rankedBars({
    items: rows.map((row) => ({
      label: row.name,
      value: row[state.metric],
      color: barColor(metric, row[state.metric], rows),
    })),
    width: 720,
    rowHeight: rows.length > 20 ? 26 : 31,
    unit: metric.unit,
    maxItems: rows.length,
  });

  const metricBars = barChart({
    labels: METRICS.map((m) => m.short),
    values: METRICS.map((m) => {
      const value = selected[m.key];
      const max = Math.max(...PROVINCES.map((row) => row[m.key]));
      return (value / max) * 100;
    }),
    colors: METRICS.map(() => '#14503c'),
    width: 720,
    height: 240,
    unit: '% dari nilai provinsi tertinggi',
    yLabel: `Profil indikator ${selected.name}`,
  });

  const metricButtons = `<div class="controls">
  <span class="controls-label">Indikator</span>
  <div class="segmented" role="group" aria-label="Pilih indikator provinsi">
    ${METRICS.map(
      (m) =>
        `<button type="button" data-metric="${m.key}" aria-pressed="${state.metric === m.key}">${m.short}</button>`,
    ).join('')}
  </div>
</div>`;

  const regionButtons = `<div class="controls">
  <span class="controls-label">Wilayah</span>
  <div class="segmented" role="group" aria-label="Pilih wilayah">
    ${['Semua', ...REGIONS]
      .map((region) => `<button type="button" data-region="${region}" aria-pressed="${state.region === region}">${region}</button>`)
      .join('')}
  </div>
</div>`;

  const orderButtons = `<div class="controls">
  <span class="controls-label">Urutan</span>
  <div class="segmented" role="group" aria-label="Urutan peringkat">
    <button type="button" data-order="desc" aria-pressed="${state.order === 'desc'}">Tertinggi</button>
    <button type="button" data-order="asc" aria-pressed="${state.order === 'asc'}">Terendah</button>
  </div>
</div>`;

  const provinceOptions = [...PROVINCES]
    .sort((a, b) => a.name.localeCompare(b.name, 'id'))
    .map((row) => ({ value: row.name, label: row.name }));

  const tableRows = rows.map((row) => ({
    id: row.name,
    cells: [
      row.name,
      num(row.population, 0),
      dec(row.gdpPerCapita, 1),
      dec(row.unemployment, 2),
      dec(row.poverty, 2),
      dec(row.hdi, 2),
      dec(row.lifeExpectancy, 2),
    ],
  }));

  return `<div class="page">
  ${pageHeader({
    eyebrow: 'Antardaerah',
    title: 'Perbandingan provinsi',
    lede: `Bandingkan ${PROVINCES.length} provinsi Indonesia pada enam indikator. Pilih indikator, saring menurut wilayah, balik urutan peringkat, dan pilih satu provinsi untuk profilnya. Semua angka tahun ${PROVINCE_YEAR}.`,
    chips: [
      `<b>Sumber</b> BPS — Statistik Indonesia 2024`,
      `<b>Tahun</b> ${PROVINCE_YEAR}`,
      `<b>Cakupan</b> ${PROVINCES.length} provinsi`,
    ],
  })}

  <div class="grid grid-kpi">
    ${kpiCard({ label: 'Jumlah provinsi', value: `${PROVINCES.length}`, unit: 'provinsi', year: `${PROVINCE_YEAR}`, delta: `<span class="delta flat">${REGIONS.length} wilayah</span>` })}
    ${kpiCard({ label: 'Penduduk', value: `${dec(national.population / 1000, 1)}`, unit: 'juta', year: `${PROVINCE_YEAR}`, delta: '<span class="delta flat">jumlah 38 provinsi</span>' })}
    ${kpiCard({ label: 'PDB per kapita rata-rata', value: `Rp ${dec(national.gdpPerCapita, 1)}`, unit: 'juta', year: `${PROVINCE_YEAR}`, delta: '<span class="delta flat">tertimbang penduduk</span>' })}
    ${kpiCard({ label: 'Kemiskinan rata-rata', value: `${dec(national.poverty, 2)}`, unit: '%', year: `${PROVINCE_YEAR}`, delta: '<span class="delta flat">tertimbang penduduk</span>' })}
    ${kpiCard({ label: 'IPM rata-rata', value: `${dec(national.hdi, 2)}`, unit: 'poin', year: `${PROVINCE_YEAR}`, delta: '<span class="delta flat">tertimbang penduduk</span>' })}
    ${kpiCard({ label: 'Harapan hidup rata-rata', value: `${dec(national.lifeExpectancy, 2)}`, unit: 'tahun', year: `${PROVINCE_YEAR}`, delta: '<span class="delta flat">tertimbang penduduk</span>' })}
  </div>

  ${metricButtons}
  ${regionButtons}
  ${orderButtons}

  <section class="section grid grid-2">
    ${chartCard({
      title: `${metric.label} menurut provinsi`,
      subtitle: `${metric.unit} — ${state.region === 'Semua' ? 'seluruh Indonesia' : state.region}, urut ${state.order === 'desc' ? 'tertinggi' : 'terendah'}`,
      body: ranked,
      source: metric.source,
      note: `${rows.length} provinsi ditampilkan. Nasional: ${metric.key === 'population' ? `${num(national.population, 0)} ribu jiwa` : `${dec(national[metric.key], metric.digits)} ${metric.unit}`}.`,
    })}
    <aside class="card">
      <h2 style="font-size:1.15rem">Profil provinsi</h2>
      ${select({ id: 'province', label: 'Provinsi', options: provinceOptions, active: selected.name })}
      <div class="prov-detail" style="grid-template-columns:1fr 1fr;margin-top:12px">
        <div class="prov-cell"><div class="k">Wilayah</div><div class="v" style="font-size:1rem">${selected.region}</div><div class="r">pulau/gugus</div></div>
        <div class="prov-cell"><div class="k">Penduduk</div><div class="v">${num(selected.population, 0)}</div><div class="r">ribu jiwa</div></div>
        <div class="prov-cell"><div class="k">PDB per kapita</div><div class="v">Rp ${dec(selected.gdpPerCapita, 1)} jt</div><div class="r">${PROVINCE_YEAR}</div></div>
        <div class="prov-cell"><div class="k">Pengangguran</div><div class="v">${dec(selected.unemployment, 2)}%</div><div class="r">TPT ${PROVINCE_YEAR}</div></div>
        <div class="prov-cell"><div class="k">Kemiskinan</div><div class="v">${dec(selected.poverty, 2)}%</div><div class="r">Maret ${PROVINCE_YEAR}</div></div>
        <div class="prov-cell"><div class="k">IPM</div><div class="v">${dec(selected.hdi, 2)}</div><div class="r">${PROVINCE_YEAR}</div></div>
        <div class="prov-cell"><div class="k">Harapan hidup</div><div class="v">${dec(selected.lifeExpectancy, 2)} th</div><div class="r">${PROVINCE_YEAR}</div></div>
        <div class="prov-cell"><div class="k">Peringkat ${metric.short}</div><div class="v">#${selectedRank}</div><div class="r">dari ${PROVINCES.length}</div></div>
      </div>
      <p style="margin:14px 0 0"><a href="#/provinsi?prov=${encodeURIComponent(selected.name)}&metric=${metric.key}">Buka halaman provinsi &rarr;</a></p>
      <div class="callout" style="margin-top:14px">
        <p><strong>Kesenjangan.</strong> PDB per kapita ${[...PROVINCES].sort((a, b) => b.gdpPerCapita - a.gdpPerCapita)[0].name} sekitar ${dec([...PROVINCES].sort((a, b) => b.gdpPerCapita - a.gdpPerCapita)[0].gdpPerCapita / [...PROVINCES].sort((a, b) => a.gdpPerCapita - b.gdpPerCapita)[0].gdpPerCapita, 1)} kali provinsi terendah, ${[...PROVINCES].sort((a, b) => a.gdpPerCapita - b.gdpPerCapita)[0].name}.</p>
      </div>
    </aside>
  </section>

  <section class="section grid grid-2">
    <div class="card">
      <h2>Profil ${selected.name}</h2>
      <p class="chart-sub" style="margin-bottom:10px">Tiap indikator sebagai persen dari nilai provinsi tertinggi.</p>
      ${metricBars}
      ${sourceLine(METRICS.map((m) => m.source).join('; '))}
    </div>
    <aside class="card">
      <h2 style="font-size:1.15rem">Cara membaca tabel</h2>
      <ul class="note-list">
        <li>PDB per kapita memakai harga berlaku, sehingga dipengaruhi inflasi dan komoditas daerah.</li>
        <li>TPT adalah pengangguran terbuka; angka rendah belum tentu berarti pekerjaan layak.</li>
        <li>IPM menggabungkan kesehatan, pendidikan, dan pengeluaran per kapita.</li>
        <li>Angka rata-rata nasional di halaman ini ditimbang dengan jumlah penduduk, berbeda dari rata-rata sederhana antarpovinsi.</li>
      </ul>
      <p style="margin:14px 0 0"><a href="#/penduduk">Kembali ke penduduk nasional &rarr;</a></p>
    </aside>
  </section>

  <section class="section">
    <div class="section-head">
      <h2>Tabel ${state.region === 'Semua' ? 'seluruh provinsi' : `wilayah ${state.region}`}</h2>
      <p class="section-note">${rows.length} baris, urut ${state.order === 'desc' ? 'menurun' : 'menaik'} menurut ${metric.label.toLowerCase()}.</p>
    </div>
    ${dataTable({
      caption: `Indikator provinsi Indonesia, ${PROVINCE_YEAR}`,
      columns: [
        { label: 'Provinsi' },
        { label: 'Penduduk (ribu)' },
        { label: 'PDB/kapita (juta Rp)' },
        { label: 'TPT (%)' },
        { label: 'Miskin (%)' },
        { label: 'IPM' },
        { label: 'UHH (tahun)' },
      ],
      rows: tableRows,
      rowClass: (row) => (row.id === selected.name ? 'is-selected' : ''),
      minWidth: 760,
    })}
    ${sourceLine('BPS — Statistik Indonesia 2024, Sakernas Agustus 2024, Susenas Maret 2024')}
  </section>
</div>`;
}

export function bind(root, state, refresh) {
  root.querySelectorAll('[data-metric]').forEach((button) => {
    button.addEventListener('click', () => {
      state.metric = button.dataset.metric;
      refresh();
    });
  });
  root.querySelectorAll('[data-region]').forEach((button) => {
    button.addEventListener('click', () => {
      state.region = button.dataset.region;
      refresh();
    });
  });
  root.querySelectorAll('[data-order]').forEach((button) => {
    button.addEventListener('click', () => {
      state.order = button.dataset.order;
      refresh();
    });
  });
  const picker = root.querySelector('#province');
  if (picker) {
    picker.addEventListener('change', () => {
      state.province = picker.value;
      refresh();
    });
  }
}
