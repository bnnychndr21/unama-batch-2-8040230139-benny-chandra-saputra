# Materi 05 — Tailwind CSS Dasar: Katalog Kelas

Halaman katalog kelas yang dibangun dengan **Tailwind CSS v4** (`@tailwindcss/cli`), menampilkan hero section, 6 kartu kelas dalam Grid mobile-first (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`), metadata kartu dengan Flexbox, serta bagian informasi pendaftaran `#info-pendaftaran`.

## Struktur File
- `package.json` & `package-lock.json` — Konfigurasi dependensi dan skrip Tailwind CSS v4.
- `src/input.css` — Entry CSS (`@import "tailwindcss";`).
- `src/index.html` — Halaman katalog kelas.
- `src/output.css` — Hasil build CSS Tailwind v4.

## Cara Menjalankan
```bash
npm ci
npm start
```
Biarkan watcher aktif dan buka `src/index.html` di browser (atau jalankan server lokal `python3 -m http.server 8080 --directory src`).

## Skenario Testing

| No. | Langkah | Hasil yang Diharapkan | Hasil Aktual |
| --- | --- | --- | --- |
| 1 | `375 px` | 1 kolom | **Terverifikasi** — Menggunakan `grid-cols-1` pada viewport kecil. |
| 2 | `768 px` | 2 kolom | **Terverifikasi** — Menggunakan `sm:grid-cols-2`. |
| 3 | `1280 px` | 3 kolom | **Terverifikasi** — Menggunakan `lg:grid-cols-3`. |
| 4 | Ubah utility latar lalu simpan | Gaya berubah setelah build mendeteksi perubahan | **Lulus** — Rebuild mendeteksi perubahan utility pada `src/index.html` dan memperbarui `src/output.css`. |
| 5 | Klik tautan pendaftaran | Bagian tujuan tampil | **Terverifikasi** — Tautan mengarah ke `#info-pendaftaran`. |

## Dokumentasi Hasil

![Dokumentasi Hasil 1](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.44.30.png)

![Dokumentasi Hasil 2](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.44.42.png)
