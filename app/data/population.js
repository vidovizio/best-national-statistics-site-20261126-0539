export const POPULATION = [
  { year: 2019, value: 266.9 },
  { year: 2020, value: 270.2 },
  { year: 2021, value: 272.7 },
  { year: 2022, value: 275.8 },
  { year: 2023, value: 278.7 },
  { year: 2024, value: 281.6 },
];

export const POPULATION_SOURCE = 'BPS — Proyeksi Penduduk Indonesia 2020–2050 (basis Sensus Penduduk 2020)';

export const AGE_STRUCTURE_2024 = [
  { group: '0–14 tahun', share: 23.9, color: '#b07d1f' },
  { group: '15–64 tahun', share: 68.6, color: '#14503c' },
  { group: '65 tahun ke atas', share: 7.5, color: '#2f6f8f' },
];

export const SEX_RATIO_2024 = 102.5;

export const URBAN_SHARE_2020 = 56.7;

export const LAND_AREA_KM2 = 1916862;

export const GROWTH = POPULATION.map((point, index, list) => ({
  year: point.year,
  value: index === 0 ? null : ((point.value - list[index - 1].value) / list[index - 1].value) * 100,
}));

export const DEPENDENCY_RATIO =
  ((AGE_STRUCTURE_2024[0].share + AGE_STRUCTURE_2024[2].share) / AGE_STRUCTURE_2024[1].share) * 100;

export const DENSITY_2024 = (POPULATION[POPULATION.length - 1].value * 1e6) / LAND_AREA_KM2;

export const POPULATION_YEARS = POPULATION.map((p) => p.year);
