# Materi 12 — React Dasar & Lifecycle: Panel Sesi Belajar

Aplikasi React (Vite + JSX) yang menampilkan `GreetingBanner` (class component), `MentorCard` (props, `className`, `style`), `CustomButton` (rest props), dan `SessionTimer` (`useState`, `useEffect` interval dengan cleanup saat jeda atau unmount melalui tombol tampil/sembunyikan di komponen induk).

## Struktur File
- `package.json`, `package-lock.json`, `vite.config.js`, `index.html`
- `src/App.jsx`, `src/main.jsx`, `src/App.css`
- `src/components/GreetingBanner.jsx`, `MentorCard.jsx`, `CustomButton.jsx`, `SessionTimer.jsx`

## Cara Menjalankan
```bash
npm ci
npm run dev
```
Lalu buka alamat lokal yang dicetak Vite di browser.

## Skenario Testing

| No. | Langkah | Hasil yang Diharapkan | Hasil Aktual |
| --- | --- | --- | --- |
| 1 | Muat halaman | Dua kartu dengan data berbeda dan `0 detik` | **Lulus** — 2 kartu mentor berbeda dan timer `0 detik` (`Berhenti`). |
| 2 | Klik Mulai dua kali | Laju tetap ~1 detik per detik | **Lulus** — Tombol `Mulai` otomatis `disabled` saat aktif, laju tetap 1 detik/detik. |
| 3 | Klik Jeda lalu tunggu | Angka tetap | **Lulus** — Angka tertahan dan status `Berhenti`. |
| 4 | Klik Reset | `0` dan berhenti | **Lulus** — Timer kembali ke `0 detik` dan status `Berhenti`. |
| 5 | Sembunyikan saat aktif, lalu tampilkan | `0` dan berhenti | **Lulus** — Unmount membersihkan interval; saat tampil lagi mulai dari `0 detik` (`Berhenti`). |

## Dokumentasi Hasil

![Dokumentasi Hasil 1](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.33.22.png)

![Dokumentasi Hasil 2](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.33.40.png)

![Dokumentasi Hasil 3](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.34.00.png)

![Dokumentasi Hasil 4](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.34.17.png)
