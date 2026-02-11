// src/components/Hero.jsx
import React from "react";
import "./Hero.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClock, faRedoAlt } from '@fortawesome/free-solid-svg-icons';
import SplitText from "./SplitText.jsx";
import useHeroAnimations from "../hooks/useHeroAnimations";

// Importación de imágenes
import microbladingHero from "../assets/01.avif";
import microbladingDetail from "../assets/02.webp";
import logo from "../assets/logo.png"; // Asume que tienes el logo aquí

const Hero = () => {
  const {
    loaderRef,
    logoRef,
    circleRef,
    badgeRef,
    largeImageRef,
    detailImageRef,
    subtitleRef,
    iconsRef,
    buttonRef,
    titleVisible,
    loaderComplete,
  } = useHeroAnimations();

  return (
    <>
      {/* ── LOADER: Fondo blanco + Logo + Círculo ────────────────── */}
      <div ref={loaderRef} className="hero-loader">
        <div ref={circleRef} className="hero-loader__circle" />
        <img
          ref={logoRef}
          src={logo}
          alt="Logo"
          className="hero-loader__logo"
        />
      </div>

      {/* ── HERO PRINCIPAL ───────────────────────────────────────── */}
      <section className="hero-section">
        <div className="hero-container">
          
          {/* Badge "TRATAMIENTO" */}
          <div className="badge-container">
            <span ref={badgeRef} className="badge">Tratamiento</span>
          </div>

          <div className="main-content">
            
            {/* Imágenes */}
            <div className="images-container">
              <div ref={largeImageRef} className="large-image-wrapper">
                <img
                  src={microbladingHero}
                  alt="Tratamiento de microblanding - Profesional realizando el procedimiento en las cejas"
                  className="large-image"
                />
              </div>
              <div ref={detailImageRef} className="detail-image-wrapper">
                <img
                  src={microbladingDetail}
                  alt="Resultado detallado de microblanding - Primer plano de ceja perfecta"
                  className="detail-image"
                />
              </div>
            </div>

            {/* Título con SplitText */}
            <div className="title-container">
              <h1 className="title">
                {titleVisible && (
                  <>
                    <SplitText
                      text="MICRO"
                      className="title-line"
                      delay={40}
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
                      text="BLANDING"
                      className="title-line second-line"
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
                  </>
                )}
              </h1>
            </div>

            {/* Subtítulo + Iconos + CTA */}
            <div className="cta-container">
              <p ref={subtitleRef} className="subtitle">
                El Microblading es una técnica en donde creamos pelos
                hiperrealistas. Es ideal para quienes quieren corregir, cambiar o
                mejorar el aspecto de sus cejas. También, al simular pelos con el
                pigmento, se consiguen unas cejas súper naturales.
              </p>

              <div ref={iconsRef} className="info-icons">
                <div className="info-item">
                  <FontAwesomeIcon icon={faClock} />
                  <span>Duración: 6 meses a 1 año y medio</span>
                </div>
                <div className="info-item">
                  <FontAwesomeIcon icon={faRedoAlt} />
                  <span>Requiere de un retoque a los 30/45 días para reforzar</span>
                </div>
              </div>

              <a ref={buttonRef} href="#agendar" className="cta-button">
                Agendar turno
              </a>
            </div>

          </div>

          <div className="bottom-spacing" />
        </div>
      </section>
    </>
  );
};

export default Hero;