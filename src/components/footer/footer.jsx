import './footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Ismael Peralta</h3>
          <p>Desarrollador Web | React | JavaScript</p>
          <div className="social-links">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <i className="fab fa-github"></i>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://mail.google.com/mail/?view=cm&to=IsmaelPeralta0127@gmail.com" target="_blank" rel="noopener noreferrer" aria-label="Email">
              <i className="fas fa-envelope"></i>
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h4>Navegación</h4>
          <ul>
            <li><a href="#inicio">Inicio</a></li>
            <li><a href="#info">Blog</a></li>
            <li><a href="#habilidades">Habilidades</a></li>
            <li><a href="#contacto">Contacto</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Tecnologías</h4>
          <ul>
            <li><a href="https://developer.mozilla.org/en-US/docs/Web/HTML" target="_blank" rel="noopener noreferrer"><i className="fab fa-html5"></i> HTML5</a></li>
            <li><a href="https://developer.mozilla.org/en-US/docs/Web/CSS" target="_blank" rel="noopener noreferrer"><i className="fab fa-css3-alt"></i> CSS3</a></li>
            <li><a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank" rel="noopener noreferrer"><i className="fab fa-js-square"></i> JavaScript</a></li>
            <li><a href="https://react.dev" target="_blank" rel="noopener noreferrer"><i className="fab fa-react"></i> React</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contacto</h4>
          <p><i className="fas fa-envelope"></i> <a href="https://mail.google.com/mail/?view=cm&to=IsmaelPeralta0127@gmail.com" target="_blank" rel="noopener noreferrer">IsmaelPeralta0127@gmail.com</a></p>
          <p><i className="fas fa-map-marker-alt"></i> Santiago, RD</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 Ismael Peralta. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}

export default Footer;

