// Program Penghitung Tiket Workshop
// Materi: Function, Scope, Hoisting, Closure, dan this

// Function expression untuk memvalidasi jumlah tiket (harus bilangan bulat positif)
const validasiJumlah = function (jumlah) {
  return typeof jumlah === "number" && Number.isInteger(jumlah) && jumlah > 0;
};

// Arrow function untuk memformat ringkasan sisa kuota sesi
const formatRingkasan = (namaSesi, sisa) => `Ringkasan -> ${namaSesi}: sisa kuota ${sisa} tiket`;

// Function declaration untuk membuat sesi workshop dengan kuota di scope lokal (closure)
function buatSesi(namaSesi, kuotaAwal) {
  let sisaKuota = kuotaAwal;

  return {
    nama: namaSesi,

    // Method biasa menggunakan `this` untuk membaca nama sesi pada object
    bacaNamaSesi: function () {
      return this.nama;
    },

    pesan: function (jumlah) {
      const nama = this.bacaNamaSesi();

      if (!validasiJumlah(jumlah)) {
        console.log(`[DITOLAK] ${nama}: jumlah "${jumlah}" bukan bilangan bulat positif.`);
        return false;
      }

      if (jumlah > sisaKuota) {
        console.log(
          `[DITOLAK] ${nama}: permintaan ${jumlah} tiket melebihi sisa kuota (${sisaKuota}).`
        );
        return false;
      }

      sisaKuota -= jumlah;
      console.log(`[BERHASIL] ${nama}: memesan ${jumlah} tiket. Sisa kuota: ${sisaKuota}.`);
      return true;
    },

    lihatSisa: function () {
      return sisaKuota;
    }
  };
}

// ==========================================
// Pengujian Skenario 1, 2, dan 3
// ==========================================
const sesiA = buatSesi("Sesi A (HTML & CSS)", 5);
const sesiB = buatSesi("Sesi B (JavaScript)", 3);

console.log("=== Skenario 1: Buat A=5, B=3, pesan 2 tiket A ===");
sesiA.pesan(2);
console.log(formatRingkasan(sesiA.bacaNamaSesi(), sesiA.lihatSisa()));
console.log(formatRingkasan(sesiB.bacaNamaSesi(), sesiB.lihatSisa()));

console.log("\n=== Skenario 2: Pesan 4 tiket A (melebihi sisa) ===");
sesiA.pesan(4);
console.log(formatRingkasan(sesiA.bacaNamaSesi(), sesiA.lihatSisa()));

console.log("\n=== Skenario 3: Pesan 0 dan 1.5 ===");
sesiA.pesan(0);
sesiA.pesan(1.5);
console.log(formatRingkasan(sesiA.bacaNamaSesi(), sesiA.lihatSisa()));

// ==========================================
// Skenario 4: Demo Hoisting (Blok Terpisah)
// ==========================================
console.log("\n=== Skenario 4: Demo Hoisting ===");
{
  // Memanggil function declaration sebelum deklarasi (berhasil karena hoisted)
  console.log("Panggil function declaration sebelum definisi:", sapaHoisting());

  // Memanggil function expression dalam const sebelum definisi (memicu ReferenceError karena TDZ)
  try {
    console.log(ekspresiConst());
  } catch (error) {
    console.log(`Function expression const tertangani -> ${error.name}: ${error.message}`);
  }

  function sapaHoisting() {
    return "Berhasil dipanggil sebelum baris deklarasi!";
  }

  const ekspresiConst = function () {
    return "Ini tidak akan tercetak sebelum deklarasi.";
  };
}
