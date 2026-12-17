# Materi 03 — CSS Dasar: Kartu Profil Mentor

Kartu profil mentor menggunakan stylesheet eksternal (`style.css`), selector elemen/class/descendant, `box-sizing: border-box`, satuan `rem`/`%`/`px`, `position: relative` + `absolute` untuk badge `Mentor`, `overflow: auto` pada area bio 5 paragraf, serta Flexbox untuk tombol tindakan.

## Struktur File
- `index.html` — Struktur kartu profil mentor.
- `style.css` — Stylesheet eksternal.
- `assets/mentor.jpg` — Foto profil mentor.

## Cara Menjalankan
Buka `index.html` langsung di browser, atau jalankan server lokal:
```bash
python3 -m http.server 8080
```

## Skenario Testing

| No. | Langkah | Hasil yang Diharapkan | Hasil Aktual |
| --- | --- | --- | --- |
| 1 | Isi bio lima paragraf | Area bio dapat digulir | **Lulus** — Area `.bio` (`height: 168px; overflow: auto`) dapat digulir ke paragraf 5. |
| 2 | Ubah padding dan border | Kartu tetap di dalam kontainer | **Lulus** — Lebar `.kartu-mentor` tetap sama dengan `.wadah` berkat `box-sizing: border-box`. |
| 3 | Perkecil browser ke 375 px | Label tetap di pojok kartu dan tautan terbaca | **Lulus** — Badge tetap di pojok kanan atas banner dan kedua tombol terbaca tanpa overflow horizontal. |

## Dokumentasi Hasil

![Dokumentasi Hasil 1](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.02.53.png)
