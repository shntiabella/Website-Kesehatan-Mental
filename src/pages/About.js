function About() {
  return (
    <div className="page-container">
      <h1>Tentang Kami</h1>

      <p className="page-intro" style={{ maxWidth: "700px", margin: "0 auto 30px", textAlign: "center" }}>
        Kami adalah tim mahasiswa yang mengembangkan MediCare sebagai platform layanan kesehatan mental
        yang modern, mudah diakses, dan informatif. Website ini dibuat untuk membantu pengguna memahami
        kondisi kesehatan mental mereka serta mendapatkan rekomendasi yang tepat secara sederhana.
      </p>

      <p style={{ textAlign: "center", fontStyle: "italic", marginBottom: "40px", color: "#555" }}>
        "MediCare hadir untuk membantu Anda memahami kesehatan mental dengan lebih mudah."
      </p>

      {/* CARD ANGGOTA */}
      <div className="doctor-grid">

        <div className="doctor-card">
          <img src={`${process.env.PUBLIC_URL}/images/fadila.jpeg`} alt="Fadilla" className="doctor-image" />
          <h3>Fadilla Rizky Ramadani</h3>
          <p><strong>NPM:</strong> G1A024012</p>
          <p style={{ color: "#666" }}>Berfokus pada desain antarmuka yang nyaman digunakan</p>
        </div>

        <div className="doctor-card">
          <img src={`${process.env.PUBLIC_URL}/images/Bella.jpeg`} alt="Shintia" className="doctor-image" />
          <h3>Shintia Bella</h3>
          <p><strong>NPM:</strong> G1A024014</p>
          <p style={{ color: "#666" }}>Berperan dalam mengembangkan tampilan dan struktur website MediCare</p>
        </div>

        <div className="doctor-card">
          <img src={`${process.env.PUBLIC_URL}/images/fikri.jpeg`} alt="Fikri" className="doctor-image" />
          <h3>Fikri Pangah Wijaya</h3>
          <p><strong>NPM:</strong> G1A024042</p>
          <p style={{ color: "#666" }}>Mengembangkan fitur dan alur sistem agar aplikasi berjalan dengan baik</p>
        </div>

      </div>

      {/* BOX TUJUAN */}
      <section className="content-box" style={{ marginTop: "40px" }}>
        <h2 style={{ textAlign: "center" }}>Tujuan MediCare</h2>

        <p style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto" }}>
          MediCare bertujuan untuk memberikan solusi sederhana bagi masyarakat dalam memahami kondisi
          kesehatan mental mereka melalui fitur Health Check, konsultasi dengan tenaga profesional,
          serta penyediaan informasi kesehatan yang mudah dipahami.
        </p>
      </section>
    </div>
  );
}

export default About;