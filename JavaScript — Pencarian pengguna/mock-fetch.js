// Mock fetch yang meniru status HTTP dan payload endpoint pengguna
const dataPenggunaDummy = {
  1: { id: 1, name: "Benny Chandra Saputra", email: "benny.chandra@unama.ac.id" },
  2: { id: 2, name: "Siti Rahmawati", email: "siti.rahmawati@unama.ac.id" },
  3: { id: 3, name: "Andi Wijaya", email: "andi.wijaya@unama.ac.id" }
};

/**
 * Simulasi fungsi fetch(url) dengan dukungan mode gagal jaringan:
 * - Kirim flag `--offline` pada CLI atau set `MOCK_FAIL=1` untuk memicu reject jaringan.
 */
function mockFetch(url, options = {}) {
  const modeGagal = options.forceFail || process.env.MOCK_FAIL === "1";

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (modeGagal) {
        reject(new Error("Koneksi terputus (simulasi gangguan jaringan/offline)."));
        return;
      }

      const cocok = String(url).match(/\/users\/(\d+)$/);
      const id = cocok ? Number(cocok[1]) : null;
      const pengguna = id ? dataPenggunaDummy[id] : null;

      if (!pengguna) {
        resolve({
          ok: false,
          status: 404,
          statusText: "Not Found",
          json: async () => ({})
        });
        return;
      }

      resolve({
        ok: true,
        status: 200,
        statusText: "OK",
        json: async () => pengguna
      });
    }, 150);
  });
}

module.exports = { mockFetch };
