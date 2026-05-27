import React, { useState } from 'react';
import './navBar.css';

function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="logo">
          <h1>Ismael<b className="ticket">PS</b></h1>
        </div>

        <button
          className={`hamburger ${isMenuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          aria-label="Menu"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>

        <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <li><a className="link" href="#inicio" onClick={closeMenu}>Inicio</a></li>
          <li><a className="link" href="#info" onClick={closeMenu}>Blog</a></li>
          <li><a className="link" href="#habilidades" onClick={closeMenu}>Habilidades</a></li>
          <li><a className="link" href="#contacto" onClick={closeMenu}>Contacto</a></li>
        </ul>
      </div>
    </nav>
  );
}
export default NavBar;


