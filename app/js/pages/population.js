import { chartCard, dataTable, kpiCard, legend, pageHeader, segmented, sourceLine } from '../components.js';
import { barChart, lineChart, shareBar } from '../charts.js';
import { dec, num, pct, trend } from '../format.js';
import {
  AGE_STRUCTURE_2024,
  DEPENDENCY_RATIO,
  GROWTH,
  LAND_AREA_KM2,
  POPULATION,
  POPULATION_SOURCE,
  POPULATION_YEARS,
  SEX_RATIO_2024,
  URBAN_SHARE_2020,
} from '../../data/population.js';

const at = (year) => POPULATION.find((p) => p.year === year) ?? POPULATION[POPULATION.length - 1];

export function initialState() {
  return { year: 2024 };
}

export function view(state) {
  const point = at(state.year);
  const index = POPULATION.findIndex((p) => p.year === point.year);
  const previousPoint = index > 0 ? POPULATION[index - 1] : null;
  const growthPoint = GROWTH.find((p) => p.year === point.year);

  const populationLine = lineChart({
    xValues: POPULATION_YEARS,
    series: [{ label: 'Jumlah penduduk', color: '#14503c', points: POPULATION, area: true }],
    width: 720,
    height: 290,
    unit: 'juta jiwa',
    yLabel: 'Jumlah penduduk Indonesia 2019–2024',
  });

  const growthBars = barChart({
    labels: GROWTH.map((p) => String(p.year)),
    values: GROWTH.map((p) => (p.value === null ? 0 : p.value)),
    colors: GROWTH.map((p) => (p.value === null ? '#b8ad96' : '#b07d1f')),
    width: 720,
    height: 250,
    unit: '%',
    yLabel: 'Laju pertumbuhan penduduk tahunan',
  });

  const pyramidRows = AGE_STRUCTURE_2024.map((band) => ({
    cells: [band.group, pct(band.share, 1), `${dec((point.value * band.share) / 100, 1)} juta`],
  }));

  const yearButtons = segmented({
    name: 'year',
    label: 'Tahun',
    active: point.year,
    options: POPULATION.map((p) => ({ value: p.year, label: String(p.year) })),
  });

  const densityForYear = (point.value * 1e6) / LAND_AREA_KM2;

  return `<div class="page">
  ${pageHeader({
    eyebrow: 'Kependudukan',
    title: 'Penduduk Indonesia',
    lede: 'Jumlah penduduk, laju pertumbuhan, struktur umur, dan sebaran. Pilih tahun untuk melihat angka pada tahun itu; grafik dan tabel di bawah ikut berubah.',
    chips: [
      `<b>Sumber</b> BPS — Proyeksi Penduduk 2020–2050`,
      `<b>Periode</b> 2019–2024`,
      `<b>Basis</b> Sensus Penduduk 2020`,
    ],
  })}

  ${yearButtons}

  <div class="grid grid-kpi">
    ${kpiCard({ label: 'Jumlah penduduk', value: `${dec(point.value, 1)}`, unit: 'juta jiwa', year: `${point.year}`, delta: previousPoint ? trend(point.value, previousPoint.value) : '<span class="delta flat">tahun dasar</span>' })}
    ${kpiCard({ label: 'Laju pertumbuhan', value: growthPoint && growthPoint.value !== null ? `${dec(growthPoint.value, 2)}` : '—', unit: '% per tahun', year: `${point.year}`, delta: growthPoint && growthPoint.value !== null ? `<span class="${growthPoint.value >= 0 ? 'delta' : 'delta down'}">${growthPoint.value >= 0 ? '\u25B2' : '\u25BC'} ${dec(Math.abs(growthPoint.value), 2)}%</span>` : '<span class="delta flat">tahun dasar</span>' })}
    ${kpiCard({ label: 'Kepadatan', value: `${num(densityForYear, 0)}`, unit: 'jiwa/km²', year: `${point.year}`, delta: '<span class="delta flat">luas 1.916.862 km²</span>' })}
    ${kpiCard({ label: 'Rasio jenis kelamin', value: `${dec(SEX_RATIO_2024, 1)}`, unit: 'laki-laki per 100 perempuan', year: '2024', delta: '<span class="delta flat">SP2020</span>' })}
    ${kpiCard({ label: 'Penduduk usia kerja', value: `${dec((point.value * 68.6) / 100, 1)}`, unit: 'juta jiwa (15–64)', year: `${point.year}`, delta: '<span class="delta flat">struktur 2024</span>' })}
    ${kpiCard({ label: 'Rasio ketergantungan', value: `${dec(DEPENDENCY_RATIO, 1)}`, unit: 'per 100 usia kerja', year: '2024', delta: '<span class="delta flat">turunan</span>' })}
  </div>

  <section class="section grid grid-2">
    ${chartCard({
      title: 'Jumlah penduduk, 2019–2024',
      subtitle: 'Juta jiwa',
      body: populationLine,
      source: POPULATION_SOURCE,
      note: `Tahun terpilih: ${point.year} — ${dec(point.value, 1)} juta jiwa.`,
      legend: legend([{ label: 'Jumlah penduduk', color: '#14503c', line: true }]),
    })}
    ${chartCard({
      title: 'Laju pertumbuhan penduduk',
      subtitle: 'Persen per tahun',
      body: growthBars,
      source: 'BPS — Proyeksi Penduduk 2020–2050 (dihitung dari jumlah penduduk)',
      note: 'Pertumbuhan melambat dari 1,24% (2020) ke 1,04% (2024).',
      legend: legend([{ label: 'Pertumbuhan tahunan', color: '#b07d1f' }]),
    })}
  </section>

  <section class="section grid grid-2">
    <div class="card">
      <h2>Struktur umur 2024</h2>
      <p class="chart-sub" style="margin-bottom:14px">Pangsa penduduk menurut kelompok umur, proyeksi BPS.</p>
      ${shareBar({ items: AGE_STRUCTURE_2024.map((band) => ({ label: band.group, value: band.share, color: band.color })) })}
      <div style="margin-top:16px">
        ${dataTable({
          caption: `Penduduk menurut kelompok umur, ${point.year}`,
          columns: [{ label: 'Kelompok umur' }, { label: 'Pangsa' }, { label: 'Jumlah' }],
          rows: pyramidRows,
          minWidth: 380,
        })}
      </div>
      ${sourceLine('BPS — Proyeksi Penduduk Indonesia 2020–2050')}
    </div>

    <aside class="card">
      <h2 style="font-size:1.15rem">Angka kunci ${point.year}</h2>
      <div class="prov-detail" style="grid-template-columns:1fr 1fr">
        <div class="prov-cell"><div class="k">Jumlah penduduk</div><div class="v">${dec(point.value, 1)} jt</div><div class="r">jiwa</div></div>
        <div class="prov-cell"><div class="k">Kepadatan</div><div class="v">${num(densityForYear, 0)}</div><div class="r">jiwa/km²</div></div>
        <div class="prov-cell"><div class="k">Usia produktif</div><div class="v">68,6%</div><div class="r">15–64 tahun</div></div>
        <div class="prov-cell"><div class="k">Usia 65+</div><div class="v">7,5%</div><div class="r">menuju ageing</div></div>
        <div class="prov-cell"><div class="k">Rasio jenis kelamin</div><div class="v">${dec(SEX_RATIO_2024, 1)}</div><div class="r">per 100 perempuan</div></div>
        <div class="prov-cell"><div class="k">Penduduk kota</div><div class="v">${dec(URBAN_SHARE_2020, 1)}%</div><div class="r">SP2020</div></div>
      </div>
      <div class="callout" style="margin-top:16px">
        <p><strong>Bonus demografi.</strong> Dengan ${pct(68.6, 1)} penduduk pada usia 15–64 tahun, Indonesia berada di jendela bonus demografi. Rasio ketergantungan ${dec(DEPENDENCY_RATIO, 1)} berarti setiap 100 orang usia kerja menanggung sekitar ${dec(DEPENDENCY_RATIO, 0)} orang usia muda dan lanjut.</p>
      </div>
      <p style="margin:14px 0 0;font-size:.86rem;color:var(--muted)">Angka kepadatan dihitung dari luas daratan ${num(LAND_AREA_KM2, 0)} km² (BPS) dan jumlah penduduk tahun terpilih.</p>
    </aside>
  </section>

  <section class="section">
    <div class="section-head">
      <h2>Tabel lengkap, 2019–2024</h2>
      <p class="section-note">Jumlah penduduk dan laju pertumbuhan tahunan.</p>
    </div>
    ${dataTable({
      caption: 'Jumlah dan laju pertumbuhan penduduk Indonesia',
      columns: [{ label: 'Tahun' }, { label: 'Penduduk (juta)' }, { label: 'Pertumbuhan (%)' }, { label: 'Kepadatan (jiwa/km²)' }],
      rows: POPULATION.map((row) => {
        const growth = GROWTH.find((g) => g.year === row.year);
        return {
          cells: [
            String(row.year),
            dec(row.value, 1),
            growth && growth.value !== null ? dec(growth.value, 2) : '—',
            num((row.value * 1e6) / LAND_AREA_KM2, 0),
          ],
        };
      }),
      minWidth: 560,
    })}
    ${sourceLine('BPS — Proyeksi Penduduk Indonesia 2020–2050; kepadatan dihitung dengan luas daratan BPS')}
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
}
