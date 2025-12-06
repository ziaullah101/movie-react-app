import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  // Initialize dark mode from localStorage, default to true if not set
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("darkMode");
    return saved !== null ? JSON.parse(saved) : true;
  });
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMode = () => {
    setDarkMode(prev => !prev);
  };

  // Apply dark mode class and save to localStorage whenever darkMode changes
  useEffect(() => {
    document.body.className = darkMode ? "dark-mode" : "light-mode";
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  // Close menu when clicking outside
  const handleMenuClose = () => setMenuOpen(false);

  return (
    <>
      <nav className="navbar">
        {/* LEFT LOGO */}
        <h2 className="logo">🎬 Movie Explorer</h2>

        {/* DESKTOP LINKS */}
        <div className="nav-desktop">
          <Link to="/">Home</Link>
          <Link to="/trending">Trending</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/login">Login</Link>
          <Link to="/about">About</Link>
          <button className="mode-btn" onClick={toggleMode}>
            {darkMode ? "🌙" : "🌞"}
          </button>
        </div>

        {/* RIGHT HAMBURGER ICON */}
        <button className="hamburger" onClick={() => setMenuOpen(true)}>
          ☰
        </button>
      </nav>

      {/* LEFT SLIDE MENU */}
      <div className={`sidebar ${menuOpen ? "open" : ""}`}>
        <button className="close-btn" onClick={handleMenuClose}>×</button>

        <Link to="/" onClick={handleMenuClose}>Home</Link>
        <Link to="/trending" onClick={handleMenuClose}>Trending</Link>
        <Link to="/categories" onClick={handleMenuClose}>Categories</Link>
        <Link to="/login" onClick={handleMenuClose}>Login</Link>
        <Link to="/about" onClick={handleMenuClose}>About</Link>

        <button className="mode-btn" onClick={toggleMode}>
          {darkMode ? "🌙" : "🌞"}
        </button>
      </div>

      {menuOpen && <div className="overlay" onClick={handleMenuClose} />}
    </>
  );
}