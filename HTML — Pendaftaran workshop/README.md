# Materi 02 — HTML Semantik & Form: Pendaftaran Workshop Kampus

Halaman informasi dan formulir pendaftaran workshop kampus menggunakan landmark semantik (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), tabel jadwal dengan `<caption>` dan `<thead>`, pemutar `<audio>` & `<video>`, serta form metode `GET` ke `terima-kasih.html` dengan validasi bawaan HTML.

## Struktur File
- `index.html` — Halaman jadwal, media, dan formulir pendaftaran.
- `terima-kasih.html` — Halaman tujuan submit `GET` dengan data konfirmasi dummy.
- `assets/sambutan.wav` — Audio sambutan singkat.
- `assets/cuplikan.mp4` — Video cuplikan singkat.

## Cara Menjalankan
Buka `index.html` langsung di browser, atau jalankan server lokal:
```bash
python3 -m http.server 8080
```

## Skenario Testing

| No. | Langkah | Hasil yang Diharapkan | Hasil Aktual |
| --- | --- | --- | --- |
| 1 | Masukkan `andi@` | Browser menahan submit | **Lulus** — Validasi HTML5 menahan submit pada input email. |
| 2 | Isi semua field kecuali persetujuan | Submit tertahan | **Lulus** — Validasi HTML5 menahan submit pada checkbox persetujuan. |
| 3 | Isi data valid | Halaman terima kasih terbuka | **Lulus** — Terbuka `terima-kasih.html?...` via `GET`. |
| 4 | Putar dan jeda kedua media | Kontrol berfungsi | **Lulus** — Audio dan video termuat dengan kontrol play/pause aktif. |
| 5 | Periksa tabel | Tiga sesi muncul di bawah header yang benar | **Lulus** — `<caption>`, 4 header kolom, dan 3 baris sesi tampil rapi. |

## Dokumentasi Hasil

![Dokumentasi Hasil 1](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.08.28.png)

![Dokumentasi Hasil 2](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.08.42.png)

![Dokumentasi Hasil 3](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.08.56.png)

![Dokumentasi Hasil 4](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.09.38.png)

![Dokumentasi Hasil 5](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.10.15.png)

![Dokumentasi Hasil 6](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.10.48.png)
