# Buku Kontak Interaktif (React Pengelolaan Data & State)

## Cara Menjalankan
```bash
npm ci
npm run dev
```
Lalu buka alamat lokal yang dicetak Vite di browser.

## Cara Menguji Kondisi Khusus
1. **Kondisi Daftar Kosong (`[]`):**
   - Buka `public/contacts.json`, ganti seluruh isinya menjadi `[]`, lalu muat ulang halaman.
   - Kembalikan ke isi semula setelah selesai menguji.
2. **Simulasi Request Gagal & Retry:**
   - **Cara 1 (DevTools):** Buka tab *Network* di DevTools, blokir permintaan ke `contacts.json` (Block request URL), lalu muat ulang halaman. Pesan error dan tombol **Coba lagi** akan muncul. Buka blokir lalu klik **Coba lagi** untuk memuat ulang daftar.
   - **Cara 2 (Query URL):** Buka `http://localhost:5173/?fail=1` untuk mensimulasikan kegagalan fetch, lalu klik **Coba lagi** setelah menghapus `?fail=1` atau memakai tombol simulasi.
3. **Loading State:**
   - Aktifkan *Network throttling* (misalnya *Slow 3G*) di DevTools lalu muat ulang halaman untuk melihat indikator loading.
