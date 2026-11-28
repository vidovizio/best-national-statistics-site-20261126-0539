import { chartCard, dataTable, kpiCard, legend, sourceLine } from '../components.js';
import { barChart, lineChart, sparkline } from '../charts.js';
import { dec, num, pct, trend } from '../format.js';
import { POPULATION, POPULATION_SOURCE, POPULATION_YEARS, DENSITY_2024 } from '../../data/population.js';
import { GDP, GDP_GROWTH, POVERTY, INFLATION, GDP_PER_CAPITA } from '../../data/economy.js';
import { UNEMPLOYMENT, LABOUR_FORCE } from '../../data/labour.js';
import { LITERACY, EXPECTED_YEARS_SCHOOL } from '../../data/education.js';
import { LIFE_EXPECTANCY } from '../../data/health.js';
import { PROVINCES, PROVINCE_YEAR } from '../../data/provinces.js';

const latest = (series) => series[series.length - 1];
const prior = (series) => series[series.length - 2];

export function initialState() {
  return { chart: 'penduduk' };
}

export function view(state) {
  const pop = latest(POPULATION);
  const popPrev = prior(POPULATION);
  const gdp = latest(GDP.points);
  const growth = latest(GDP_GROWTH.points);
  const unemployment = latest(UNEMPLOYMENT.points);
  const life = latest(LIFE_EXPECTANCY.points);
  const poverty = latest(POVERTY.points);
  const literacy = latest(LITERACY.points);
  const richest = [...PROVINCES].sort((a, b) => b.gdpPerCapita - a.gdpPerCapita)[0];
  const poorest = [...PROVINCES].sort((a, b) => a.gdpPerCapita - b.gdpPerCapita)[0];

  const heroStats = [
    { label: 'Penduduk', value: `${dec(pop.value, 1)} juta`, year: pop.year },
    { label: 'PDB harga berlaku', value: `Rp ${num(gdp.value, 1)} T`, year: gdp.year },
    { label: 'Pengangguran terbuka', value: pct(unemployment.value, 2), year: unemployment.year },
    { label: 'Harapan hidup', value: `${dec(life.value, 2)} tahun`, year: life.year },
  ];

  const heroStatsHtml = heroStats
    .map(
      (stat) => `<div class="hero-stat">
      <div class="hs-label">${stat.label}</div>
      <div class="hs-value">${stat.value}</div>
      <div class="hs-year">${stat.year}</div>
    </div>`,
    )
    .join('');

  const heroSpark = sparkline({
    points: POPULATION,
    width: 460,
    height: 150,
    label: 'Tren jumlah penduduk Indonesia 2019–2024',
  });

  const topics = [
    {
      route: '#/penduduk',
      kicker: 'Kependudukan',
      title: 'Penduduk',
      text: 'Jumlah, laju pertumbuhan, struktur umur, rasio jenis kelamin, dan kepadatan.',
      fig: `${dec(pop.value, 1)} juta jiwa`,
      note: `${pop.year}`,
    },
    {
      route: '#/ekonomi',
      kicker: 'Makroekonomi',
      title: 'Ekonomi',
      text: 'PDB, PDB per kapita, pertumbuhan, inflasi, kemiskinan, dan lapangan usaha.',
      fig: `Rp ${num(gdp.value, 1)} triliun`,
      note: `${gdp.year}`,
    },
    {
      route: '#/ketenagakerjaan',
      kicker: 'Pasar kerja',
      title: 'Ketenagakerjaan',
      text: 'Angkatan kerja, penduduk bekerja, TPT, pekerja informal, dan upah.',
      fig: `${pct(unemployment.value, 2)} TPT`,
      note: `${unemployment.year}`,
    },
    {
      route: '#/pendidikan',
      kicker: 'Sumber daya',
      title: 'Pendidikan',
      text: 'Melek huruf, angka partisipasi sekolah, lama sekolah, dan ijazah tertinggi.',
      fig: `${dec(literacy.value, 2)}% melek huruf`,
      note: `${literacy.year}`,
    },
    {
      route: '#/kesehatan',
      kicker: 'Kesejahteraan',
      title: 'Kesehatan',
      text: 'Harapan hidup, kematian bayi, prevalensi stunting, dan akses berobat.',
      fig: `${dec(life.value, 2)} tahun`,
      note: `${life.year}`,
    },
    {
      route: '#/provinsi',
      kicker: 'Antardaerah',
      title: 'Provinsi',
      text: 'Bandingkan 38 provinsi pada penduduk, PDB per kapita, kemiskinan, IPM, dan UHH.',
      fig: `${PROVINCES.length} provinsi`,
      note: `${PROVINCE_YEAR}`,
    },
  ];

  const topicHtml = topics
    .map(
      (topic) => `<a class="topic" href="${topic.route}">
      <span class="topic-kicker">${topic.kicker}</span>
      <h3>${topic.title}</h3>
      <p>${topic.text}</p>
      <span class="topic-fig">${topic.fig} <small style="font-family:var(--sans);font-size:.72rem;color:var(--muted)">${topic.note}</small></span>
    </a>`,
    )
    .join('');

  const popChart = lineChart({
    xValues: POPULATION_YEARS,
    series: [{ label: 'Jumlah penduduk', color: '#14503c', points: POPULATION, area: true }],
    width: 700,
    height: 260,
    unit: 'juta jiwa',
    yLabel: 'Jumlah penduduk Indonesia, 2019–2024',
  });

  const growthChart = barChart({
    labels: GDP_GROWTH.points.map((p) => String(p.year)),
    values: GDP_GROWTH.points.map((p) => p.value),
    colors: GDP_GROWTH.points.map((p) => (p.value < 0 ? '#a6432a' : '#14503c')),
    width: 700,
    height: 260,
    unit: '%',
    yLabel: 'Pertumbuhan ekonomi tahunan, 2019–2024',
  });

  const chartOptions = {
    penduduk: {
      title: 'Penduduk Indonesia, 2019–2024',
      subtitle: 'Juta jiwa, proyeksi BPS',
      body: popChart,
      source: POPULATION_SOURCE,
      note: 'Naik 14,7 juta jiwa dalam lima tahun.',
      legend: legend([{ label: 'Jumlah penduduk', color: '#14503c', line: true }]),
    },
    pertumbuhan: {
      title: 'Pertumbuhan ekonomi, 2019–2024',
      subtitle: 'Persen, tahunan',
      body: growthChart,
      source: GDP_GROWTH.source,
      note: 'Kontraksi 2020 adalah satu-satunya angka negatif pada periode ini.',
      legend: legend([{ label: 'Pertumbuhan PDB', color: '#14503c' }]),
    },
  };
  const activeChart = chartOptions[state.chart] ?? chartOptions.penduduk;

  const summaryRows = [
    {
      cells: [
        'Jumlah penduduk',
        `${dec(pop.value, 1)} juta`,
        pop.year,
        'BPS — Proyeksi Penduduk 2020–2050',
      ],
    },
    {
      cells: ['PDB harga berlaku', `Rp ${num(gdp.value, 1)} triliun`, gdp.year, 'BPS — Statistik Indonesia'],
    },
    {
      cells: [
        'PDB per kapita',
        `Rp ${dec(latest(GDP_PER_CAPITA.points).value, 1)} juta`,
        latest(GDP_PER_CAPITA.points).year,
        'BPS — PDB per kapita',
      ],
    },
    {
      cells: ['Pertumbuhan ekonomi', pct(growth.value, 2), growth.year, 'BPS — PDB harga konstan'],
    },
    {
      cells: ['Inflasi tahunan', pct(latest(INFLATION.points).value, 2), latest(INFLATION.points).year, 'BPS — IHK'],
    },
    {
      cells: ['Tingkat pengangguran terbuka', pct(unemployment.value, 2), unemployment.year, 'BPS — Sakernas Agustus'],
    },
    {
      cells: ['Penduduk miskin', pct(poverty.value, 2), poverty.year, 'BPS — Susenas Maret'],
    },
    {
      cells: ['Angka melek huruf (15+)', pct(literacy.value, 2), literacy.year, 'BPS — Susenas'],
    },
    {
      cells: ['Harapan hidup saat lahir', `${dec(life.value, 2)} tahun`, life.year, 'BPS — AHH'],
    },
    {
      cells: ['Angkatan kerja', `${dec(latest(LABOUR_FORCE.points).value, 2)} juta`, latest(LABOUR_FORCE.points).year, 'BPS — Sakernas Agustus'],
    },
    {
      cells: ['Rata-rata lama sekolah (25+)', `${dec(latest(EXPECTED_YEARS_SCHOOL.points).value, 2)} tahun`, latest(EXPECTED_YEARS_SCHOOL.points).year, 'BPS — Susenas'],
    },
  ];

  return `<div class="page">
  <section class="hero">
    <div class="hero-grid">
      <div>
        <span class="eyebrow">Statistik resmi Indonesia</span>
        <h1>Indonesia dalam angka, satu tempat.</h1>
        <p class="hero-lede">NusaStat merangkum angka resmi tentang penduduk, ekonomi, pekerjaan, pendidikan, kesehatan, dan daerah. Setiap angka menyebut sumber dan tahunnya, dan setiap grafik dapat ditelusuri kembali ke tabel.</p>
        <div class="hero-actions">
          <a class="btn light" href="#/provinsi">Bandingkan provinsi</a>
          <a class="btn ghost" href="#/ekonomi">Lihat indikator ekonomi</a>
        </div>
      </div>
      <figure class="hero-figure">
        ${heroSpark}
        <figcaption>Jumlah penduduk, 2019–2024 &middot; ${dec(pop.value, 1)} juta jiwa (${pop.year})</figcaption>
      </figure>
    </div>
    <div class="hero-stats">${heroStatsHtml}</div>
  </section>

  <section class="section">
    <div class="section-head">
      <h2>Angka utama 2024</h2>
      <p class="section-note">Semua angka pada kartu ini berasal dari publikasi BPS dan Bank Indonesia tahun 2024.</p>
    </div>
    <div class="grid grid-kpi">
      ${kpiCard({ label: 'Jumlah penduduk', value: `${dec(pop.value, 1)}`, unit: 'juta jiwa', year: `${pop.year}`, delta: trend(pop.value, popPrev.value) })}
      ${kpiCard({ label: 'PDB harga berlaku', value: `${num(gdp.value, 1)}`, unit: 'Rp triliun', year: `${gdp.year}`, delta: trend(gdp.value, prior(GDP.points).value) })}
      ${kpiCard({ label: 'Pertumbuhan ekonomi', value: `${dec(growth.value, 2)}`, unit: '%', year: `${growth.year}`, delta: `<span class="delta flat">target 5%</span>` })}
      ${kpiCard({ label: 'Pengangguran terbuka', value: `${dec(unemployment.value, 2)}`, unit: '%', year: `${unemployment.year}`, delta: trend(unemployment.value, prior(UNEMPLOYMENT.points).value) })}
      ${kpiCard({ label: 'Penduduk miskin', value: `${dec(poverty.value, 2)}`, unit: '%', year: `${poverty.year}`, delta: trend(poverty.value, prior(POVERTY.points).value) })}
      ${kpiCard({ label: 'Kepadatan penduduk', value: `${num(DENSITY_2024, 0)}`, unit: 'jiwa/km²', year: '2024', delta: `<span class="delta flat">luas 1,92 juta km²</span>` })}
    </div>
  </section>

  <section class="section grid grid-2">
    <div>
      <div class="controls">
        <span class="controls-label">Grafik</span>
        <div class="segmented" role="group" aria-label="Pilih grafik beranda">
          <button type="button" data-home-chart="penduduk" aria-pressed="${state.chart === 'penduduk'}">Penduduk</button>
          <button type="button" data-home-chart="pertumbuhan" aria-pressed="${state.chart === 'pertumbuhan'}">Pertumbuhan ekonomi</button>
        </div>
      </div>
      ${chartCard(activeChart)}
    </div>
    <aside class="card">
      <h2 style="font-size:1.15rem">Yang perlu diketahui</h2>
      <ul class="note-list">
        <li>Penduduk Indonesia bertambah sekitar <strong>2,9 juta jiwa per tahun</strong> pada 2021–2024, laju yang melambat dibanding dekade sebelumnya.</li>
        <li>Ekonomi tumbuh <strong>${pct(growth.value, 2)}</strong> pada ${growth.year}, setelah sempat terkontraksi ${pct(Math.abs(latest(GDP_GROWTH.points).value), 2)} pada 2020.</li>
        <li>PDB per kapita tertinggi ada di <strong>${richest.name}</strong> (Rp ${dec(richest.gdpPerCapita, 1)} juta) dan terendah di <strong>${poorest.name}</strong> (Rp ${dec(poorest.gdpPerCapita, 1)} juta).</li>
        <li>Kemiskinan turun menjadi <strong>${pct(poverty.value, 2)}</strong> pada Maret ${poverty.year}, terendah dalam satu dekade.</li>
      </ul>
      <div class="callout" style="margin-top:14px">
        <p><strong>Cara membaca angka.</strong> Angka penduduk adalah proyeksi BPS, bukan hasil sensus tahunan. Angka ketenagakerjaan berasal dari Sakernas Agustus, sedangkan kemiskinan dari Susenas Maret; keduanya survei berbeda dengan cakupan sampel berbeda.</p>
      </div>
      <p style="margin:14px 0 0"><a href="#/provinsi">Lihat seluruh provinsi &rarr;</a></p>
    </aside>
  </section>

  <section class="section">
    <div class="section-head">
      <h2>Jelajahi menurut topik</h2>
      <p class="section-note">Tujuh halaman, masing-masing dengan grafik, tabel, dan kontrol yang mengubah angka.</p>
    </div>
    <div class="topic-grid">${topicHtml}</div>
  </section>

  <section class="section">
    <div class="section-head">
      <h2>Ringkasan indikator</h2>
      <p class="section-note">Tahun terbaru yang tersedia untuk tiap indikator.</p>
    </div>
    ${dataTable({
      caption: 'Indikator utama Indonesia, tahun terbaru',
      columns: [
        { label: 'Indikator' },
        { label: 'Nilai' },
        { label: 'Tahun' },
        { label: 'Sumber', align: 'left' },
      ],
      rows: summaryRows,
      minWidth: 640,
    })}
    ${sourceLine('BPS — Statistik Indonesia 2024, Proyeksi Penduduk 2020–2050, Sakernas Agustus 2024, Susenas Maret 2024')}
  </section>
</div>`;
}

export function bind(root, state, refresh) {
  root.querySelectorAll('[data-home-chart]').forEach((button) => {
    button.addEventListener('click', () => {
      state.chart = button.dataset.homeChart;
      refresh();
    });
  });
}
