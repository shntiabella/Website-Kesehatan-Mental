import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-text">
          <h1>Care for Life, Care with MediCare</h1>
          <p>
            Platform kesehatan mental modern untuk konsultasi dokter, pemeriksaan kesehatan mental,
            dan informasi hidup sehat dalam satu tempat.
          </p>

          <div className="hero-buttons">
            <Link to="/consultation" className="btn-primary">
              Konsultasi Sekarang
            </Link>

            <Link to="/HealthCheck" className="btn-outline">
              Cek Kesehatan
            </Link>
          </div>
        </div>
      </section>

      <section className="about-preview">
        <div className="about-text">
          <h2>Tentang MediCare</h2>
          <p>
            MediCare hadir untuk membantu masyarakat mendapatkan layanan kesehatan mental
            yang lebih cepat, mudah, dan nyaman.
          </p>
          <ul>
            <li>Dokter terpercaya dan profesional</li>
            <li>Layanan kesehatan yang mudah diakses</li>
            <li>Informasi kesehatan yang bermanfaat</li>
          </ul>
        </div>
      </section>

      <section className="services-preview">
        <h2>Layanan Unggulan Kami</h2>
        <div className="card-grid">
          <div className="service-card">
            <h3>Consultation</h3>
            <p>Konsultasi online dengan dokter terpercaya kapan saja.</p>
          </div>

          <div className="service-card">
            <h3>Health Check</h3>
            <p>Cek hasil pemeriksaan dan pantau kondisi kesehatan Anda.</p>
          </div>

          <div className="service-card">
            <h3>Healthy Tips</h3>
            <p>Dapatkan tips hidup sehat yang praktis setiap hari.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;