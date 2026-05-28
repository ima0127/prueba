import './info.css';

function Info() {
  return (
    <section className="info" id="info">
      <div className="info__container">
        <header className="info__header">
          <h2 className="info__title">Sobre mí</h2>
        </header>

        <div className="info__content">
          <p className="info__text">
            Mi nombre es Ismael Peralta Solano, tengo 23 años y soy estudiante de
            Informática en la Universidad Autónoma de Santo Domingo (UASD).
            Actualmente me encuentro en constante aprendizaje de nuevas
            tecnologías, con un enfoque principal en el desarrollo web.
          </p>

          <p className="info__text">
            Mi interés es desarrollarme profesionalmente en el área de la
            programación y formar parte del entorno laboral tecnológico. Aunque
            mi experiencia se centra mayormente en tecnologías web, no me limito
            a un solo ámbito, ya que también he tenido acercamientos a otros
            lenguajes y entornos como C#. Me considero una persona con disposición
            para aprender, adaptarme a nuevas herramientas y seguir creciendo
            como desarrollador.
          </p>

          <img className='blogimage' src="/public/images/BlibliotecaUASD.png" alt="Pictures with a library" />
          <p className="info__text">
            Actualmente me encuentro aprendiendo JavaScript y profundizando en React para el
            desarrollo frontend. Aún estoy definiendo en qué área especializarme, ya sea frontend,
            backend o ambas, ya que me interesan y disfruto trabajar en las dos. Cuento con
            conocimientos previos en frontend y tengo planes de formarme también en el
            desarrollo backend. Mi objetivo es seguir mejorando constantemente, aprendiendo
            nuevas tecnologías, y continuar actualizando esta página de manera progresiva
            conforme avance en mi aprendizaje.
          </p>
          <div id='habilidades' className="skills">
            <h3>Habilidades</h3>
            <div class="icon-skills">
              <i class="fab fa-html5"></i>
              <i class="fab fa-css3-alt"></i>
              <i class="fab fa-js-square"></i>
              <i class="fa-brands fa-git-alt"></i>
              <i class="fa-brands fa-react"></i>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Info;
