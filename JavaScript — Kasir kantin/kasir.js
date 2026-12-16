// Program Kasir Kantin — JavaScript Dasar

// 1. Katalog produk (konstanta array object, minimal 5 produk)
const katalog = [
  { id: "P01", nama: "Roti", harga: 20000, tersedia: true },
  { id: "P02", nama: "Susu", harga: 15000, tersedia: true },
  { id: "P03", nama: "Nasi Goreng", harga: 25000, tersedia: true },
  { id: "P04", nama: "Es Teh", harga: 5000, tersedia: true },
  { id: "P05", nama: "Kopi Susu", harga: 12000, tersedia: false }
];

// Format angka ke Rupiah
function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

// 2. Validasi kuantitas: konversi string ke angka, tolak kosong, nonangka, pecahan, 0, dan negatif
function validasiKuantitas(input) {
  if (input === null || input === undefined) {
    return { valid: false, alasan: "Input tidak boleh kosong" };
  }

  const teks = String(input).trim();
  if (teks === "") {
    return { valid: false, alasan: "Input kosong ditolak" };
  }

  const angka = Number(teks);
  if (Number.isNaN(angka)) {
    return { valid: false, alasan: `"${input}" bukan angka` };
  }
  if (!Number.isInteger(angka)) {
    return { valid: false, alasan: `"${input}" merupakan angka pecahan` };
  }
  if (angka <= 0) {
    return { valid: false, alasan: `"${input}" harus lebih besar dari 0` };
  }

  return { valid: true, nilai: angka };
}

// Menambah item ke keranjang menggunakan push setelah validasi kuantitas
function tambahKeKeranjang(keranjang, idProduk, kuantitasInput) {
  const produk = katalog.find((item) => item.id === idProduk && item.tersedia);
  if (!produk) {
    console.log(`[DITOLAK] Produk ${idProduk} tidak ditemukan atau tidak tersedia.`);
    return false;
  }

  const hasilValidasi = validasiKuantitas(kuantitasInput);
  if (!hasilValidasi.valid) {
    console.log(`[DITOLAK] Kuantitas untuk ${produk.nama} tidak valid: ${hasilValidasi.alasan}.`);
    return false;
  }

  keranjang.push({
    id: produk.id,
    nama: produk.nama,
    harga: produk.harga,
    kuantitas: hasilValidasi.nilai
  });
  return true;
}

// Menghapus item dari keranjang menggunakan splice
function hapusDariKeranjang(keranjang, idProduk) {
  const indeks = keranjang.findIndex((item) => item.id === idProduk);
  if (indeks !== -1) {
    keranjang.splice(indeks, 1);
    return true;
  }
  return false;
}

// Menghitung total baris (map), subtotal (reduce), diskon (percabangan + logika), dan mencetak struk (loop)
function prosesDanCetakStruk(judulSkenario, keranjang, isAnggota) {
  console.log(`\n=== ${judulSkenario} ===`);
  console.log(`Status Pembeli: ${isAnggota ? "Anggota" : "Nonanggota"}`);

  // map untuk menghitung total tiap baris
  const daftarBaris = keranjang.map((item) => ({
    nama: item.nama,
    kuantitas: item.kuantitas,
    harga: item.harga,
    totalBaris: item.harga * item.kuantitas
  }));

  // reduce untuk menghitung subtotal
  let subtotal = daftarBaris.reduce((akumulasi, baris) => akumulasi + baris.totalBaris, 0);

  // Percabangan dan operator logika: diskon 10% jika anggota DAN subtotal minimal Rp50.000
  let diskon = 0;
  if (isAnggota && subtotal >= 50000) {
    diskon = subtotal * 0.1;
  }

  let totalAkhir = subtotal - diskon;

  // Loop untuk mencetak struk
  for (let i = 0; i < daftarBaris.length; i++) {
    const baris = daftarBaris[i];
    console.log(
      `${i + 1}. ${baris.nama} x ${baris.kuantitas} (@ ${formatRupiah(baris.harga)}) = ${formatRupiah(baris.totalBaris)}`
    );
  }

  console.log(`Subtotal : ${formatRupiah(subtotal)}`);
  console.log(`Diskon   : ${formatRupiah(diskon)}`);
  console.log(`Total    : ${formatRupiah(totalAkhir)}`);
}

// Menampilkan produk yang tersedia menggunakan filter
console.log("=== Daftar Produk Tersedia ===");
const produkTersedia = katalog.filter((produk) => produk.tersedia);
for (const produk of produkTersedia) {
  console.log(`- [${produk.id}] ${produk.nama}: ${formatRupiah(produk.harga)}`);
}

// Keranjang contoh dengan variabel (let)
let keranjang = [];
tambahKeKeranjang(keranjang, "P01", "2"); // Roti 2
tambahKeKeranjang(keranjang, "P02", "1"); // Susu 1

// Skenario 1: Anggota, roti 2 dan susu 1 -> subtotal 55000, total 49500
let statusAnggota = true;
prosesDanCetakStruk("Skenario 1: Anggota (Roti 2, Susu 1)", keranjang, statusAnggota);

// Skenario 2: Nonanggota dengan keranjang sama -> total 55000
statusAnggota = false;
prosesDanCetakStruk("Skenario 2: Nonanggota (Roti 2, Susu 1)", keranjang, statusAnggota);

// Skenario 3: Hapus susu (splice) -> total 40000 tanpa diskon (meski anggota)
hapusDariKeranjang(keranjang, "P02");
statusAnggota = true;
prosesDanCetakStruk("Skenario 3: Hapus Susu (Anggota, hanya Roti 2)", keranjang, statusAnggota);

// Skenario 4: Uji input kuantitas tidak valid: kosong, abc, 0, -1, 1.5
console.log("\n=== Skenario 4: Uji Validasi Kuantitas Tidak Valid ===");
const inputTidakValid = ["", "abc", "0", "-1", "1.5"];
for (const uji of inputTidakValid) {
  tambahKeKeranjang(keranjang, "P01", uji);
}
