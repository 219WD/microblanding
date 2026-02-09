import React from 'react';
import './InfoSection.css';
import microbladingDetail from '../assets/02.webp'; // Ajusta la ruta de tu imagen

const InfoSection = () => {
  return (
    <section className="info-section">
      <div className="info-container">
        {/* Título principal */}
        <div className="info-header">
          <h2 className="info-main-title">
            Más hot
            <br />
            cejas <em className="trend-italic">top</em>
          </h2>
          <span className="info-number">01</span>
        </div>

        {/* Contenido principal */}
        <div className="info-content">
          {/* Imagen */}
          <div className="info-image-wrapper">
            <img
              src={microbladingDetail}
              alt="Resultado de microblading"
              className="info-image"
            />
          </div>

          {/* Texto descriptivo */}
          <div className="info-text-content">
            <h3 className="info-subtitle">Microblading</h3>
            
            <div className="info-description">
              <p className="info-important">
                Solo apto para pieles normales a secas.
              </p>

              <p className="info-process">
                <strong>A tener en cuenta:</strong> Diseñamos (según grosor natural y gusto de la clienta) aplicamos anestesia, elegimos el pigmento y procedemos a pigmentar.
              </p>

              <p className="info-detail">
                Los primeros días el pigmento se ve más oscuro, pero el tono se irá suavizando con el paso de los días. Cuando las cejas se empiecen a curar, aparecerán unas costritas que da la sensación de que el pigmento se está perdiendo, pero esto es totalmente normal y natural del proceso de cicatrización. Luego, las células cutáneas empujarán otra vez el pigmento a las capas superficiales y veremos finalmente el tono real que quedará. Es en este momento si la clienta elige hacerse el retoque nuevamente.
              </p>

              {/* Información adicional */}
              <div className="info-specs">
                <div className="spec-item">
                  <span className="spec-label">Duración</span>
                  <span className="spec-value">6-18 meses</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Retoque</span>
                  <span className="spec-value">30-45 días</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Tipo de piel</span>
                  <span className="spec-value">Normal a seca</span>
                </div>
              </div>

              {/* Botones */}
              <div className="info-buttons">
                <button className="info-btn info-btn-secondary">
                  Mas Información
                </button>
                <button className="info-btn info-btn-primary">
                  Agendar Cita
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InfoSection;