# Materi 06 — Tailwind CSS Lanjutan: Form Pendaftaran Terang & Gelap

Form pendaftaran bertema terang dan gelap menggunakan **Tailwind CSS v4** dan plugin `@tailwindcss/forms`, dilengkapi token warna `@theme`, `@custom-variant dark` berbasis class pada `html`, pesan bantuan email, serta varian `hover:`, `focus-visible:`, `invalid:`, dan `disabled:`.

## Struktur File
- `package.json` & `package-lock.json` — Konfigurasi Tailwind CSS v4 & `@tailwindcss/forms`.
- `src/input.css` — Plugin forms, `@custom-variant dark`, dan token `@theme`.
- `src/index.html` — Form pendaftaran + tombol pengalih tema.
- `src/output.css` — Hasil build CSS.

## Cara Menjalankan
```bash
npm ci
npm start
```
Biarkan watcher aktif dan buka `src/index.html` di browser (atau `python3 -m http.server 8080 --directory src`).

## Skenario Testing

| No. | Langkah | Hasil yang Diharapkan | Hasil Aktual |
| --- | --- | --- | --- |
| 1 | Tanpa class `dark` | Mode terang | **Lulus** — Latar terang, kartu putih, teks gelap. |
| 2 | Dengan class `dark` | Mode gelap pada label, latar, dan input | **Lulus** — Latar, kartu, label, dan input beralih ke tema gelap. |
| 3 | Tekan `Tab` | Ring fokus terlihat | **Lulus** — Ring fokus `focus-visible:ring-2` tampil jelas. |
| 4 | Isi `andi@` | Input email memakai gaya invalid | **Lulus** — Border, ring, dan teks input `#email` berubah merah (`invalid:`). |
| 5 | Pilih kelas penuh | Pilihan tidak bisa diaktifkan | **Lulus** — Radio `Kelas C — Desain Sistem & UI/UX` (`disabled`) tidak dapat dicentang. |

## Dokumentasi Hasil

![Dokumentasi Hasil 1](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.40.53.png)

![Dokumentasi Hasil 2](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.41.02.png)

![Dokumentasi Hasil 3](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.41.09.png)
