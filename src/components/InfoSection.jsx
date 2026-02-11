// src/components/InfoSection.jsx
import React from 'react';
import './InfoSection.css';
import SplitText from './SplitText';
import useInfoSectionAnimations from '../hooks/useInfoSectionAnimations';
import microbladingDetail from '../assets/02.webp';

const InfoSection = () => {
  const {
    sectionRef,
    titleRef,
    numberRef,
    imageRef,
    subtitleRef,
    importantRef,
    processRef,
    detailRef,
    specsRef,
    buttonsRef,
    titleVisible,
  } = useInfoSectionAnimations();

  return (
    <section ref={sectionRef} className="info-section">
      <div className="info-container">
        
        {/* Título principal */}
        <div className="info-header">
          <h2 ref={titleRef} className="info-main-title">
            {titleVisible ? (
              <>
                <SplitText
                  text="Más hot"
                  className="title-line-split"
                  delay={35}
                  duration={1}
                  ease="power3.out"
                  splitType="chars"
                  from={{ opacity: 0, y: 60 }}
                  to={{ opacity: 1, y: 0 }}
                  threshold={0}
                  rootMargin="0px"
                  textAlign="left"
                  tag="span"
                />
                <br />
                <SplitText
                  text="cejas "
                  className="title-line-split"
                  delay={35}
                  duration={1}
                  ease="power3.out"
                  splitType="chars"
                  from={{ opacity: 0, y: 60 }}
                  to={{ opacity: 1, y: 0 }}
                  threshold={0}
                  rootMargin="0px"
                  textAlign="left"
                  tag="span"
                />
                <SplitText
                  text="top"
                  className="title-line-split trend-italic"
                  delay={35}
                  duration={1}
                  ease="power3.out"
                  splitType="chars"
                  from={{ opacity: 0, y: 60 }}
                  to={{ opacity: 1, y: 0 }}
                  threshold={0}
                  rootMargin="0px"
                  textAlign="left"
                  tag="em"
                />
              </>
            ) : null}
          </h2>
          <span ref={numberRef} className="info-number">01</span>
        </div>

        {/* Contenido principal */}
        <div className="info-content">
          
          {/* Imagen */}
          <div ref={imageRef} className="info-image-wrapper">
            <img
              src={microbladingDetail}
              alt="Resultado de microblading"
              className="info-image"
            />
          </div>

          {/* Texto descriptivo */}
          <div className="info-text-content">
            <h3 ref={subtitleRef} className="info-subtitle">Microblading</h3>
            
            <div className="info-description">
              <p ref={importantRef} className="info-important">
                Solo apto para pieles normales a secas.
              </p>
              <p ref={processRef} className="info-process">
                <strong>A tener en cuenta:</strong> Diseñamos (según grosor natural y gusto de la clienta) aplicamos anestesia, elegimos el pigmento y procedemos a pigmentar.
              </p>
              <p ref={detailRef} className="info-detail">
                Los primeros días el pigmento se ve más oscuro, pero el tono se irá suavizando con el paso de los días. Cuando las cejas se empiecen a curar, aparecerán unas costritas que da la sensación de que el pigmento se está perdiendo, pero esto es totalmente normal y natural del proceso de cicatrización. Luego, las células cutáneas empujarán otra vez el pigmento a las capas superficiales y veremos finalmente el tono real que quedará. Es en este momento si la clienta elige hacerse el retoque nuevamente.
              </p>

              {/* Información adicional */}
              <div ref={specsRef} className="info-specs">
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
              <div ref={buttonsRef} className="info-buttons">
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