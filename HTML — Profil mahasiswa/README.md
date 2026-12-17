# Materi 01 — HTML: Profil Mahasiswa

Halaman web profil mahasiswa menggunakan struktur HTML5 semantik (satu `<h1>`, beberapa `<h2>`, `<p>`, `<strong>`, `<em>`, `<ul>`, `<ol>`, gambar lokal dengan `alt`, tautan internal `#kontak`, tautan eksternal portofolio, dan komentar HTML).

## Struktur File
- `index.html` — Halaman profil mahasiswa (`Benny Chandra Saputra`, S1 Sistem Informasi UNAMA).
- `assets/foto.jpg` — Foto profil lokal.

## Cara Menjalankan
Buka file `index.html` langsung di browser, atau jalankan server lokal:
```bash
python3 -m http.server 8080
```
Lalu buka `http://localhost:8080/index.html`.

## Skenario Testing

| No. | Langkah | Hasil yang Diharapkan | Hasil Aktual |
| --- | --- | --- | --- |
| 1 | Buka halaman | Tampil satu judul utama dan bagian profil | **Lulus** — 1 `<h1>`, 4 `<h2>`, `<ul>`, `<ol>` (3 target), dan `assets/foto.jpg` tampil. |
| 2 | Klik Kontak | URL berakhiran `#kontak` dan menuju bagian kontak | **Lulus** — URL berakhiran `#kontak` dan bagian kontak tampil di layar. |
| 3 | Klik portofolio | Tujuan dapat dibuka | **Lulus** — Tautan mengarah ke GitHub (`target="_blank"`). |
| 4 | Ubah sementara jalur foto | Teks alternatif tampil | **Lulus** — Atribut `alt` tampil saat gambar gagal dimuat. |

## Dokumentasi Hasil

![Dokumentasi Hasil 1](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.13.12.png)

![Dokumentasi Hasil 2](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.13.19.png)

![Dokumentasi Hasil 3](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.13.31.png)
