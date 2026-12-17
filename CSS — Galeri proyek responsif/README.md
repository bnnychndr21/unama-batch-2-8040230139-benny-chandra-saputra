# Materi 04 — CSS Layout & Responsif: Galeri Proyek Mahasiswa

Galeri proyek mahasiswa berisi enam kartu proyek dengan tata letak CSS Grid responsif (1 kolom `< 640px`, 2 kolom `>= 640px`, 3 kolom `>= 1024px`), Flexbox pada header dan isi kartu, `calc()` untuk lebar kontainer, `aspect-ratio` + `object-fit` untuk keseragaman gambar, pseudo-element `::after`, `:hover`/`:focus-visible`, `transform`/`transition`, serta `@keyframes`.

## Struktur File
- `index.html` — Halaman galeri 6 kartu proyek.
- `style.css` — Stylesheet layout responsif dan animasi.
- `assets/proyek-1.jpg` s/d `assets/proyek-6.jpg` — Gambar mockup UI hasil masing-masing proyek.

## Cara Menjalankan
Buka `index.html` langsung di browser, atau jalankan server lokal:
```bash
python3 -m http.server 8080
```

## Skenario Testing

| No. | Langkah | Hasil yang Diharapkan | Hasil Aktual |
| --- | --- | --- | --- |
| 1 | `375 px` | 1 kolom, enam kartu | **Lulus** — 6 kartu tersusun 1 kolom tanpa scroll horizontal. |
| 2 | `768 px` | 2 kolom, enam kartu | **Lulus** — 6 kartu tersusun 2 kolom × 3 baris. |
| 3 | `1280 px` | 3 kolom, enam kartu | **Lulus** — 6 kartu tersusun 3 kolom × 2 baris dengan rasio gambar `16:10`. |
| 4 | Tekan `Tab` | Fokus jelas pada tautan | **Lulus** — Outline fokus biru gelap terlihat jelas pada tautan detail. |
| 5 | Arahkan pointer | Transisi berjalan, gambar tidak gepeng, tidak ada scroll horizontal | **Lulus** — Efek hover berjalan halus, gambar `16:10` proporsional, tidak ada overflow. |

## Dokumentasi Hasil

![Dokumentasi Hasil 1](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2014.53.59.png)

![Dokumentasi Hasil 2](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2014.54.14.png)
