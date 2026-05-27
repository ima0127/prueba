import { useState, useEffect } from 'react';
import './cover.css';
function Cover() {
  return (
    <section className="containerCover" id="inicio">
      <div className="cover-overlay"></div>
        <div className="cover-container">
            <div className="infoCover">
            <h1>Hola Mundo</h1>
            <p>Ismael Peralta Solano</p>
            <p>Desarrollador Web</p>
        </div>
      </div>
    </section>
  );
}

export default Cover;

