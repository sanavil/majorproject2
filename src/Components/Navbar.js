import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

       {/* Logo */}
      <div className="logo">
    <span>MSITM</span>
    <small>Degree College</small>
</div>
      {/* Menu */}
      <ul className="menu">

        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/aboutus">About</Link>
        </li>

        <li>
          <Link to="/events">Events</Link>
        </li>

        <li>
          <Link to="/gallery">Gallery</Link>
        </li>

        <li>
          <Link to="/notices">Notices</Link>
        </li>

        <li>
          <Link to="/contact">Contact</Link>
        </li>

      </ul>

      {/* Login */}
      <div className="login">
        <Link to="/login">Login</Link>
      </div>

    </nav>
  );
}

export default Navbar;