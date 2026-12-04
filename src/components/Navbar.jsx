import { NavLink } from "react-router-dom";
function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">

        {/* Application logo and name */}
        <NavLink to="/" className="logo">
          <span>☀</span> SkyCast
        </NavLink>

        {/* Navigation links */}
        <div className="nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>

          <NavLink to="/about">
            About
          </NavLink>

          <NavLink to="/contact">
            Contact
          </NavLink>
        </div>

      </div>
    </nav>
  );
}
export default Navbar;
