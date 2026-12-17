# Materi 07 — JavaScript Dasar: Kasir Kantin

Program konsol Node.js untuk menghitung transaksi kasir kantin menggunakan katalog `const` array of objects (5 produk), validasi kuantitas string ke bilangan bulat positif, `filter`, `push`, `splice`, `map`, `reduce`, percabangan diskon anggota 10% (minimal subtotal `Rp50.000`), dan loop pencetak struk.

## Struktur File
- `kasir.js` — Script utama kasir kantin dan skenario pengujian dummy.

## Cara Menjalankan
```bash
node kasir.js
```

## Skenario Testing

| No. | Langkah | Hasil yang Diharapkan | Hasil Aktual |
| --- | --- | --- | --- |
| 1 | Anggota, roti `2` dan susu `1` | Subtotal `55000` dan total `49500` | **Lulus** — Subtotal `Rp55.000`, Diskon `Rp5.500`, Total `Rp49.500`. |
| 2 | Nonanggota dengan keranjang sama | Total `55000` | **Lulus** — Subtotal `Rp55.000`, Diskon `Rp0`, Total `Rp55.000`. |
| 3 | Hapus susu | Total `40000` tanpa diskon | **Lulus** — Subtotal `Rp40.000`, Diskon `Rp0`, Total `Rp40.000`. |
| 4 | Coba kosong, `abc`, `0`, `-1`, dan `1.5` | Semua ditolak sebelum dihitung | **Lulus** — Kelima input ditolak oleh `validasiKuantitas`. |

## Dokumentasi Hasil

![Dokumentasi Hasil 1](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.16.38.png)
