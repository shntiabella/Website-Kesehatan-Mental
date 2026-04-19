import { useLocation, Link } from "react-router-dom";

function Tips() {
  const location = useLocation();
  const level = location.state?.level || "";
  const diagnosis = location.state?.diagnosis || "";

  const getTipsByLevel = () => {
    if (level === "baik") {
      return {
        title: "Tips untuk Menjaga Kondisi Mental Tetap Stabil",
        tips: [
          "Pertahankan pola tidur yang cukup setiap hari.",
          "Lakukan olahraga ringan atau jalan kaki secara rutin.",
          "Luangkan waktu untuk aktivitas yang Anda sukai.",
          "Jaga komunikasi yang sehat dengan keluarga dan teman.",
          "Kelola waktu kerja dan istirahat dengan seimbang."
        ]
      };
    }

    if (level === "ringan") {
      return {
        title: "Tips untuk Mengatasi Stres Ringan",
        tips: [
          "Coba latihan pernapasan atau meditasi singkat setiap hari.",
          "Kurangi beban pikiran dengan membuat daftar prioritas kegiatan.",
          "Beristirahatlah saat merasa lelah atau kewalahan.",
          "Batasi paparan hal-hal yang memicu stres berlebihan.",
          "Ceritakan perasaan Anda kepada orang yang dipercaya."
        ]
      };
    }

    if (level === "sedang") {
      return {
        title: "Tips untuk Mengatasi Stres Sedang",
        tips: [
          "Susun ulang rutinitas harian agar lebih teratur dan seimbang.",
          "Kurangi aktivitas yang terlalu melelahkan secara mental.",
          "Luangkan waktu untuk relaksasi dan istirahat yang cukup.",
          "Jangan ragu meminta bantuan dari keluarga atau teman dekat.",
          "Pertimbangkan untuk berkonsultasi dengan psikolog atau tenaga profesional."
        ]
      };
    }

    if (level === "berat") {
      return {
        title: "Tips untuk Kondisi yang Membutuhkan Perhatian Lebih",
        tips: [
          "Segera cari bantuan profesional untuk mendapatkan penanganan yang tepat.",
          "Jangan memendam masalah sendirian terlalu lama.",
          "Hindari tekanan atau aktivitas yang semakin memperburuk kondisi emosional Anda.",
          "Mintalah dukungan dari keluarga atau orang terdekat.",
          "Fokus pada keselamatan dan kenyamanan diri terlebih dahulu."
        ]
      };
    }

    return {
      title: "Tips Kesehatan Mental Umum",
      tips: [
        "Jaga pola hidup sehat setiap hari.",
        "Istirahat yang cukup dan teratur.",
        "Kelola stres dengan baik.",
        "Luangkan waktu untuk hal-hal positif.",
        "Bangun hubungan sosial yang sehat."
      ]
    };
  };

  const result = getTipsByLevel();

  return (
    <div className="page-container">
      <h1>Healthy Tips</h1>
      <p className="page-intro">
        Berikut beberapa saran dan rekomendasi berdasarkan hasil health check Anda.
      </p>

      {diagnosis && (
        <section className="content-box">
          <h2>Diagnosa Awal Anda</h2>
          <p>{diagnosis}</p>
        </section>
      )}

      <section className="content-box">
        <h2>{result.title}</h2>
        <ul className="tips-list">
          {result.tips.map((tip, index) => (
            <li key={index}>{tip}</li>
          ))}
        </ul>
      </section>

      <section className="content-box tips-navigation">
        <Link to="/healthcheck" className="tips-link-btn">
          Kembali ke Health Check
        </Link>
      </section>
    </div>
  );
}

export default Tips;