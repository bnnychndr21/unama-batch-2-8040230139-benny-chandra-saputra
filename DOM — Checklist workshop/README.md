# Materi 11 — DOM dan Event: Checklist Persiapan Workshop

Halaman web interaktif untuk menambah, menandai selesai/aktif, dan menghapus item persiapan workshop menggunakan `querySelector`, `addEventListener`, `createElement`, `textContent`, class `.selesai`, atribut `aria-pressed`, penghitung item aktif, dan pesan daftar kosong.

## Struktur File
- `index.html` — Struktur halaman checklist.
- `style.css` — Styling daftar, status selesai, dan tombol.
- `script.js` — Logika manipulasi DOM dan event listener.

## Cara Menjalankan
Buka `index.html` langsung di browser, atau jalankan server lokal:
```bash
python3 -m http.server 8080
```

## Skenario Testing

| No. | Langkah | Hasil yang Diharapkan | Hasil Aktual |
| --- | --- | --- | --- |
| 1 | Muat halaman | `0 aktif` dan pesan kosong | **Lulus** — Penghitung `0 aktif` dan pesan daftar kosong tampil. |
| 2 | Submit spasi saja | Jumlah tetap `0` | **Lulus** — Halaman tidak reload, error tampil, jumlah tetap `0 aktif`. |
| 3 | Tambah `Siapkan laptop` dan `Cek proyektor` | `2 aktif` | **Lulus** — Kedua item tampil dan penghitung menjadi `2 aktif`. |
| 4 | Tandai satu selesai lalu aktifkan kembali | Jumlah `1` lalu `2` dan `aria-pressed` berubah | **Lulus** — `1 aktif` (`aria-pressed="true"`), lalu `2 aktif` (`aria-pressed="false"`). |
| 5 | Hapus keduanya | Pesan kosong muncul | **Lulus** — Penghitung `0 aktif` dan pesan kosong tampil kembali. |

## Dokumentasi Hasil

![Dokumentasi Hasil 1](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.04.36.png)

![Dokumentasi Hasil 2](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.04.58.png)

![Dokumentasi Hasil 3](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.05.35.png)

![Dokumentasi Hasil 4](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.05.55.png)
