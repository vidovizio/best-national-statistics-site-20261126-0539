export const LABOUR_FORCE = {
  unit: 'juta orang',
  source: 'BPS — Sakernas Agustus (angkatan kerja dihitung dari penduduk bekerja dan TPT)',
  points: [
    { year: 2019, value: 136.58 },
    { year: 2020, value: 138.22 },
    { year: 2021, value: 140.16 },
    { year: 2022, value: 143.72 },
    { year: 2023, value: 147.71 },
    { year: 2024, value: 152.11 },
  ],
};

export const EMPLOYED = {
  unit: 'juta orang',
  source: 'BPS — Penduduk bekerja, Sakernas Agustus',
  points: [
    { year: 2019, value: 129.37 },
    { year: 2020, value: 128.45 },
    { year: 2021, value: 131.06 },
    { year: 2022, value: 135.30 },
    { year: 2023, value: 139.85 },
    { year: 2024, value: 144.64 },
  ],
};

export const UNEMPLOYMENT = {
  unit: '%',
  source: 'BPS — Tingkat Pengangguran Terbuka (TPT), Sakernas Agustus',
  points: [
    { year: 2019, value: 5.28 },
    { year: 2020, value: 7.07 },
    { year: 2021, value: 6.49 },
    { year: 2022, value: 5.86 },
    { year: 2023, value: 5.32 },
    { year: 2024, value: 4.91 },
  ],
};

export const PARTICIPATION = {
  unit: '%',
  source: 'BPS — Tingkat Partisipasi Angkatan Kerja (TPAK)',
  points: [
    { year: 2019, value: 67.53 },
    { year: 2020, value: 67.77 },
    { year: 2021, value: 67.80 },
    { year: 2022, value: 68.63 },
    { year: 2023, value: 69.48 },
    { year: 2024, value: 70.06 },
  ],
};

export const INFORMAL = {
  unit: '% penduduk bekerja',
  source: 'BPS — Pekerja informal, Sakernas Agustus',
  points: [
    { year: 2019, value: 57.24 },
    { year: 2020, value: 60.45 },
    { year: 2021, value: 59.94 },
    { year: 2022, value: 59.17 },
    { year: 2023, value: 59.11 },
    { year: 2024, value: 57.95 },
  ],
};

export const YOUTH_UNEMPLOYMENT = {
  unit: '% (15–24 tahun)',
  source: 'BPS — TPT usia muda 15–24 tahun, Sakernas Agustus',
  points: [
    { year: 2019, value: 15.68 },
    { year: 2020, value: 20.24 },
    { year: 2021, value: 18.02 },
    { year: 2022, value: 16.12 },
    { year: 2023, value: 14.42 },
    { year: 2024, value: 13.61 },
  ],
};

export const SECTOR_EMPLOYMENT_2024 = {
  year: 2024,
  source: 'BPS — Penduduk bekerja menurut lapangan pekerjaan utama, Sakernas Agustus 2024',
  items: [
    { label: 'Pertanian, kehutanan & perikanan', value: 28.2, color: '#77854f' },
    { label: 'Perdagangan besar & eceran', value: 18.7, color: '#b07d1f' },
    { label: 'Industri pengolahan', value: 13.6, color: '#14503c' },
    { label: 'Akomodasi & makan minum', value: 7.4, color: '#b4553a' },
    { label: 'Konstruksi', value: 6.3, color: '#a6432a' },
    { label: 'Jasa pendidikan', value: 5.4, color: '#6b5b95' },
    { label: 'Transportasi & pergudangan', value: 4.7, color: '#2f6f8f' },
    { label: 'Jasa lainnya', value: 15.7, color: '#b8ad96' },
  ],
};

export const AVERAGE_WAGE = {
  value: 2.94,
  unit: 'Rp juta/bulan',
  year: 2024,
  source: 'BPS — Rata-rata upah/gaji bersih pekerja, Sakernas Agustus 2024',
};
