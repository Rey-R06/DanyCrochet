import { useState } from "react";
import { Link } from "react-router-dom";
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
          <Link to="/"><li onClick={handleLinkClick}>Inicio</li></Link>
          <Link to="/productos"><li onClick={handleLinkClick}>Productos</li></Link>
          <Link to="/galeria"><li onClick={handleLinkClick}>Galería</li></Link>
          <Link to="/contacto"><li onClick={handleLinkClick}>Contacto</li></Link>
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
