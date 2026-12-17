import { useState } from "react";
import GreetingBanner from "./components/GreetingBanner.jsx";
import MentorCard from "./components/MentorCard.jsx";
import CustomButton from "./components/CustomButton.jsx";
import SessionTimer from "./components/SessionTimer.jsx";

const daftarMentor = [
  {
    id: 1,
    nama: "Dicky Pratama, M.Kom.",
    keahlian: "Frontend Engineering & React Architecture",
    sesi: "Sesi Pagi • 09.00 WIB",
    badge: "Lead Mentor",
    className: "mentor-card--biru",
    style: { borderTop: "4px solid #2563eb" }
  },
  {
    id: 2,
    nama: "Siti Rahmawati, S.Kom.",
    keahlian: "UI Systems, Accessibility & Tailwind CSS",
    sesi: "Sesi Siang • 13.30 WIB",
    badge: "Co-Mentor",
    className: "mentor-card--emerald",
    style: { borderTop: "4px solid #059669" }
  }
];

function App() {
  const [tampilkanTimer, setTampilkanTimer] = useState(true);

  return (
    <div className="app-shell">
      <GreetingBanner namaPeserta="Benny Chandra Saputra" />

      <main className="app-main">
        <section aria-label="Daftar mentor sesi">
          <div className="section-heading">
            <h2>Mentor Bertugas</h2>
          </div>
          <div className="mentor-grid">
            {daftarMentor.map((mentor) => (
              <MentorCard
                key={mentor.id}
                nama={mentor.nama}
                keahlian={mentor.keahlian}
                sesi={mentor.sesi}
                badge={mentor.badge}
                className={mentor.className}
                style={mentor.style}
              />
            ))}
          </div>
        </section>

        <section className="timer-section" aria-label="Kontrol visibilitas timer">
          <div className="timer-toggle-bar">
            <CustomButton
              variant="outline"
              onClick={() => setTampilkanTimer((prev) => !prev)}
            >
              {tampilkanTimer ? "Sembunyikan Timer" : "Tampilkan Timer"}
            </CustomButton>
          </div>

          {tampilkanTimer && <SessionTimer />}
        </section>
      </main>
    </div>
  );
}

export default App;
