import { NavLink } from "react-router-dom";

function Navbar({ darkMode, setDarkMode }) {
  return (
    <nav className="navbar">
      <h2>My Portfolio</h2>

      <div className="nav-links">
  <NavLink to="/">Home</NavLink>
  <NavLink to="/projects">Projects</NavLink>
  <NavLink to="/about">About</NavLink>
  <NavLink to="/contact">Contact</NavLink>

  <button onClick={() => setDarkMode(!darkMode)}>
    {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
  </button>
</div>
    </nav>
  );
}

export default Navbar;