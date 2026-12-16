// Program Peminjaman Buku Perpustakaan
// Materi: Prototype dan OOP (Class, Inheritance, Private Field/Method, Static, Polymorphism)

class Buku {
  #dipinjam = false;

  constructor(kode, judul) {
    if (!Buku.validasiKode(kode)) {
      throw new Error(`Kode buku "${kode}" tidak valid. Gunakan format seperti BK-001.`);
    }
    this.kode = kode;
    this.judul = judul;
  }

  // Static method untuk memvalidasi format kode buku BK-001
  static validasiKode(kode) {
    return typeof kode === "string" && /^BK-\d{3}$/.test(kode);
  }

  // Private method untuk validasi perubahan status pinjam
  #validasiPerubahanStatus(inginMeminjam) {
    if (inginMeminjam && this.#dipinjam) {
      return {
        valid: false,
        pesan: `[DITOLAK] Buku "${this.judul}" (${this.kode}) sedang dipinjam (peminjaman ganda ditolak).`
      };
    }
    if (!inginMeminjam && !this.#dipinjam) {
      return {
        valid: false,
        pesan: `[DITOLAK] Buku "${this.judul}" (${this.kode}) belum dipinjam (status masih tersedia).`
      };
    }
    return { valid: true };
  }

  pinjam() {
    const cek = this.#validasiPerubahanStatus(true);
    if (!cek.valid) {
      console.log(cek.pesan);
      return false;
    }
    this.#dipinjam = true;
    console.log(
      `[BERHASIL] Buku "${this.judul}" (${this.kode}) dipinjam. Batas pinjam: ${this.batasHariPinjam()} hari.`
    );
    return true;
  }

  kembalikan() {
    const cek = this.#validasiPerubahanStatus(false);
    if (!cek.valid) {
      console.log(cek.pesan);
      return false;
    }
    this.#dipinjam = false;
    console.log(`[BERHASIL] Buku "${this.judul}" (${this.kode}) telah dikembalikan.`);
    return true;
  }

  batasHariPinjam() {
    return 0;
  }

  ringkasan() {
    const status = this.#dipinjam ? "Dipinjam" : "Tersedia";
    return `[${this.kode}] ${this.judul} | Batas Pinjam: ${this.batasHariPinjam()} hari | Status: ${status}`;
  }
}

class BukuFisik extends Buku {
  batasHariPinjam() {
    return 7;
  }
}

class BukuDigital extends Buku {
  batasHariPinjam() {
    return 3;
  }
}

// ==========================================
// Skenario 1: Validasi Kode Buku (Static Method)
// ==========================================
console.log("=== Skenario 1: Validasi Kode Buku ===");
console.log('Validasi "BK-001":', Buku.validasiKode("BK-001")); // true
console.log('Validasi "ABC":', Buku.validasiKode("ABC"));       // false

try {
  new BukuFisik("ABC", "Buku Kode Salah");
} catch (error) {
  console.log("[DITOLAK]", error.message);
}

const bukuFisik1 = new BukuFisik("BK-001", "Pemrograman Web Modern");
const bukuFisik2 = new BukuFisik("BK-002", "Struktur Data & Algoritma");
const bukuDigital1 = new BukuDigital("BK-003", "Panduan Tailwind CSS v4");

// Tampilkan ringkasan kedua jenis melalui pemanggilan method yang sama dari satu array
console.log("\n=== Ringkasan Koleksi (Polymorphism) ===");
const koleksi = [bukuFisik1, bukuFisik2, bukuDigital1];
for (const buku of koleksi) {
  console.log(buku.ringkasan());
}

// ==========================================
// Skenario 2: Kembalikan buku yang masih tersedia
// ==========================================
console.log("\n=== Skenario 2: Kembalikan Buku yang Tersedia ===");
bukuFisik1.kembalikan();

// ==========================================
// Skenario 3: Pinjam buku dua kali
// ==========================================
console.log("\n=== Skenario 3: Pinjam Buku Dua Kali ===");
bukuFisik1.pinjam();
bukuFisik1.pinjam();

// ==========================================
// Skenario 4: Kembalikan lalu pinjam lagi
// ==========================================
console.log("\n=== Skenario 4: Kembalikan Lalu Pinjam Lagi ===");
bukuFisik1.kembalikan();
bukuFisik1.pinjam();
bukuDigital1.pinjam();

console.log("\n=== Ringkasan Akhir Koleksi ===");
for (const buku of koleksi) {
  console.log(buku.ringkasan());
}

// ==========================================
// Skenario 5: Bukti Berbagi Referensi Method via Prototype
// ==========================================
console.log("\n=== Skenario 5: Referensi Method Prototype ===");
console.log(
  "bukuFisik1.pinjam === bukuFisik2.pinjam:",
  bukuFisik1.pinjam === bukuFisik2.pinjam
);
console.log(
  "bukuFisik1.ringkasan === bukuFisik2.ringkasan:",
  bukuFisik1.ringkasan === bukuFisik2.ringkasan
);
