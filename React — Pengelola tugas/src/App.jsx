import { useCallback, useMemo, useRef, useState } from "react";
import TaskItem from "./components/TaskItem.jsx";

function App() {
  const [daftarTugas, setDaftarTugas] = useState([]);
  const [judulInput, setJudulInput] = useState("");
  const [kataKunci, setKataKunci] = useState("");
  const inputJudulRef = useRef(null);
  const nextIdRef = useRef(1);

  const buatIdBaru = () => {
    const id = nextIdRef.current;
    nextIdRef.current += 1;
    return `tugas-${id}`;
  };

  const handleTambahTugas = (event) => {
    event.preventDefault();
    const judulBersih = judulInput.trim();
    if (!judulBersih) {
      inputJudulRef.current?.focus();
      return;
    }

    const idBaru = buatIdBaru();
    setDaftarTugas((prev) => [
      ...prev,
      { id: idBaru, judul: judulBersih, selesai: false }
    ]);
    setJudulInput("");
    inputJudulRef.current?.focus();
  };

  const handleTambahTigaContoh = () => {
    const contoh = [
      { id: buatIdBaru(), judul: "Pelajari DOM dan Event Listener", selesai: false },
      { id: buatIdBaru(), judul: "Latihan React Hooks (useMemo & useCallback)", selesai: false },
      { id: buatIdBaru(), judul: "Rapikan Layout Responsif CSS Grid", selesai: false }
    ];

    // Memanggil updater fungsional tiga kali dalam satu event dengan ID berbeda
    setDaftarTugas((prev) => [...prev, contoh[0]]);
    setDaftarTugas((prev) => [...prev, contoh[1]]);
    setDaftarTugas((prev) => [...prev, contoh[2]]);
  };

  const handleToggleSelesai = useCallback((idTarget) => {
    setDaftarTugas((prev) =>
      prev.map((tugas) =>
        tugas.id === idTarget ? { ...tugas, selesai: !tugas.selesai } : tugas
      )
    );
  }, []);

  const tugasTersaring = useMemo(() => {
    const query = kataKunci.trim().toLowerCase();
    if (!query) {
      return daftarTugas;
    }
    return daftarTugas.filter((tugas) =>
      tugas.judul.toLowerCase().includes(query)
    );
  }, [daftarTugas, kataKunci]);

  const jumlahAktif = useMemo(
    () => daftarTugas.filter((tugas) => !tugas.selesai).length,
    [daftarTugas]
  );

  return (
    <div className="app-shell">
      <header className="app-header">
        <span className="app-badge">React Hooks &amp; Rendering</span>
        <h1>Panel Pengelola Tugas Belajar</h1>
        <p>
          Kelola daftar tugas belajar dengan pencarian cepat, memoization, dan
          fokus otomatis.
        </p>
      </header>

      <main className="panel-card">
        <form className="task-form" onSubmit={handleTambahTugas}>
          <label htmlFor="judul-tugas" className="sr-only">
            Judul tugas baru
          </label>
          <input
            ref={inputJudulRef}
            id="judul-tugas"
            type="text"
            value={judulInput}
            onChange={(e) => setJudulInput(e.target.value)}
            placeholder="Tulis judul tugas belajar..."
          />
          <button type="submit" className="btn-primary">
            Tambah
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={handleTambahTigaContoh}
          >
            Tambah 3 contoh
          </button>
        </form>

        <div className="toolbar">
          <div className="search-box">
            <label htmlFor="cari-tugas" className="sr-only">
              Cari tugas
            </label>
            <input
              id="cari-tugas"
              type="search"
              value={kataKunci}
              onChange={(e) => setKataKunci(e.target.value)}
              placeholder="Cari tugas (contoh: DOM)..."
            />
          </div>
          <span className="counter-pill">
            Total: {daftarTugas.length} ({jumlahAktif} aktif)
          </span>
        </div>

        {/* Conditional rendering: 1. Daftar kosong, 2. Hasil pencarian kosong, 3. Daftar berisi item */}
        {daftarTugas.length === 0 ? (
          <p className="empty-state">
            Belum ada tugas. Tambahkan tugas baru atau klik &ldquo;Tambah 3 contoh&rdquo;.
          </p>
        ) : tugasTersaring.length === 0 ? (
          <p className="empty-state">
            Hasil pencarian tidak ditemukan untuk &ldquo;{kataKunci}&rdquo;.
          </p>
        ) : (
          <ul className="task-list">
            {tugasTersaring.map((tugas) => (
              <TaskItem
                key={tugas.id}
                tugas={tugas}
                onToggleSelesai={handleToggleSelesai}
              />
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}

export default App;
