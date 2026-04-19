import { useEffect, useState } from "react";

function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const savedData = localStorage.getItem("quizHistory");

    if (savedData) {
      setHistory(JSON.parse(savedData).reverse());
    }
  }, []);

  const handleDeleteAll = () => {
    localStorage.removeItem("quizHistory");
    setHistory([]);
  };

  return (
    <div className="page-container">
      <h1>Riwayat Health Check</h1>

      <p className="page-intro">
        Berikut adalah riwayat hasil kuis kesehatan mental yang pernah Anda lakukan.
      </p>

      {history.length > 0 && (
        <div style={{ marginBottom: "20px", textAlign: "center" }}>
          <button className="action-btn" onClick={handleDeleteAll}>
            Hapus Semua Riwayat
          </button>
        </div>
      )}

      {history.length === 0 ? (
        <section className="content-box">
          <p style={{ textAlign: "center" }}>
            Belum ada riwayat kuis. Silakan lakukan Health Check terlebih dahulu.
          </p>
        </section>
      ) : (
        <div className="doctor-grid">
          {history.map((item) => (
            <div className="doctor-card" key={item.id}>
              <h3>{item.date}</h3>

              <p>
                <strong>Skor:</strong> {item.score}
              </p>

              <p>
                <strong>Diagnosa:</strong> {item.diagnosis}
              </p>

              <p>
                <strong>Rekomendasi:</strong> {item.specialist}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default History;