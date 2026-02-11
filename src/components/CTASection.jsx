// src/components/CTASection.jsx
import React from 'react';
import './CTASection.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faInstagram, faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';
import useCTASectionAnimations from '../hooks/useCTASectionAnimations';

const CTASection = () => {
  const {
    sectionRef,
    badgeRef,
    titleRef,
    descriptionRef,
    buttonsRef,
    cardRef,
    cardTitleRef,
    contactListRef,
    hoursRef,
    quoteRef,
  } = useCTASectionAnimations();

  return (
    <section ref={sectionRef} className="cta-section">
      <div className="cta-container">
        
        {/* Contenido principal */}
        <div className="cta-content">
          
          {/* Lado izquierdo - Texto principal */}
          <div className="cta-left">
            <span ref={badgeRef} className="cta-badge">AGENDA TU CITA</span>
            
            <h2 ref={titleRef} className="cta-title">
              Lista para transformar
              <br />
              <em className="cta-title-italic">tus cejas?</em>
            </h2>

            <p ref={descriptionRef} className="cta-description">
              Da el primer paso hacia las cejas de tus sueños. Nuestro equipo de expertos está listo para brindarte una experiencia personalizada y resultados excepcionales que realzarán tu belleza natural.
            </p>

            <div ref={buttonsRef} className="cta-buttons">
              <a href="#agendar" className="cta-btn cta-btn-primary">
                Agendar ahora
              </a>
              <a href="#consulta" className="cta-btn cta-btn-secondary">
                Consulta gratuita
              </a>
            </div>
          </div>

          {/* Lado derecho - Información de contacto */}
          <div className="cta-right">
            <div ref={cardRef} className="cta-info-card">
              <h3 ref={cardTitleRef} className="cta-card-title">Contacto</h3>
              
              <div ref={contactListRef} className="cta-contact-list">
                <a href="tel:+543815551234" className="cta-contact-item">
                  <FontAwesomeIcon icon={faPhone} className="cta-contact-icon" />
                  <div className="cta-contact-text">
                    <span className="cta-contact-label">Teléfono</span>
                    <span className="cta-contact-value">+54 381 555 1234</span>
                  </div>
                </a>

                <a href="mailto:hola@tuempresa.com" className="cta-contact-item">
                  <FontAwesomeIcon icon={faEnvelope} className="cta-contact-icon" />
                  <div className="cta-contact-text">
                    <span className="cta-contact-label">Email</span>
                    <span className="cta-contact-value">hola@tuempresa.com</span>
                  </div>
                </a>

                <a 
                  href="https://wa.me/543815551234" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="cta-contact-item"
                >
                  <FontAwesomeIcon icon={faWhatsapp} className="cta-contact-icon" />
                  <div className="cta-contact-text">
                    <span className="cta-contact-label">WhatsApp</span>
                    <span className="cta-contact-value">Enviar mensaje</span>
                  </div>
                </a>

                <a 
                  href="https://instagram.com/tuempresa" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="cta-contact-item"
                >
                  <FontAwesomeIcon icon={faInstagram} className="cta-contact-icon" />
                  <div className="cta-contact-text">
                    <span className="cta-contact-label">Instagram</span>
                    <span className="cta-contact-value">@tuempresa</span>
                  </div>
                </a>
              </div>

              {/* Horarios */}
              <div ref={hoursRef} className="cta-hours">
                <h4 className="cta-hours-title">Horarios</h4>
                <div className="cta-hours-list">
                  <div className="cta-hours-item">
                    <span>Lunes - Viernes</span>
                    <span>9:00 - 19:00</span>
                  </div>
                  <div className="cta-hours-item">
                    <span>Sábados</span>
                    <span>10:00 - 16:00</span>
                  </div>
                  <div className="cta-hours-item">
                    <span>Domingos</span>
                    <span>Cerrado</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative quote */}
        <div ref={quoteRef} className="cta-quote">
          <p>"Tu belleza natural, perfeccionada con arte y precisión"</p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;