import { useEffect, useState } from "react";
import CustomButton from "./CustomButton.jsx";

function SessionTimer() {
  const [detik, setDetik] = useState(0);
  const [aktif, setAktif] = useState(false);

  useEffect(() => {
    if (!aktif) {
      return undefined;
    }

    const intervalId = setInterval(() => {
      setDetik((prev) => prev + 1);
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, [aktif]);

  const handleMulai = () => {
    setAktif(true);
  };

  const handleJeda = () => {
    setAktif(false);
  };

  const handleReset = () => {
    setAktif(false);
    setDetik(0);
  };

  return (
    <section className="timer-card" aria-label="Penghitung waktu sesi">
      <div className="timer-card__header">
        <h2>Penghitung Waktu Sesi</h2>
        <span className={`timer-status ${aktif ? "timer-status--aktif" : ""}`}>
          {aktif ? "Berjalan" : "Berhenti"}
        </span>
      </div>

      <p className="timer-display" data-testid="timer-display">
        {detik} detik
      </p>

      <div className="timer-actions">
        <CustomButton variant="primary" onClick={handleMulai} disabled={aktif}>
          Mulai
        </CustomButton>
        <CustomButton variant="secondary" onClick={handleJeda} disabled={!aktif}>
          Jeda
        </CustomButton>
        <CustomButton variant="danger" onClick={handleReset}>
          Reset
        </CustomButton>
      </div>
    </section>
  );
}

export default SessionTimer;
