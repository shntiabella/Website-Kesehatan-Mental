import { useState } from "react";
import { Link } from "react-router-dom";

function HealthCheck() {
  const questions = [
    {
      question: "Seberapa sering Anda merasa cemas atau gelisah?",
      options: [
        { text: "Jarang", score: 1 },
        { text: "Kadang-kadang", score: 2 },
        { text: "Sering", score: 3 },
        { text: "Hampir setiap hari", score: 4 }
      ]
    },
    {
      question: "Bagaimana kualitas tidur Anda akhir-akhir ini?",
      options: [
        { text: "Sangat baik", score: 1 },
        { text: "Cukup baik", score: 2 },
        { text: "Sering terganggu", score: 3 },
        { text: "Sangat buruk", score: 4 }
      ]
    },
    {
      question: "Apakah Anda merasa kehilangan minat pada aktivitas yang biasanya disukai?",
      options: [
        { text: "Tidak pernah", score: 1 },
        { text: "Kadang-kadang", score: 2 },
        { text: "Sering", score: 3 },
        { text: "Selalu", score: 4 }
      ]
    },
    {
      question: "Seberapa sering Anda merasa lelah tanpa alasan yang jelas?",
      options: [
        { text: "Jarang", score: 1 },
        { text: "Kadang-kadang", score: 2 },
        { text: "Sering", score: 3 },
        { text: "Sangat sering", score: 4 }
      ]
    },
    {
      question: "Bagaimana konsentrasi Anda saat bekerja atau belajar?",
      options: [
        { text: "Sangat fokus", score: 1 },
        { text: "Cukup fokus", score: 2 },
        { text: "Sering terganggu", score: 3 },
        { text: "Sangat sulit fokus", score: 4 }
      ]
    },
    {
      question: "Seberapa sering Anda merasa sedih atau kosong?",
      options: [
        { text: "Jarang", score: 1 },
        { text: "Kadang-kadang", score: 2 },
        { text: "Sering", score: 3 },
        { text: "Hampir setiap hari", score: 4 }
      ]
    },
    {
      question: "Apakah Anda merasa stres dengan aktivitas sehari-hari?",
      options: [
        { text: "Tidak sama sekali", score: 1 },
        { text: "Sedikit", score: 2 },
        { text: "Cukup stres", score: 3 },
        { text: "Sangat stres", score: 4 }
      ]
    },
    {
      question: "Bagaimana hubungan sosial Anda dengan orang lain akhir-akhir ini?",
      options: [
        { text: "Sangat baik", score: 1 },
        { text: "Baik", score: 2 },
        { text: "Kurang baik", score: 3 },
        { text: "Sangat buruk", score: 4 }
      ]
    },
    {
      question: "Seberapa sering Anda merasa tidak percaya diri?",
      options: [
        { text: "Jarang", score: 1 },
        { text: "Kadang-kadang", score: 2 },
        { text: "Sering", score: 3 },
        { text: "Sangat sering", score: 4 }
      ]
    },
    {
      question: "Apakah Anda merasa kewalahan dengan masalah hidup saat ini?",
      options: [
        { text: "Tidak pernah", score: 1 },
        { text: "Kadang-kadang", score: 2 },
        { text: "Sering", score: 3 },
        { text: "Selalu", score: 4 }
      ]
    }
  ];

  const [hasStarted, setHasStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const getResult = (score) => {
    if (score <= 15) {
      return {
        diagnosis: "Kondisi mental Anda tergolong baik dan relatif stabil.",
        specialist: "Psikolog Umum / Konselor Kesehatan Mental",
        level: "baik",
        colorClass: "result-good"
      };
    } else if (score <= 25) {
      return {
        diagnosis: "Anda menunjukkan tanda stres ringan.",
        specialist: "Psikolog Klinis",
        level: "ringan",
        colorClass: "result-light"
      };
    } else if (score <= 35) {
      return {
        diagnosis: "Anda menunjukkan tanda stres sedang.",
        specialist: "Psikolog Klinis Dewasa / Psikiater",
        level: "sedang",
        colorClass: "result-medium"
      };
    } else {
      return {
        diagnosis: "Anda menunjukkan tanda stres berat dan memerlukan perhatian lebih lanjut.",
        specialist: "Psikiater",
        level: "berat",
        colorClass: "result-heavy"
      };
    }
  };

  const saveResultToHistory = (score, resultData) => {
    const oldHistory = JSON.parse(localStorage.getItem("quizHistory")) || [];

    const newEntry = {
      id: Date.now(),
      date: new Date().toLocaleString(),
      score: score,
      diagnosis: resultData.diagnosis,
      specialist: resultData.specialist
    };

    const updatedHistory = [...oldHistory, newEntry];
    localStorage.setItem("quizHistory", JSON.stringify(updatedHistory));
  };

  const handleStartQuiz = () => {
    setHasStarted(true);
    setCurrentQuestion(0);
    setTotalScore(0);
    setShowResult(false);
  };

  const handleAnswer = (score) => {
    const newScore = totalScore + score;
    setTotalScore(newScore);

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const finalResult = getResult(newScore);
      saveResultToHistory(newScore, finalResult);
      setShowResult(true);
    }
  };

  const handleRestart = () => {
    setHasStarted(false);
    setCurrentQuestion(0);
    setTotalScore(0);
    setShowResult(false);
  };

  const progressPercent =
    hasStarted && !showResult
      ? ((currentQuestion + 1) / questions.length) * 100
      : 0;

  const result = getResult(totalScore);

  return (
    <div className="page-container">
      <h1>Health Check</h1>
      <p className="page-intro">
        Kuis ini dirancang untuk membantu Anda mengenali kondisi kesehatan mental
        secara umum melalui beberapa pertanyaan sederhana. Hasil yang ditampilkan
        berupa gambaran awal mengenai kondisi emosional Anda dan rekomendasi
        dokter spesialis yang sesuai.
      </p>

      {!hasStarted ? (
        <section className="content-box quiz-intro-box">
          <h2>Tujuan Kuis</h2>
          <p>
            Health Check ini bertujuan untuk memberikan evaluasi awal terkait
            tingkat stres dan kondisi emosional yang mungkin sedang Anda alami.
            Jawablah setiap pertanyaan dengan jujur agar hasil yang ditampilkan
            lebih relevan.
          </p>
          <p>
            Perlu diingat bahwa hasil kuis ini bukan diagnosis medis resmi,
            melainkan hanya skrining awal untuk membantu Anda memahami kondisi
            diri dan menentukan langkah selanjutnya.
          </p>

          <div className="start-quiz-wrapper">
            <button
              type="button"
              className="action-btn start-btn"
              onClick={handleStartQuiz}
            >
              Mulai Kuis
            </button>
          </div>
        </section>
      ) : !showResult ? (
        <section className="content-box quiz-box">
          <div className="quiz-progress">
            <div
              className="quiz-progress-bar"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>

          <p className="question-number">
            Pertanyaan {currentQuestion + 1} dari {questions.length}
          </p>

          <h2 className="quiz-question">
            {questions[currentQuestion].question}
          </h2>

          <div className="quiz-options">
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                className="quiz-option-btn"
                onClick={() => handleAnswer(option.score)}
              >
                {option.text}
              </button>
            ))}
          </div>
        </section>
      ) : (
        <section className={`content-box quiz-result ${result.colorClass}`}>
          <h2>Hasil Health Check</h2>

          <p>
            <strong>Total Skor:</strong> {totalScore}
          </p>

          <p>
            <strong>Diagnosa Awal:</strong> {result.diagnosis}
          </p>

          <p>
            <strong>Rekomendasi Dokter:</strong> {result.specialist}
          </p>

          <div className="warning-box">
            <h3>Peringatan</h3>
            <p>
              Hasil ini hanyalah <strong>diagnosa awal</strong> dan bukan
              diagnosis medis resmi. Untuk penanganan lebih lanjut, silakan
              konsultasi dengan tenaga profesional.
            </p>
          </div>

          <div className="result-actions">
            <button
              type="button"
              className="action-btn restart-btn"
              onClick={handleRestart}
            >
              Ulangi Kuis
            </button>

            <Link
              to="/tips"
              state={{ level: result.level, diagnosis: result.diagnosis }}
              className="action-btn tips-link-btn"
            >
              Baca Healthy Tips
            </Link>

            <Link to="/history" className="action-btn history-btn">
              Lihat Riwayat
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}

export default HealthCheck;