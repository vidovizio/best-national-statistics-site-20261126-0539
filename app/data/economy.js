export const GDP = {
  unit: 'Rp triliun',
  source: 'BPS — Produk Domestik Bruto atas dasar harga berlaku',
  points: [
    { year: 2019, value: 15833.9 },
    { year: 2020, value: 15434.2 },
    { year: 2021, value: 16976.6 },
    { year: 2022, value: 19588.1 },
    { year: 2023, value: 20892.4 },
    { year: 2024, value: 22138.7 },
  ],
};

export const GDP_PER_CAPITA = {
  unit: 'Rp juta',
  source: 'BPS — PDB per kapita atas dasar harga berlaku',
  points: [
    { year: 2019, value: 59.3 },
    { year: 2020, value: 57.0 },
    { year: 2021, value: 62.2 },
    { year: 2022, value: 71.0 },
    { year: 2023, value: 74.9 },
    { year: 2024, value: 78.6 },
  ],
};

export const GDP_GROWTH = {
  unit: '%',
  source: 'BPS — Pertumbuhan ekonomi (PDB harga konstan 2010), tahunan',
  points: [
    { year: 2019, value: 5.02 },
    { year: 2020, value: -2.07 },
    { year: 2021, value: 3.69 },
    { year: 2022, value: 5.31 },
    { year: 2023, value: 5.05 },
    { year: 2024, value: 5.03 },
  ],
};

export const INFLATION = {
  unit: '%',
  source: 'BPS — Inflasi umum tahunan (IHK), posisi Desember',
  points: [
    { year: 2019, value: 2.72 },
    { year: 2020, value: 1.68 },
    { year: 2021, value: 1.87 },
    { year: 2022, value: 5.51 },
    { year: 2023, value: 2.61 },
    { year: 2024, value: 1.57 },
  ],
};

export const POVERTY = {
  unit: '%',
  source: 'BPS — Persentase penduduk miskin, Susenas Maret',
  points: [
    { year: 2019, value: 9.22 },
    { year: 2020, value: 10.19 },
    { year: 2021, value: 9.71 },
    { year: 2022, value: 9.57 },
    { year: 2023, value: 9.36 },
    { year: 2024, value: 9.03 },
  ],
};

export const GINI = {
  unit: 'indeks',
  source: 'BPS — Rasio Gini, Susenas Maret',
  points: [
    { year: 2019, value: 0.380 },
    { year: 2020, value: 0.385 },
    { year: 2021, value: 0.381 },
    { year: 2022, value: 0.379 },
    { year: 2023, value: 0.379 },
    { year: 2024, value: 0.379 },
  ],
};

export const SECTORS_2024 = {
  year: 2024,
  source: 'BPS — PDB menurut lapangan usaha, harga berlaku 2024',
  items: [
    { label: 'Industri pengolahan', value: 18.5, color: '#14503c' },
    { label: 'Perdagangan besar & eceran', value: 13.0, color: '#b07d1f' },
    { label: 'Pertanian, kehutanan & perikanan', value: 12.3, color: '#77854f' },
    { label: 'Konstruksi', value: 9.9, color: '#a6432a' },
    { label: 'Pertambangan & penggalian', value: 9.0, color: '#2f6f8f' },
    { label: 'Informasi & komunikasi', value: 5.6, color: '#6b5b95' },
    { label: 'Jasa keuangan & asuransi', value: 4.6, color: '#8a6a3a' },
    { label: 'Transportasi & pergudangan', value: 4.3, color: '#4c7f6a' },
    { label: 'Akomodasi & makan minum', value: 4.0, color: '#b4553a' },
    { label: 'Real estat', value: 2.7, color: '#5b7590' },
    { label: 'Lainnya', value: 16.1, color: '#b8ad96' },
  ],
};

export const TRADE = {
  unit: 'US$ miliar',
  source: 'BPS — Ekspor dan impor total, nilai FOB/CIF',
  years: [2019, 2020, 2021, 2022, 2023, 2024],
  exports: [167.5, 163.2, 231.6, 292.0, 258.8, 264.7],
  imports: [171.3, 141.6, 196.2, 237.5, 221.9, 233.7],
};

export const RESERVES = {
  value: 155.7,
  unit: 'US$ miliar',
  year: 2024,
  source: 'Bank Indonesia — Cadangan devisa, Desember 2024',
};

export const POLICY_RATE = {
  value: 6.00,
  unit: '%',
  year: 2024,
  source: 'Bank Indonesia — BI-Rate, Desember 2024',
};

export const EXCHANGE_RATE = {
  value: 16162,
  unit: 'Rp/US$',
  year: 2024,
  source: 'Bank Indonesia — kurs tengah JISDOR, 30 Desember 2024',
};
