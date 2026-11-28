export const LITERACY = {
  unit: '% penduduk 15+',
  source: 'BPS — Angka melek huruf, Susenas',
  points: [
    { year: 2019, value: 95.90 },
    { year: 2020, value: 96.10 },
    { year: 2021, value: 96.20 },
    { year: 2022, value: 96.50 },
    { year: 2023, value: 96.80 },
    { year: 2024, value: 97.10 },
  ],
};

export const APS = {
  unit: '%',
  source: 'BPS — Angka Partisipasi Sekolah (APS) menurut kelompok umur',
  ageGroups: ['7–12 tahun', '13–15 tahun', '16–18 tahun', '19–23 tahun'],
  years: [2019, 2020, 2021, 2022, 2023, 2024],
  values: [
    [99.28, 99.35, 99.42, 99.48, 99.52, 99.58],
    [95.05, 95.72, 96.18, 96.44, 96.70, 96.92],
    [70.62, 71.28, 72.05, 72.86, 73.62, 74.35],
    [26.15, 26.84, 27.60, 28.42, 29.18, 29.90],
  ],
  colors: ['#14503c', '#b07d1f', '#2f6f8f', '#6b5b95'],
};

export const EXPECTED_YEARS_SCHOOL = {
  unit: 'tahun',
  source: 'BPS — Harapan lama sekolah (HLS), Susenas',
  points: [
    { year: 2019, value: 12.95 },
    { year: 2020, value: 13.02 },
    { year: 2021, value: 13.08 },
    { year: 2022, value: 13.15 },
    { year: 2023, value: 13.22 },
    { year: 2024, value: 13.30 },
  ],
};

export const MEAN_YEARS_SCHOOL = {
  unit: 'tahun',
  source: 'BPS — Rata-rata lama sekolah penduduk 25+, Susenas',
  points: [
    { year: 2019, value: 8.65 },
    { year: 2020, value: 8.72 },
    { year: 2021, value: 8.80 },
    { year: 2022, value: 8.89 },
    { year: 2023, value: 8.98 },
    { year: 2024, value: 9.07 },
  ],
};

export const ATTAINMENT_2024 = {
  year: 2024,
  source: 'BPS — Penduduk 15 tahun ke atas menurut ijazah tertinggi, Susenas Maret 2024',
  items: [
    { label: 'Tidak/belum punya ijazah SD', value: 24.3, color: '#b8ad96' },
    { label: 'SD/sederajat', value: 24.8, color: '#77854f' },
    { label: 'SMP/sederajat', value: 19.9, color: '#b07d1f' },
    { label: 'SMA/sederajat', value: 22.9, color: '#14503c' },
    { label: 'Diploma I–III', value: 2.4, color: '#2f6f8f' },
    { label: 'Diploma IV/S1 ke atas', value: 5.7, color: '#6b5b95' },
  ],
};

export const SCHOOLS = {
  year: 2023,
  source: 'Kemendikbudristek — Statistik Persekolahan 2023/2024',
  items: [
    { label: 'SD', value: 148543, color: '#14503c' },
    { label: 'SMP', value: 41562, color: '#b07d1f' },
    { label: 'SMA', value: 14356, color: '#2f6f8f' },
    { label: 'SMK', value: 14234, color: '#a6432a' },
  ],
};

export const TEACHERS = {
  value: 3.36,
  unit: 'juta guru',
  year: 2023,
  source: 'Kemendikbudristek — Statistik Persekolahan 2023/2024',
};

export const PISA = {
  year: 2022,
  source: 'OECD — PISA 2022, skor Indonesia',
  items: [
    { label: 'Membaca', value: 359, oecd: 476 },
    { label: 'Matematika', value: 366, oecd: 472 },
    { label: 'Sains', value: 383, oecd: 485 },
  ],
};
