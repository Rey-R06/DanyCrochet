import { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <nav className="navbar-container">
        <img src="/img/logo/logo.png" alt="Logo Dany Crochet" />

        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li onClick={handleLinkClick}>Inicio</li>
          <li onClick={handleLinkClick}>Productos</li>
          <li onClick={handleLinkClick}>Galería</li>
          <li onClick={handleLinkClick}>Contacto</li>
        </ul>

        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menú"
        >
          ☰
        </button>
      </nav>
    </header>
  );
}

export default Navbar;
