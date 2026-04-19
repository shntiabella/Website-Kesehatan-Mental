import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">MediCare</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About Us</Link>
        <Link to="/consultation">Consultation</Link>
        <Link to="/healthcheck">Health Check</Link>
        <Link to="/tips">Healthy Tips</Link>
        <Link to="/history">History</Link>
      </div>
    </nav>
  );
}

export default Navbar;