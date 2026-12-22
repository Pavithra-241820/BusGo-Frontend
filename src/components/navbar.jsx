
import { Link } from "react-router-dom";
import "./navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <span>✦</span> BusGo
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/search">Search Buses</Link>
        <Link to="/bookings">My Bookings</Link>
      </div>

      <div className="nav-buttons">
        <Link to="/login" className="login-btn">
          Login
        </Link>
        <Link to="/register" className="register-btn">
          Sign Up
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
