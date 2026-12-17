# Materi 14 — React Pengelolaan Data & State: Buku Kontak Interaktif

Aplikasi React (Vite + JSX) untuk mengelola buku kontak lokal dengan custom hook `useContacts` (`useEffect` + `fetch`), `useReducer` (loading, sukses, error, tambah, edit, hapus), `useContext` (`ThemeProvider` untuk tema terang/gelap pada `Header` dan `ContactList`), serta controlled form dengan validasi nama kosong dan format email.

## Struktur File
- `package.json`, `package-lock.json`, `vite.config.js`, `index.html`
- `public/contacts.json` — Fixture data kontak awal.
- `src/App.jsx`, `src/main.jsx`, `src/App.css`
- `src/hooks/useContacts.js`, `src/reducers/contactsReducer.js`, `src/context/ThemeContext.jsx`
- `src/components/Header.jsx`, `ContactForm.jsx`, `ContactList.jsx`

## Cara Menjalankan
```bash
npm ci
npm run dev
```
Lalu buka alamat lokal yang dicetak Vite di browser.

## Cara Menguji Kondisi Khusus
1. **Kondisi Daftar Kosong (`[]`):** Ubah isi `public/contacts.json` menjadi `[]` lalu muat ulang halaman. Kembalikan ke isi semula setelah selesai.
2. **Simulasi Request Gagal & Retry:** Blokir URL `contacts.json` di tab Network DevTools lalu muat ulang halaman (atau buka `?fail=1`), kemudian buka blokir dan klik **Coba lagi**.
3. **Loading State:** Aktifkan *Network throttling* (misalnya *Slow 3G*) di DevTools lalu muat ulang halaman.

## Skenario Testing

| No. | Langkah | Hasil yang Diharapkan | Hasil Aktual |
| --- | --- | --- | --- |
| 1 | Network throttling dan reload | Loading terlihat | *Dapat diuji dengan Slow 3G di DevTools.* |
| 2 | Blokir URL `contacts.json` lalu reload; buka blokir & klik Coba lagi | Pesan error lalu daftar tampil | **Lulus** — Kotak error dan tombol `Coba lagi` tampil pada `?fail=1`, daftar tampil normal saat URL aktif. |
| 3 | Ubah fixture menjadi `[]` dan reload | Kondisi kosong muncul | *Dapat diuji dengan mengosongkan `public/contacts.json`.* |
| 4 | Submit nama kosong atau email `andi@` | Pesan validasi | **Lulus** — Pesan error validasi nama dan email tampil. |
| 5 | Tambah lalu edit kontak | Jumlah tetap saat edit dan ID stabil | **Lulus** — Jumlah tetap `4` setelah edit dan ID kontak tidak berubah. |
| 6 | Hapus kontak terakhir | Daftar kosong | **Lulus** — Total menjadi `0` dan pesan daftar kosong tampil. |
| 7 | Ubah tema | Header dan daftar mengikuti | **Lulus** — `Header` dan `ContactList` sama-sama beralih ke tema gelap/terang. |

## Dokumentasi Hasil

![Dokumentasi Hasil 1](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.27.34.png)

![Dokumentasi Hasil 2](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.28.04.png)

![Dokumentasi Hasil 3](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.28.48.png)

![Dokumentasi Hasil 4](./docs/Tangkapan%20Layar%202026-12-17%20pukul%2015.29.03.png)
