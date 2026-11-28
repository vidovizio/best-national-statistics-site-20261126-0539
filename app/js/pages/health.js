import { chartCard, dataTable, kpiCard, legend, pageHeader, segmented, sourceLine } from '../components.js';
import { barChart, lineChart } from '../charts.js';
import { dec, num, pct, trendAt } from '../format.js';
import {
  HEALTH_ACCESS,
  HEALTH_FACILITIES,
  INFANT_MORTALITY,
  JKN,
  LIFE_EXPECTANCY,
  MATERNAL_MORTALITY,
  SMOKING,
  STUNTING,
} from '../../data/health.js';

const point = (series, year) => series.points.find((p) => p.year === year);
const latest = (series) => series.points[series.points.length - 1];

export function initialState() {
  return { year: 2024 };
}

export function view(state) {
  const life = point(LIFE_EXPECTANCY, state.year) ?? latest(LIFE_EXPECTANCY);
  const imr = point(INFANT_MORTALITY, state.year) ?? latest(INFANT_MORTALITY);
  const access = point(HEALTH_ACCESS, state.year) ?? latest(HEALTH_ACCESS);
  const smoking = point(SMOKING, state.year) ?? latest(SMOKING);

  const lifeLine = lineChart({
    xValues: LIFE_EXPECTANCY.points.map((p) => p.year),
    series: [{ label: 'Harapan hidup', color: '#14503c', points: LIFE_EXPECTANCY.points, area: true }],
    width: 720,
    height: 270,
    unit: 'tahun',
    yLabel: 'Angka harapan hidup saat lahir',
  });

  const mortalityLine = lineChart({
    xValues: INFANT_MORTALITY.points.map((p) => p.year),
    series: [{ label: 'Kematian bayi', color: '#a6432a', points: INFANT_MORTALITY.points }],
    width: 720,
    height: 270,
    unit: 'per 1.000 kelahiran',
    yLabel: 'Angka kematian bayi',
    beginAtZero: true,
  });

  const stuntingBars = barChart({
    labels: STUNTING.points.map((p) => String(p.year)),
    values: STUNTING.points.map((p) => p.value),
    colors: STUNTING.points.map(() => '#b07d1f'),
    width: 720,
    height: 250,
    unit: '%',
    yLabel: 'Prevalensi stunting balita',
  });

  const accessLine = lineChart({
    xValues: HEALTH_ACCESS.points.map((p) => p.year),
    series: [{ label: 'Berobat jalan', color: '#2f6f8f', points: HEALTH_ACCESS.points, area: true }],
    width: 720,
    height: 260,
    unit: '%',
    yLabel: 'Penduduk berkeluhan kesehatan yang berobat jalan',
    beginAtZero: true,
  });

  const facilityBars = barChart({
    labels: HEALTH_FACILITIES.items.map((item) => item.label),
    values: HEALTH_FACILITIES.items.map((item) => item.value),
    colors: HEALTH_FACILITIES.items.map((item) => item.color),
    width: 720,
    height: 265,
    unit: 'unit',
    yLabel: 'Jumlah fasilitas kesehatan 2023',
  });

  const yearButtons = segmented({
    name: 'year',
    label: 'Tahun',
    active: life.year,
    options: LIFE_EXPECTANCY.points.map((p) => ({ value: p.year, label: String(p.year) })),
  });

  return `<div class="page">
  ${pageHeader({
    eyebrow: 'Kesejahteraan',
    title: 'Kesehatan',
    lede: 'Harapan hidup, kematian bayi, stunting, akses berobat, dan fasilitas kesehatan. Pilih tahun untuk memperbarui angka dan grafik pada tahun itu.',
    chips: [
      `<b>Sumber</b> BPS, Kemenkes, BPJS Kesehatan`,
      `<b>Periode</b> 2019–2024`,
      `<b>Catatan</b> SSGI berhenti 2023`,
    ],
  })}

  ${yearButtons}

  <div class="grid grid-kpi">
    ${kpiCard({ label: 'Harapan hidup', value: `${dec(life.value, 2)}`, unit: 'tahun', year: `${life.year}`, delta: trendAt(LIFE_EXPECTANCY, life.year) })}
    ${kpiCard({ label: 'Kematian bayi', value: `${dec(imr.value, 1)}`, unit: 'per 1.000', year: `${imr.year}`, delta: trendAt(INFANT_MORTALITY, imr.year) })}
    ${kpiCard({ label: 'Prevalensi stunting', value: `${dec(latest(STUNTING).value, 1)}`, unit: '% balita', year: `${latest(STUNTING).year}`, delta: '<span class="delta">\u25BC 6,2 poin sejak 2019</span>' })}
    ${kpiCard({ label: 'Berobat jalan', value: `${dec(access.value, 1)}`, unit: '% penduduk', year: `${access.year}`, delta: trendAt(HEALTH_ACCESS, access.year) })}
    ${kpiCard({ label: 'Kematian ibu', value: `${num(MATERNAL_MORTALITY.value, 0)}`, unit: 'per 100.000', year: `${MATERNAL_MORTALITY.year}`, delta: '<span class="delta flat">SP2020</span>' })}
    ${kpiCard({ label: 'Peserta JKN', value: `${dec(JKN.value, 1)}`, unit: 'juta', year: `${JKN.year}`, delta: '<span class="delta flat">BPJS Kesehatan</span>' })}
  </div>

  <section class="section grid grid-2">
    ${chartCard({
      title: 'Angka harapan hidup',
      subtitle: 'Tahun, saat lahir',
      body: lifeLine,
      source: LIFE_EXPECTANCY.source,
      note: `Tahun terpilih ${life.year}: ${dec(life.value, 2)} tahun.`,
      legend: legend([{ label: 'Harapan hidup', color: '#14503c', line: true }]),
    })}
    ${chartCard({
      title: 'Angka kematian bayi',
      subtitle: 'Per 1.000 kelahiran hidup',
      body: mortalityLine,
      source: INFANT_MORTALITY.source,
      note: `Tahun terpilih ${imr.year}: ${dec(imr.value, 1)} per 1.000.`,
      legend: legend([{ label: 'Kematian bayi', color: '#a6432a', line: true }]),
    })}
  </section>

  <section class="section grid grid-2">
    ${chartCard({
      title: 'Prevalensi stunting balita',
      subtitle: 'Persen balita',
      body: stuntingBars,
      source: STUNTING.source,
      note: 'Turun dari 27,7% (2019) ke 21,5% (2023); target RPJMN 2024 adalah 14%.',
      legend: legend([{ label: 'Stunting', color: '#b07d1f' }]),
    })}
    ${chartCard({
      title: 'Akses berobat jalan',
      subtitle: 'Persen penduduk berkeluhan kesehatan',
      body: accessLine,
      source: HEALTH_ACCESS.source,
      note: `Tahun terpilih ${access.year}: ${pct(access.value, 1)}.`,
      legend: legend([{ label: 'Berobat jalan', color: '#2f6f8f', line: true }]),
    })}
  </section>

  <section class="section grid grid-2">
    <div class="card">
      <h2>Fasilitas kesehatan</h2>
      <p class="chart-sub" style="margin-bottom:10px">Jumlah unit, ${HEALTH_FACILITIES.year}.</p>
      ${facilityBars}
      ${sourceLine(HEALTH_FACILITIES.source)}
    </div>
    <aside class="card">
      <h2 style="font-size:1.15rem">Perilaku dan perlindungan</h2>
      <div class="prov-detail" style="grid-template-columns:1fr 1fr">
        <div class="prov-cell"><div class="k">Perokok 15+</div><div class="v">${dec(smoking.value, 1)}%</div><div class="r">${smoking.year}</div></div>
        <div class="prov-cell"><div class="k">Peserta JKN</div><div class="v">${dec(JKN.value, 1)} jt</div><div class="r">${JKN.year}</div></div>
        <div class="prov-cell"><div class="k">Kematian ibu</div><div class="v">${num(MATERNAL_MORTALITY.value, 0)}</div><div class="r">per 100.000</div></div>
        <div class="prov-cell"><div class="k">Stunting</div><div class="v">${dec(latest(STUNTING).value, 1)}%</div><div class="r">${latest(STUNTING).year}</div></div>
      </div>
      <div class="callout" style="margin-top:16px">
        <p><strong>Membaca AKI.</strong> Angka kematian ibu ${num(MATERNAL_MORTALITY.value, 0)} per 100.000 kelahiran hidup masih jauh dari target global 70 pada 2030. Angka ini dihitung dari SP2020 dan SUPAS, bukan survei tahunan.</p>
      </div>
      ${sourceLine(SMOKING.source)}
    </aside>
  </section>

  <section class="section">
    <div class="section-head">
      <h2>Tabel kesehatan</h2>
      <p class="section-note">Harapan hidup, kematian bayi, akses berobat, dan perokok.</p>
    </div>
    ${dataTable({
      caption: 'Indikator kesehatan Indonesia, 2019–2024',
      columns: [
        { label: 'Tahun' },
        { label: 'Harapan hidup (tahun)' },
        { label: 'Kematian bayi (per 1.000)' },
        { label: 'Berobat jalan (%)' },
        { label: 'Perokok 15+ (%)' },
      ],
      rows: LIFE_EXPECTANCY.points.map((row) => ({
        cells: [
          String(row.year),
          dec(row.value, 2),
          dec(point(INFANT_MORTALITY, row.year).value, 1),
          dec(point(HEALTH_ACCESS, row.year).value, 1),
          dec(point(SMOKING, row.year).value, 1),
        ],
      })),
      minWidth: 640,
    })}
    ${sourceLine('BPS — Statistik Kesejahteraan Rakyat, Susenas Maret 2019–2024')}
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
