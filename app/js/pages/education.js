import { chartCard, dataTable, kpiCard, legend, pageHeader, segmented, sourceLine } from '../components.js';
import { barChart, lineChart } from '../charts.js';
import { dec, num, pct, trendAt } from '../format.js';
import {
  APS,
  ATTAINMENT_2024,
  EXPECTED_YEARS_SCHOOL,
  LITERACY,
  MEAN_YEARS_SCHOOL,
  PISA,
  SCHOOLS,
  TEACHERS,
} from '../../data/education.js';

const point = (series, year) => series.points.find((p) => p.year === year);
const latest = (series) => series.points[series.points.length - 1];

export function initialState() {
  return { year: 2024, apsYear: 2024 };
}

export function view(state) {
  const literacy = point(LITERACY, state.year) ?? latest(LITERACY);
  const expected = point(EXPECTED_YEARS_SCHOOL, state.year) ?? latest(EXPECTED_YEARS_SCHOOL);
  const mean = point(MEAN_YEARS_SCHOOL, state.year) ?? latest(MEAN_YEARS_SCHOOL);
  const apsIndex = APS.years.indexOf(state.apsYear);
  const apsValues = APS.values.map((row) => row[apsIndex]);

  const literacyLine = lineChart({
    xValues: LITERACY.points.map((p) => p.year),
    series: [{ label: 'Melek huruf', color: '#14503c', points: LITERACY.points, area: true }],
    width: 720,
    height: 265,
    unit: '%',
    yLabel: 'Angka melek huruf penduduk 15 tahun ke atas',
  });

  const schoolLine = lineChart({
    xValues: EXPECTED_YEARS_SCHOOL.points.map((p) => p.year),
    series: [
      { label: 'Harapan lama sekolah', color: '#b07d1f', points: EXPECTED_YEARS_SCHOOL.points },
      { label: 'Rata-rata lama sekolah', color: '#2f6f8f', points: MEAN_YEARS_SCHOOL.points, dashed: true },
    ],
    width: 720,
    height: 285,
    unit: 'tahun',
    yLabel: 'Harapan dan rata-rata lama sekolah',
    beginAtZero: true,
  });

  const apsBars = barChart({
    labels: APS.ageGroups,
    values: apsValues,
    colors: APS.colors,
    width: 720,
    height: 275,
    unit: '%',
    yLabel: `Angka partisipasi sekolah menurut kelompok umur, ${state.apsYear}`,
  });

  const attainmentBar = barChart({
    labels: ATTAINMENT_2024.items.map((item) => item.label.split(' ')[0]),
    values: ATTAINMENT_2024.items.map((item) => item.value),
    colors: ATTAINMENT_2024.items.map((item) => item.color),
    width: 720,
    height: 270,
    unit: '%',
    yLabel: 'Penduduk 15 tahun ke atas menurut ijazah tertinggi 2024',
  });

  const yearButtons = segmented({
    name: 'year',
    label: 'Tahun',
    active: literacy.year,
    options: LITERACY.points.map((p) => ({ value: p.year, label: String(p.year) })),
  });

  const apsButtons = segmented({
    name: 'apsYear',
    label: 'Tahun APS',
    active: state.apsYear,
    options: APS.years.map((year) => ({ value: year, label: String(year) })),
  });

  const pisaRows = PISA.items.map((item) => ({
    cells: [item.label, num(item.value, 0), num(item.oecd, 0), `${num(item.value - item.oecd, 0)}`],
  }));

  return `<div class="page">
  ${pageHeader({
    eyebrow: 'Sumber daya manusia',
    title: 'Pendidikan',
    lede: 'Melek huruf, partisipasi sekolah menurut kelompok umur, lama sekolah, dan ijazah tertinggi. Pilih tahun untuk melihat angka pada tahun itu; pilih tahun APS untuk memperbarui grafik partisipasi.',
    chips: [
      `<b>Sumber</b> BPS — Susenas dan Statistik Pendidikan`,
      `<b>Periode</b> 2019–2024`,
      `<b>Tambahan</b> Kemendikbudristek, OECD PISA`,
    ],
  })}

  ${yearButtons}

  <div class="grid grid-kpi">
    ${kpiCard({ label: 'Angka melek huruf', value: `${dec(literacy.value, 2)}`, unit: '% (15+)', year: `${literacy.year}`, delta: trendAt(LITERACY, literacy.year) })}
    ${kpiCard({ label: 'Harapan lama sekolah', value: `${dec(expected.value, 2)}`, unit: 'tahun', year: `${expected.year}`, delta: trendAt(EXPECTED_YEARS_SCHOOL, expected.year) })}
    ${kpiCard({ label: 'Rata-rata lama sekolah', value: `${dec(mean.value, 2)}`, unit: 'tahun (25+)', year: `${mean.year}`, delta: trendAt(MEAN_YEARS_SCHOOL, mean.year) })}
    ${kpiCard({ label: 'APS 7–12 tahun', value: `${dec(APS.values[0][apsIndex], 2)}`, unit: '%', year: `${state.apsYear}`, delta: '<span class="delta flat">wajib belajar</span>' })}
    ${kpiCard({ label: 'APS 16–18 tahun', value: `${dec(APS.values[2][apsIndex], 2)}`, unit: '%', year: `${state.apsYear}`, delta: '<span class="delta flat">SMA/SMK</span>' })}
    ${kpiCard({ label: 'Jumlah guru', value: `${dec(TEACHERS.value, 2)}`, unit: 'juta', year: `${TEACHERS.year}`, delta: '<span class="delta flat">semua jenjang</span>' })}
  </div>

  <section class="section grid grid-2">
    ${chartCard({
      title: 'Angka melek huruf, 2019–2024',
      subtitle: 'Persen penduduk 15 tahun ke atas',
      body: literacyLine,
      source: LITERACY.source,
      note: `Tahun terpilih ${literacy.year}: ${pct(literacy.value, 2)}.`,
      legend: legend([{ label: 'Melek huruf', color: '#14503c', line: true }]),
    })}
    ${chartCard({
      title: 'Lama sekolah',
      subtitle: 'Tahun',
      body: schoolLine,
      source: 'BPS — Susenas (HLS dan RLS)',
      note: 'Selisih HLS dan RLS menunjukkan jarak antara kesempatan dan capaian.',
      legend: legend([
        { label: 'Harapan lama sekolah', color: '#b07d1f', line: true },
        { label: 'Rata-rata lama sekolah', color: '#2f6f8f', line: true },
      ]),
    })}
  </section>

  <section class="section">
    <div class="section-head">
      <h2>Partisipasi sekolah menurut umur</h2>
      <p class="section-note">APS mengukur proporsi anak pada kelompok umur tertentu yang masih bersekolah.</p>
    </div>
    ${apsButtons}
    ${chartCard({
      title: `Angka Partisipasi Sekolah ${state.apsYear}`,
      subtitle: 'Persen',
      body: apsBars,
      source: APS.source,
      note: `APS 19–23 tahun ${pct(APS.values[3][apsIndex], 2)} — perguruan tinggi masih menjangkau kurang dari sepertiga kelompok ini.`,
      legend: legend(APS.ageGroups.map((label, i) => ({ label, color: APS.colors[i] }))),
    })}
  </section>

  <section class="section grid grid-2">
    <div class="card">
      <h2>Ijazah tertinggi 2024</h2>
      <p class="chart-sub" style="margin-bottom:10px">Penduduk 15 tahun ke atas, persen.</p>
      ${attainmentBar}
      ${sourceLine(ATTAINMENT_2024.source)}
    </div>
    <aside class="card">
      <h2 style="font-size:1.15rem">Jumlah sekolah</h2>
      <div class="prov-detail" style="grid-template-columns:1fr 1fr">
        ${SCHOOLS.items
          .map(
            (item) => `<div class="prov-cell"><div class="k">${item.label}</div><div class="v">${num(item.value, 0)}</div><div class="r">${SCHOOLS.year}</div></div>`,
          )
          .join('')}
      </div>
      ${sourceLine(SCHOOLS.source)}
      <div class="callout" style="margin-top:16px">
        <p><strong>PISA 2022.</strong> Skor Indonesia masih di bawah rata-rata OECD pada ketiga domain, meski partisipasi sekolah dasar hampir universal. Jarak terbesar ada pada matematika, ${num(Math.abs(PISA.items[1].value - PISA.items[1].oecd), 0)} poin.</p>
      </div>
    </aside>
  </section>

  <section class="section">
    <div class="section-head">
      <h2>Tabel pendidikan</h2>
      <p class="section-note">Melek huruf, lama sekolah, dan partisipasi per jenjang.</p>
    </div>
    ${dataTable({
      caption: 'Indikator pendidikan Indonesia, 2019–2024',
      columns: [
        { label: 'Tahun' },
        { label: 'Melek huruf (%)' },
        { label: 'HLS (tahun)' },
        { label: 'RLS (tahun)' },
        { label: 'APS 7–12 (%)' },
        { label: 'APS 13–15 (%)' },
        { label: 'APS 16–18 (%)' },
      ],
      rows: LITERACY.points.map((row) => {
        const apsAt = APS.years.indexOf(row.year);
        return {
          cells: [
            String(row.year),
            dec(row.value, 2),
            dec(point(EXPECTED_YEARS_SCHOOL, row.year).value, 2),
            dec(point(MEAN_YEARS_SCHOOL, row.year).value, 2),
            dec(APS.values[0][apsAt], 2),
            dec(APS.values[1][apsAt], 2),
            dec(APS.values[2][apsAt], 2),
          ],
        };
      }),
      minWidth: 700,
    })}
    ${sourceLine('BPS — Susenas Maret 2019–2024')}
  </section>

  <section class="section">
    <div class="section-head">
      <h2>PISA 2022: Indonesia dan rata-rata OECD</h2>
      <p class="section-note">Skor skala PISA, makin tinggi makin baik.</p>
    </div>
    ${dataTable({
      caption: 'Skor PISA 2022',
      columns: [{ label: 'Domain' }, { label: 'Indonesia' }, { label: 'OECD' }, { label: 'Selisih' }],
      rows: pisaRows,
      minWidth: 420,
    })}
    ${sourceLine(PISA.source)}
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
  root.querySelectorAll('[data-seg="apsYear"]').forEach((button) => {
    button.addEventListener('click', () => {
      state.apsYear = Number(button.dataset.value);
      refresh();
    });
  });
}
