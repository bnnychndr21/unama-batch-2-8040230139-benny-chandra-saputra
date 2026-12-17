# Materi 08 — Function, Scope, Hoisting, Closure, dan `this`: Penghitung Tiket

Program konsol Node.js untuk mengelola kuota dua sesi workshop secara independen melalui closure, function declaration, function expression, arrow function, method object dengan `this`, dan demo hoisting terpisah.

## Struktur File
- `tiket.js` — Script penghitung tiket workshop dan demo hoisting.

## Cara Menjalankan
```bash
node tiket.js
```

## Skenario Testing

| No. | Langkah | Hasil yang Diharapkan | Hasil Aktual |
| --- | --- | --- | --- |
| 1 | Buat A=5 dan B=3, pesan 2 tiket A | A=3, B=3 | **Lulus** — Sisa kuota Sesi A = `3`, Sesi B = `3`. |
| 2 | Pesan 4 tiket A | Ditolak, A tetap 3 | **Lulus** — Ditolak karena melebihi sisa kuota, A tetap `3`. |
| 3 | Pesan `0` atau `1.5` | Ditolak | **Lulus** — Keduanya ditolak sebagai bukan bilangan bulat positif. |
| 4 | Panggil declaration sebelum definisi | Berhasil; function expression `const` → `ReferenceError` tertangani | **Lulus** — Function declaration berhasil dipanggil dan `ReferenceError` tertangani di `try/catch`. |

## Dokumentasi Hasil

![Dokumentasi Hasil 1](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.23.11.png)
