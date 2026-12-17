# Materi 13 — React Hooks & Rendering: Pengelola Tugas Belajar

Aplikasi React (Vite + JSX) untuk mengelola daftar tugas belajar dengan conditional rendering (daftar kosong, hasil pencarian kosong, daftar berisi item), `useRef` untuk fokus otomatis ke input judul, `useMemo` untuk filter pencarian *case-insensitive*, `useCallback` + `memo` pada `TaskItem`, serta fitur "Tambah 3 contoh" menggunakan updater fungsional tiga kali dengan ID berbeda.

## Struktur File
- `package.json`, `package-lock.json`, `vite.config.js`, `index.html`
- `src/App.jsx`, `src/main.jsx`, `src/App.css`
- `src/components/TaskItem.jsx`

## Cara Menjalankan
```bash
npm ci
npm run dev
```
Lalu buka alamat lokal yang dicetak Vite di browser.

## Skenario Testing

| No. | Langkah | Hasil yang Diharapkan | Hasil Aktual |
| --- | --- | --- | --- |
| 1 | Daftar baru | Pesan belum ada tugas | **Lulus** — Tampil `Total: 0 (0 aktif)` dan pesan daftar kosong. |
| 2 | Tambah satu tugas | Input kembali fokus | **Lulus** — Input `#judul-tugas` otomatis fokus kembali setelah submit. |
| 3 | Klik `Tambah 3 contoh` | Jumlah menjadi 4 dan tugas pertama tetap ada | **Lulus** — Total menjadi `4` dengan tugas pertama tetap dipertahankan. |
| 4 | Cari `DOM` dan `dom` | Hasil sama | **Lulus** — Keduanya menampilkan hasil cocok yang sama. |
| 5 | Cari teks yang tidak cocok | Pesan hasil tidak ditemukan | **Lulus** — Tampil pesan hasil pencarian tidak ditemukan. |
| 6 | Tandai satu tugas | Hanya status baris itu berubah | **Lulus** — Hanya baris terkait yang berubah ke `Selesai` (`aria-pressed="true"`). |

## Dokumentasi Hasil

![Dokumentasi Hasil 1](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.37.04.png)

![Dokumentasi Hasil 2](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.38.08.png)

![Dokumentasi Hasil 3](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.38.17.png)

![Dokumentasi Hasil 4](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.38.26.png)
