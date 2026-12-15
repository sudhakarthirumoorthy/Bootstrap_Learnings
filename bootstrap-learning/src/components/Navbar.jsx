import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark p-3">

      <h3 className="text-white">Sudhakar</h3>

      <div className="nav nav-pills">

        <NavLink to="/" className="nav-link" end>
          Home
        </NavLink>

        <NavLink to="/about" className="nav-link">
          About
        </NavLink>

        <NavLink to="/services" className="nav-link">
          Services
        </NavLink>

        <NavLink to="/contact" className="nav-link">
          Contact
        </NavLink>

      </div>

    </nav>
  );
}

export default Navbar;
