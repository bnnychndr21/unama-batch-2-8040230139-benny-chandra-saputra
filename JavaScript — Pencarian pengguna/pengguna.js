// Program Pencarian Pengguna — JavaScript Asynchronous
// Cara menjalankan:
//   node pengguna.js 1
//   node pengguna.js 9999
//   node pengguna.js abc
//   node pengguna.js 1 --offline   (atau MOCK_FAIL=1 node pengguna.js 1)

const { mockFetch } = require("./mock-fetch");

// ==================================================
// 1. Demo Callback dengan setTimeout (Urutan Eksekusi)
// ==================================================
function demoCallback() {
  return new Promise((resolve) => {
    console.log("=== Demo 1: Callback & setTimeout ===");
    console.log("1. Mulai antrean callback (sinkron)");

    setTimeout(() => {
      console.log("3. Callback setTimeout dijalankan setelah jeda (asinkron)");
      resolve();
    }, 80);

    console.log("2. Kode setelah setTimeout berjalan lebih dulu (sinkron)");
  });
}

// ==================================================
// 2. Demo Promise (.then, .catch, .finally)
// ==================================================
function cekKoneksiPromise(berhasil) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (berhasil) {
        resolve("Promise resolve: layanan pengguna siap.");
      } else {
        reject(new Error("Promise reject: layanan sedang sibuk."));
      }
    }, 60);
  });
}

function demoPromise() {
  console.log("\n=== Demo 2: Promise (.then, .catch, .finally) ===");

  return cekKoneksiPromise(true)
    .then((pesan) => {
      console.log("[Sukses]", pesan);
      return cekKoneksiPromise(false);
    })
    .catch((err) => {
      console.log("[Tertangkap di .catch]", err.message);
    })
    .finally(() => {
      console.log("[.finally] Demo Promise selesai.");
    });
}

// ==================================================
// 3. Alur Pencarian Pengguna Utama (async/await + fetch)
// ==================================================
function validasiId(argumen) {
  if (argumen === undefined || String(argumen).trim() === "") {
    return { valid: false, pesan: "ID pengguna wajib diisi (contoh: node pengguna.js 1)." };
  }
  const angka = Number(String(argumen).trim());
  if (!Number.isInteger(angka) || angka <= 0) {
    return {
      valid: false,
      pesan: `Input "${argumen}" tidak valid. ID harus berupa bilangan bulat positif.`
    };
  }
  return { valid: true, id: angka };
}

async function cariPengguna(argumenId, offlineMode) {
  console.log("\n=== Pencarian Pengguna (async/await) ===");
  const hasilValidasi = validasiId(argumenId);

  if (!hasilValidasi.valid) {
    console.log(`[INPUT TIDAK VALID] ${hasilValidasi.pesan}`);
    return;
  }

  const endpoint = `https://jsonplaceholder.typicode.com/users/${hasilValidasi.id}`;
  const gunakanFetchAsli = process.env.USE_REAL_FETCH === "1";
  const fetcher = gunakanFetchAsli ? fetch : mockFetch;

  try {
    const response = await fetcher(endpoint, { forceFail: offlineMode });

    if (!response.ok) {
      if (response.status === 404) {
        console.log(`[404] Pengguna dengan ID ${hasilValidasi.id} tidak ditemukan.`);
        return;
      }
      throw new Error(`HTTP error ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    console.log(`ID    : ${data.id}`);
    console.log(`Nama  : ${data.name}`);
    console.log(`Email : ${data.email}`);
  } catch (error) {
    console.log(`[GANGGUAN REQUEST] Terjadi kesalahan jaringan/request: ${error.message}`);
  } finally {
    console.log("[SELESAI] Proses pencarian pengguna telah selesai.");
  }
}

async function main() {
  const argumenId = process.argv[2];
  const offlineMode = process.argv.includes("--offline");

  await demoCallback();
  await demoPromise();
  await cariPengguna(argumenId, offlineMode);
}

main();
