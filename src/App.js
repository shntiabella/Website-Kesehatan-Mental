import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Consultation from "./pages/Consultation";
import HealthCheck from "./pages/HealthCheck";
import Tips from "./pages/Tips";
import History from "./pages/History";

function App() {
  return (
    <Router basename="/Website-Kesehatan-Mental">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/consultation" element={<Consultation />} />
        <Route path="/healthcheck" element={<HealthCheck />} />
        <Route path="/tips" element={<Tips />} />
        <Route path="/history" element={<History />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;