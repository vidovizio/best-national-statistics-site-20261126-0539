import { chartCard, dataTable, kpiCard, legend, pageHeader, segmented, sourceLine } from '../components.js';
import { barChart, groupedBarChart, lineChart } from '../charts.js';
import { dec, pct, trend, trendAt } from '../format.js';
import {
  AVERAGE_WAGE,
  EMPLOYED,
  INFORMAL,
  LABOUR_FORCE,
  PARTICIPATION,
  SECTOR_EMPLOYMENT_2024,
  UNEMPLOYMENT,
  YOUTH_UNEMPLOYMENT,
} from '../../data/labour.js';

const point = (series, year) => series.points.find((p) => p.year === year);
const latest = (series) => series.points[series.points.length - 1];

export function initialState() {
  return { year: 2024, compare: 'tpt' };
}

export function view(state) {
  const force = point(LABOUR_FORCE, state.year);
  const employed = point(EMPLOYED, state.year);
  const unemployment = point(UNEMPLOYMENT, state.year);
  const participation = point(PARTICIPATION, state.year);
  const informal = point(INFORMAL, state.year);
  const youth = point(YOUTH_UNEMPLOYMENT, state.year);
  const index = LABOUR_FORCE.points.findIndex((p) => p.year === state.year);
  const previousForce = index > 0 ? LABOUR_FORCE.points[index - 1] : null;

  const unemploymentLine = lineChart({
    xValues: UNEMPLOYMENT.points.map((p) => p.year),
    series: [{ label: 'TPT', color: '#a6432a', points: UNEMPLOYMENT.points }],
    width: 720,
    height: 260,
    unit: '%',
    yLabel: 'Tingkat Pengangguran Terbuka 2019–2024',
    beginAtZero: true,
  });

  const forceGrouped = groupedBarChart({
    labels: LABOUR_FORCE.points.map((p) => String(p.year)),
    series: [
      { label: 'Angkatan kerja', color: '#14503c', values: LABOUR_FORCE.points.map((p) => p.value) },
      { label: 'Bekerja', color: '#b07d1f', values: EMPLOYED.points.map((p) => p.value) },
    ],
    width: 720,
    height: 280,
    unit: 'juta orang',
    yLabel: 'Angkatan kerja dan penduduk bekerja',
  });

  const sectorBars = barChart({
    labels: SECTOR_EMPLOYMENT_2024.items.map((item) => item.label.split(' ')[0]),
    values: SECTOR_EMPLOYMENT_2024.items.map((item) => item.value),
    colors: SECTOR_EMPLOYMENT_2024.items.map((item) => item.color),
    width: 720,
    height: 285,
    unit: '%',
    yLabel: 'Penduduk bekerja menurut lapangan pekerjaan utama 2024',
  });

  const compareSeries = {
    tpt: {
      title: 'Pengangguran terbuka dan usia muda',
      body: lineChart({
        xValues: UNEMPLOYMENT.points.map((p) => p.year),
        series: [
          { label: 'TPT total', color: '#14503c', points: UNEMPLOYMENT.points },
          { label: 'TPT 15–24 tahun', color: '#a6432a', points: YOUTH_UNEMPLOYMENT.points, dashed: true },
        ],
        width: 720,
        height: 270,
        unit: '%',
        yLabel: 'TPT total dan usia muda',
        beginAtZero: true,
      }),
      legend: legend([
        { label: 'TPT total', color: '#14503c', line: true },
        { label: 'TPT 15–24 tahun', color: '#a6432a', line: true },
      ]),
      note: 'Pengangguran usia muda selalu dua sampai tiga kali TPT total.',
    },
    informal: {
      title: 'Pekerja informal',
      body: lineChart({
        xValues: INFORMAL.points.map((p) => p.year),
        series: [{ label: 'Pekerja informal', color: '#6b5b95', points: INFORMAL.points, area: true }],
        width: 720,
        height: 270,
        unit: '%',
        yLabel: 'Pangsa pekerja informal',
        beginAtZero: true,
      }),
      legend: legend([{ label: 'Pekerja informal', color: '#6b5b95', line: true }]),
      note: 'Lebih dari separuh pekerja Indonesia masih di sektor informal.',
    },
    tpak: {
      title: 'Tingkat partisipasi angkatan kerja',
      body: lineChart({
        xValues: PARTICIPATION.points.map((p) => p.year),
        series: [{ label: 'TPAK', color: '#2f6f8f', points: PARTICIPATION.points, area: true }],
        width: 720,
        height: 270,
        unit: '%',
        yLabel: 'Tingkat partisipasi angkatan kerja',
      }),
      legend: legend([{ label: 'TPAK', color: '#2f6f8f', line: true }]),
      note: 'TPAK naik perlahan, dari 67,53% (2019) ke 70,06% (2024).',
    },
  };
  const compare = compareSeries[state.compare] ?? compareSeries.tpt;

  const yearButtons = segmented({
    name: 'year',
    label: 'Tahun',
    active: state.year,
    options: LABOUR_FORCE.points.map((p) => ({ value: p.year, label: String(p.year) })),
  });

  return `<div class="page">
  ${pageHeader({
    eyebrow: 'Pasar kerja',
    title: 'Ketenagakerjaan',
    lede: 'Angkatan kerja, penduduk bekerja, pengangguran terbuka, pekerja informal, dan lapangan pekerjaan utama. Angka berasal dari Sakernas Agustus; pilih tahun untuk memperbarui seluruh angka.',
    chips: [
      `<b>Sumber</b> BPS — Sakernas Agustus`,
      `<b>Periode</b> 2019–2024`,
      `<b>Konsep</b> Pengangguran terbuka (TPT)`,
    ],
  })}

  ${yearButtons}

  <div class="grid grid-kpi">
    ${kpiCard({ label: 'Angkatan kerja', value: `${dec(force.value, 2)}`, unit: 'juta orang', year: `${force.year}`, delta: previousForce ? trend(force.value, previousForce.value) : '<span class="delta flat">tahun dasar</span>' })}
    ${kpiCard({ label: 'Penduduk bekerja', value: `${dec(employed.value, 2)}`, unit: 'juta orang', year: `${employed.year}`, delta: trendAt(EMPLOYED, force.year) })}
    ${kpiCard({ label: 'Pengangguran terbuka', value: `${dec(unemployment.value, 2)}`, unit: '%', year: `${unemployment.year}`, delta: trendAt(UNEMPLOYMENT, force.year) })}
    ${kpiCard({ label: 'Partisipasi angkatan kerja', value: `${dec(participation.value, 2)}`, unit: '%', year: `${participation.year}`, delta: '<span class="delta flat">TPAK</span>' })}
    ${kpiCard({ label: 'Pekerja informal', value: `${dec(informal.value, 2)}`, unit: '%', year: `${informal.year}`, delta: '<span class="delta flat">dari yang bekerja</span>' })}
    ${kpiCard({ label: 'Pengangguran usia muda', value: `${dec(youth.value, 2)}`, unit: '% (15–24)', year: `${youth.year}`, delta: trendAt(YOUTH_UNEMPLOYMENT, force.year) })}
  </div>

  <section class="section grid grid-2">
    ${chartCard({
      title: 'Angkatan kerja dan penduduk bekerja',
      subtitle: 'Juta orang',
      body: forceGrouped,
      source: 'BPS — Sakernas Agustus 2019–2024',
      note: `Tahun terpilih ${force.year}: angkatan kerja ${dec(force.value, 2)} juta, bekerja ${dec(employed.value, 2)} juta.`,
      legend: legend([
        { label: 'Angkatan kerja', color: '#14503c' },
        { label: 'Bekerja', color: '#b07d1f' },
      ]),
    })}
    ${chartCard({
      title: 'Tingkat Pengangguran Terbuka',
      subtitle: 'Persen angkatan kerja',
      body: unemploymentLine,
      source: UNEMPLOYMENT.source,
      note: `Tahun terpilih ${unemployment.year}: ${pct(unemployment.value, 2)}.`,
      legend: legend([{ label: 'TPT', color: '#a6432a', line: true }]),
    })}
  </section>

  <section class="section grid grid-2">
    <div class="card">
      <h2>Penduduk bekerja menurut lapangan usaha</h2>
      <p class="chart-sub" style="margin-bottom:10px">Pangsa terhadap total penduduk bekerja, ${SECTOR_EMPLOYMENT_2024.year}.</p>
      ${sectorBars}
      ${sourceLine(SECTOR_EMPLOYMENT_2024.source)}
    </div>
    <aside class="card">
      <h2 style="font-size:1.15rem">Upah dan catatan</h2>
      <div class="prov-detail" style="grid-template-columns:1fr 1fr">
        <div class="prov-cell"><div class="k">Rata-rata upah</div><div class="v">Rp ${dec(AVERAGE_WAGE.value, 2)} jt</div><div class="r">per bulan, ${AVERAGE_WAGE.year}</div></div>
        <div class="prov-cell"><div class="k">Angkatan kerja</div><div class="v">${dec(latest(LABOUR_FORCE).value, 1)} jt</div><div class="r">${latest(LABOUR_FORCE).year}</div></div>
      </div>
      <div class="callout" style="margin-top:16px">
        <p><strong>Definisi TPT.</strong> Pengangguran terbuka mencakup mereka yang tidak bekerja, sedang mencari kerja, menyiapkan usaha, atau tidak mungkin mendapat pekerjaan. Angka TPT tidak menghitung setengah penganggur dan pekerja di bawah jam kerja normal.</p>
      </div>
      ${sourceLine(AVERAGE_WAGE.source)}
    </aside>
  </section>

  <section class="section">
    <div class="section-head">
      <h2>Perbandingan indikator</h2>
      <p class="section-note">Ganti pilihan untuk melihat indikator lain pada periode yang sama.</p>
    </div>
    <div class="controls">
      <span class="controls-label">Indikator</span>
      <div class="segmented" role="group" aria-label="Pilih indikator ketenagakerjaan">
        <button type="button" data-compare="tpt" aria-pressed="${state.compare === 'tpt'}">Pengangguran</button>
        <button type="button" data-compare="informal" aria-pressed="${state.compare === 'informal'}">Informal</button>
        <button type="button" data-compare="tpak" aria-pressed="${state.compare === 'tpak'}">Partisipasi</button>
      </div>
    </div>
    ${chartCard({
      title: compare.title,
      subtitle: 'Persen',
      body: compare.body,
      source: 'BPS — Sakernas Agustus 2019–2024',
      note: compare.note,
      legend: compare.legend,
    })}
  </section>

  <section class="section">
    <div class="section-head">
      <h2>Tabel ketenagakerjaan</h2>
      <p class="section-note">Angkatan kerja, pekerja, TPT, TPAK, informal, dan TPT muda.</p>
    </div>
    ${dataTable({
      caption: 'Indikator ketenagakerjaan Indonesia, 2019–2024',
      columns: [
        { label: 'Tahun' },
        { label: 'Angkatan kerja (juta)' },
        { label: 'Bekerja (juta)' },
        { label: 'TPT (%)' },
        { label: 'TPAK (%)' },
        { label: 'Informal (%)' },
        { label: 'TPT muda (%)' },
      ],
      rows: LABOUR_FORCE.points.map((row) => ({
        cells: [
          String(row.year),
          dec(row.value, 2),
          dec(point(EMPLOYED, row.year).value, 2),
          dec(point(UNEMPLOYMENT, row.year).value, 2),
          dec(point(PARTICIPATION, row.year).value, 2),
          dec(point(INFORMAL, row.year).value, 2),
          dec(point(YOUTH_UNEMPLOYMENT, row.year).value, 2),
        ],
      })),
      minWidth: 720,
    })}
    ${sourceLine('BPS — Sakernas Agustus 2019–2024')}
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
  root.querySelectorAll('[data-compare]').forEach((button) => {
    button.addEventListener('click', () => {
      state.compare = button.dataset.compare;
      refresh();
    });
  });
}
