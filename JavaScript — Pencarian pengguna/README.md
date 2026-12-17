# Materi 10 — JavaScript Asynchronous: Pencarian Pengguna

Program Node.js (18+) yang membaca argumen ID dari CLI, memisahkan demo callback (`setTimeout`) dan Promise (`.then()`, `.catch()`, `.finally()`), serta menjalankan pencarian utama menggunakan `async/await`, `fetch`/`mockFetch`, validasi ID, penanganan `response.ok` / `404`, dan pesan selesai di blok `finally`.

## Struktur File
- `pengguna.js` — Program utama pencarian pengguna dan demo asynchronous.
- `mock-fetch.js` — Mock `fetch` untuk simulasi respons `200`, `404`, dan gagal jaringan.

## Cara Menjalankan
```bash
node pengguna.js 1
node pengguna.js 9999
node pengguna.js abc
node pengguna.js 1 --offline   # mode simulasi gagal jaringan (atau MOCK_FAIL=1)
```

## Skenario Testing

| No. | Langkah | Hasil yang Diharapkan | Hasil Aktual |
| --- | --- | --- | --- |
| 1 | `node pengguna.js 1` | Nama dan email | **Lulus** — Menampilkan nama, email, dan pesan selesai. |
| 2 | `node pengguna.js 9999` | `404` dan pesan pengguna tidak ditemukan | **Lulus** — Menampilkan `[404] Pengguna dengan ID 9999 tidak ditemukan.` dan selesai. |
| 3 | `node pengguna.js abc` | Input ditolak sebelum fetch | **Lulus** — Ditolak dengan pesan validasi ID sebelum memanggil fetch. |
| 4 | `node pengguna.js 1 --offline` | Pesan gangguan dan pesan selesai | **Lulus** — Menampilkan `[GANGGUAN REQUEST]` dan pesan selesai dari `finally`. |

## Dokumentasi Hasil

![Dokumentasi Hasil 1](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.20.34.png)

![Dokumentasi Hasil 2](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.20.45.png)
