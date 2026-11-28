# NusaStat — Indonesia dalam Angka

[![make.fun entry](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/vidovizio/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/vidovizio/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

NusaStat adalah situs statistik nasional Indonesia: satu tempat untuk angka resmi tentang
penduduk, ekonomi, ketenagakerjaan, pendidikan, kesehatan, dan perbandingan antaprovinsi.
Setiap angka disertai sumber dan tahunnya, dan setiap grafik digambar dari data situs ini
sendiri — tanpa permintaan jaringan, tanpa cookie, tanpa pelacak.

## Halaman

| Halaman | Isi |
| --- | --- |
| Beranda (`#/`) | Ringkasan angka utama 2024, grafik penduduk/pertumbuhan, pintasan topik, tabel indikator |
| Penduduk (`#/penduduk`) | Jumlah penduduk 2019–2024, laju pertumbuhan, struktur umur, kepadatan, rasio ketergantungan |
| Ekonomi (`#/ekonomi`) | PDB, PDB per kapita, pertumbuhan, inflasi, kemiskinan, Gini, lapangan usaha, neraca dagang |
| Ketenagakerjaan (`#/ketenagakerjaan`) | Angkatan kerja, penduduk bekerja, TPT, TPAK, pekerja informal, TPT muda, upah |
| Pendidikan (`#/pendidikan`) | Melek huruf, APS per kelompok umur, harapan & rata-rata lama sekolah, ijazah, PISA |
| Kesehatan (`#/kesehatan`) | Harapan hidup, kematian bayi, stunting, akses berobat, fasilitas kesehatan, JKN |
| Provinsi (`#/provinsi`) | Perbandingan 38 provinsi pada 6 indikator, filter wilayah, urutan, profil provinsi |

## Sumber angka

- BPS — *Statistik Indonesia 2024*, *Proyeksi Penduduk Indonesia 2020–2050* (basis SP2020)
- BPS — *Sakernas Agustus 2019–2024* (ketenagakerjaan)
- BPS — *Susenas Maret 2019–2024* (kemiskinan, pendidikan, kesehatan)
- Kemenkes — *Studi Status Gizi Indonesia (SSGI)*, *Profil Kesehatan Indonesia*
- Kemendikbudristek — *Statistik Persekolahan 2023/2024*
- Bank Indonesia — cadangan devisa, BI-Rate, kurs JISDOR
- BPJS Kesehatan — peserta JKN
- OECD — *PISA 2022*

Angka turunan (kepadatan, rasio ketergantungan, pangsa, laju pertumbuhan) dihitung dari
angka yang ditampilkan dan ditandai sebagai turunan.

## Struktur

```
app/
  index.html          kerangka halaman, navigasi, footer
  style.css           token desain, tata letak, grafik, tabel, kontrol
  data/               angka mentah per topik (population, economy, labour, education, health, provinces)
  js/
    main.js           router hash, siklus render, status per halaman
    charts.js         grafik SVG murni: garis, batang, batang berkelompok, peringkat, share bar
    components.js     kartu KPI, tabel data, kartu grafik, kontrol segmen/pilihan
    format.js         format angka Indonesia, persen, delta, pembantu seri
    pages/            satu modul per halaman: home, population, economy, labour, education, health, provinces
main.ts               menyalin app/ dan screenshots/ ke output dan menulis dossier.json
serve.ts              server statis pengembangan untuk app/
vendor/               pustaka make.fun, tidak diubah
screenshots/          tangkapan layar asli situs
```

Tanpa build step dan tanpa dependensi: buka `app/index.html` lewat server HTTP statis apa pun.

## Menjalankan

```
node serve.ts            # http://localhost:8080
node serve.ts --port 9000
```

## Menyerahkan

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Masuk lewat [make.fun](https://make.fun/c/best-national-statistics-site-20261126-0539?ref=ynfr7a93).

## Lisensi

MIT — lihat [LICENSE](LICENSE).
