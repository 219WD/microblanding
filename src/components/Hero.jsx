import React from "react";
import "./Hero.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClock, faRedoAlt } from '@fortawesome/free-solid-svg-icons';
// Importación de imágenes desde assets
import microbladingHero from "../assets/01.avif";
import microbladingDetail from "../assets/02.webp";

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-container">
        {/* TRATAMIENTO badge - centered at top */}
        <div className="badge-container">
          <span className="badge">Tratamiento</span>
        </div>

        {/* Main content area - relative positioning for overlapping layout */}
        <div className="main-content">
          {/* Right images - positioned absolutely on large screens */}
          <div className="images-container">
            {/* Large hero image */}
            <div className="large-image-wrapper">
              <img
                src={microbladingHero}
                alt="Tratamiento de microblanding - Profesional realizando el procedimiento en las cejas"
                className="large-image"
              />
            </div>
            {/* Small detail image - overlapping bottom-left of large image */}
            <div className="detail-image-wrapper">
              <img
                src={microbladingDetail}
                alt="Resultado detallado de microblanding - Primer plano de ceja perfecta"
                className="detail-image"
              />
            </div>
          </div>

          {/* Title - large serif text */}
          <div className="title-container">
            <h1 className="title">
              <span className="title-line">MICRO</span>
              <span className="title-line second-line">BLANDING</span>
            </h1>
          </div>

          {/* Subtitle + CTA */}
          <div className="cta-container">
            <p className="subtitle">
              El Microblading es una técnica en donde creamos pelos
              hiperrealistas. Es ideal para quienes quieren corregir, cambiar o
              mejorar el aspecto de sus cejas. También, al simular pelos con el
              pigmento, se consiguen unas cejas súper naturales.
            </p>

            {/* Info icons */}
            <div className="info-icons">
              <div className="info-item">
                <FontAwesomeIcon icon={faClock} />
                <span>Duración: 6 meses a 1 año y medio</span>
              </div>
              <div className="info-item">
                <FontAwesomeIcon icon={faRedoAlt} />
                <span>Requiere de un retoque a los 30/45 días para reforzar</span>
              </div>
            </div>

            <a href="#agendar" className="cta-button">
              Agendar turno
            </a>
          </div>
        </div>

        {/* Bottom spacing for the overlapping small image */}
        <div className="bottom-spacing" />
      </div>
    </section>
  );
};

export default Hero;