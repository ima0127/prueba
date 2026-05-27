import React from 'react';
import './navBar.css';

function NavBar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="logo">
          <h1>Ismael<b className="ticket">PS</b></h1>
        </div>
          <ul>
            <li><a className="link" href="#inicio">Inicio</a></li>
            <li><a className="link" href="#Blog">Blog</a></li>
            <li><a className="link" href="#Habilidades">Habilidades</a></li>
            <li><a className="link" href="#contacto">Contacto</a></li>
          </ul>
      </div>
    </nav>
  );
}
export default NavBar;
