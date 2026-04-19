import { useState } from "react";

function Consultation() {
  const adminNumber = "6285366861536";

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");

  const doctors = [
    {
      id: 1,
      image: `${process.env.PUBLIC_URL}/images/Ahsan.jpeg`,
      name: "dr. Ahsan Nurfauzi, Sp,Kj",
      specialty: "Psikiater",
      schedule: "Senin - Jumat (08.00 - 14.00)"
    },
    {
      id: 2,
      image: `${process.env.PUBLIC_URL}/images/Alfariz.jpeg`,
      name: "dr. Muhammad Alfariz, Sp,Kj",
      specialty: "Psikiater",
      schedule: "Senin - Sabtu (09.00 - 15.00)"
    },
    {
      id: 3,
      image: `${process.env.PUBLIC_URL}/images/Azka.jpeg`,
      name: "Azka Fathiya, M.Psi., Psikolog",
      specialty: "Psikolog Klinis",
      schedule: "Selasa - Jumat (10.00 - 16.00)"
    },
    {
      id: 4,
      image: `${process.env.PUBLIC_URL}/images/Leksa.jpeg`,
      name: "Leksa Alfiora, M.Psi., Psikolog",
      specialty: "Psikolog Klinis Dewasa",
      schedule: "Senin - Kamis (08.00 - 13.00)"
    },
    {
      id: 5,
      image: `${process.env.PUBLIC_URL}/images/Rafi.jpeg`,
      name: "Rafi Pratama, M.Psi., Psikolog",
      specialty: "Psikolog Umum",
      schedule: "Senin - Jumat (07.00 - 12.00)"
    },
    {
      id: 6,
      image: `${process.env.PUBLIC_URL}/images/Sisi.jpeg`,
      name: "dr. Sisi Pricilia, Sp,Kj",
      specialty: "Psikiater",
      schedule: "Senin - Sabtu (10.00 - 16.00)"
    },
    {
      id: 7,
      image: `${process.env.PUBLIC_URL}/images/Tamara.jpeg`,
      name: "dr. Tamara Laila, Sp,Kj",
      specialty: "Psikiater",
      schedule: "Selasa - Minggu (09.00 - 14.00)"
    },
    {
      id: 8,
      image: `${process.env.PUBLIC_URL}/images/Kevin.jpeg`,
      name: "dr. Kevin Revano",
      specialty: "Psikolog Umum",
      schedule: "Senin - Jumat (13.00 - 19.00)"
    },
    {
      id: 9,
      image: `${process.env.PUBLIC_URL}/images/Andir.png`,
      name: "dr. Andir Pradana put, Sp,Kj",
      specialty: "Psikolog Klinis Dewasa",
      schedule: "Senin - Kamis (08.00 - 12.00)"
    },
    {
      id: 10,
      image: `${process.env.PUBLIC_URL}/images/Paisal.png`,
      name: "Faisal Ar-Rahman, M.Psi., Psikolog",
      specialty: "Konselor Kesehatan Mental",
      schedule: "Senin - Minggu (10.00 - 17.00)"
    }, {
      id: 11,
      image: `${process.env.PUBLIC_URL}/images/dzaki.png`,
      name: "Sulthon Dzaki, M.Psi., Psikolog",
      specialty: "Konselor Kesehatan Mental",
      schedule: "Senin - Jumat (08.00 - 17.00)"
    },
    {
      id: 12,
      image: `${process.env.PUBLIC_URL}/images/kadafi.png`,
      name: "Kadafi Naufala M.Psi., Psikolog",
      specialty: "Psikolog Klinis",
      schedule: "Senin - Minggu (10.00 - 17.00)"
    }
  ];

  // FILTER + SEARCH
  const filteredDoctors = doctors.filter((doctor) => {
    const matchName = doctor.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchSpecialty =
      filter === "" || doctor.specialty === filter;

    return matchName && matchSpecialty;
  });

  return (
    <div className="page-container">
      <h1>Consultation</h1>

      <p className="page-intro">
        MediCare menyediakan layanan konsultasi kesehatan mental dengan tenaga profesional.
        Pilih dokter sesuai kebutuhan Anda.
      </p>

      <section className="content-box">
        <h2>Dokter yang Tersedia</h2>

        {/* SEARCH + FILTER */}
        <div style={{ display: "flex", gap: "10px", marginBottom: "20px", flexWrap: "wrap" }}>
          <input
            type="text"
            placeholder="Cari dokter..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              padding: "10px",
              borderRadius: "10px",
              border: "1px solid #ccc",
              flex: "1"
            }}
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            style={{
              padding: "10px",
              borderRadius: "10px",
              border: "1px solid #ccc"
            }}
          >
            <option value="">Semua</option>
            <option value="Psikiater">Psikiater</option>
            <option value="Psikolog Klinis">Psikolog Klinis</option>
            <option value="Psikolog Klinis Dewasa">Psikolog Klinis Dewasa</option>
            <option value="Psikolog Umum">Psikolog Umum</option>
            <option value="Konselor Kesehatan Mental">Konselor</option>
          </select>
        </div>

        {/* EMPTY STATE */}
        {filteredDoctors.length === 0 ? (
          <div style={{ textAlign: "center", marginTop: "30px" }}>
            <h3>Tidak ada dokter ditemukan</h3>
            <p>Coba gunakan kata kunci lain atau ubah filter.</p>
          </div>
        ) : (
          <div className="doctor-grid">
            {filteredDoctors.map((doctor) => (
              <div className="doctor-card" key={doctor.id}>
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="doctor-image"
                />

                <h3>{doctor.name}</h3>

                <p>
                  <strong>Spesialis:</strong> {doctor.specialty}
                </p>

                <p>
                  <strong>Jadwal Shift:</strong> {doctor.schedule}
                </p>

                <a
                  href={`https://wa.me/${adminNumber}?text=Halo admin MediCare, saya ingin konsultasi dengan ${doctor.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button>Hubungi Admin</button>
                </a>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Consultation;