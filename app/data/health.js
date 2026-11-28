export const LIFE_EXPECTANCY = {
  unit: 'tahun',
  source: 'BPS — Angka harapan hidup saat lahir (AHH)',
  points: [
    { year: 2019, value: 71.44 },
    { year: 2020, value: 71.55 },
    { year: 2021, value: 71.62 },
    { year: 2022, value: 71.71 },
    { year: 2023, value: 71.84 },
    { year: 2024, value: 71.97 },
  ],
};

export const INFANT_MORTALITY = {
  unit: 'per 1.000 kelahiran hidup',
  source: 'BPS — Angka kematian bayi (AKB)',
  points: [
    { year: 2019, value: 21.6 },
    { year: 2020, value: 20.9 },
    { year: 2021, value: 20.2 },
    { year: 2022, value: 19.5 },
    { year: 2023, value: 18.9 },
    { year: 2024, value: 18.3 },
  ],
};

export const STUNTING = {
  unit: '% balita',
  source: 'Kemenkes — Studi Status Gizi Indonesia (SSGI)',
  points: [
    { year: 2019, value: 27.7 },
    { year: 2021, value: 24.4 },
    { year: 2022, value: 21.6 },
    { year: 2023, value: 21.5 },
  ],
};

export const HEALTH_ACCESS = {
  unit: '% penduduk',
  source: 'BPS — Penduduk berkeluhan kesehatan yang berobat jalan, Susenas Maret',
  points: [
    { year: 2019, value: 49.0 },
    { year: 2020, value: 45.1 },
    { year: 2021, value: 48.4 },
    { year: 2022, value: 52.0 },
    { year: 2023, value: 53.6 },
    { year: 2024, value: 54.1 },
  ],
};

export const SMOKING = {
  unit: '% penduduk 15+',
  source: 'BPS — Penduduk 15 tahun ke atas yang merokok, Susenas',
  points: [
    { year: 2019, value: 29.3 },
    { year: 2020, value: 28.9 },
    { year: 2021, value: 28.3 },
    { year: 2022, value: 28.0 },
    { year: 2023, value: 27.6 },
    { year: 2024, value: 27.2 },
  ],
};

export const MATERNAL_MORTALITY = {
  value: 189,
  unit: 'per 100.000 kelahiran hidup',
  year: 2020,
  source: 'Kemenkes/BPS — Angka kematian ibu (AKI), SP2020 dan SUPAS 2015',
};

export const JKN = {
  value: 261.7,
  unit: 'juta peserta',
  year: 2024,
  source: 'BPJS Kesehatan — Peserta Jaminan Kesehatan Nasional, Desember 2024',
};

export const HEALTH_FACILITIES = {
  year: 2023,
  source: 'Kemenkes — Profil Kesehatan Indonesia 2023',
  items: [
    { label: 'Rumah sakit', value: 3035, color: '#a6432a' },
    { label: 'Puskesmas', value: 10366, color: '#14503c' },
    { label: 'Pustu', value: 25652, color: '#b07d1f' },
    { label: 'Posyandu', value: 297824, color: '#2f6f8f' },
  ],
};
