# Materi 09 — Prototype dan OOP: Peminjaman Buku Perpustakaan

Program konsol Node.js dengan kelas dasar `Buku` (private field `#dipinjam`, private method `#validasiPerubahanStatus`, `static validasiKode`), dua turunan `BukuFisik` (7 hari) dan `BukuDigital` (3 hari) dengan polymorphism, serta demonstrasi berbagi referensi method melalui prototype.

## Struktur File
- `perpustakaan.js` — Implementasi OOP, validasi kode, skenario pinjam/kembali, dan uji prototype.

## Cara Menjalankan
```bash
node perpustakaan.js
```

## Skenario Testing

| No. | Langkah | Hasil yang Diharapkan | Hasil Aktual |
| --- | --- | --- | --- |
| 1 | Kode `BK-001` | Valid; `ABC` → ditolak | **Lulus** — `BK-001` valid (`true`), `ABC` ditolak (`false` / error). |
| 2 | Kembalikan buku yang tersedia | Ditolak | **Lulus** — Pengembalian buku yang belum dipinjam ditolak. |
| 3 | Pinjam buku dua kali | Pertama sukses, kedua ditolak | **Lulus** — Peminjaman ke-1 sukses, ke-2 ditolak. |
| 4 | Kembalikan lalu pinjam lagi | Sukses | **Lulus** — Setelah dikembalikan, buku dapat dipinjam kembali. |
| 5 | Bandingkan method dua instance dari kelas sama | `true` | **Lulus** — `bukuFisik1.pinjam === bukuFisik2.pinjam` bernilai `true`. |

## Dokumentasi Hasil

![Dokumentasi Hasil 1](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.16.38.png)
