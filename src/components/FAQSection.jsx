// src/components/FAQSection.jsx
import React, { useState } from 'react';
import './FAQSection.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faMinus } from '@fortawesome/free-solid-svg-icons';
import useFAQSectionAnimations from '../hooks/useFAQSectionAnimations';
import microbladingDetail from '../assets/06.jpg';

const faqs = [
  {
    id: 1,
    question: "¿Qué es la consulta previa?",
    answer: "Antes de iniciar cualquier procedimiento, realizamos una consulta donde discutimos tus expectativas y preferencias. Analizamos la forma de tu rostro, el grosor natural de tus cejas y diseñamos el resultado ideal para ti. También elegimos el pigmento adecuado para tu tono de piel."
  },
  {
    id: 2,
    question: "Pre-diseño de la forma",
    answer: "Dibujamos el diseño de tus cejas usando un lápiz especial para que puedas visualizar el resultado final antes de comenzar. Hacemos los ajustes necesarios hasta que estés completamente satisfecha con la forma propuesta."
  },
  {
    id: 3,
    question: "Numbing (Anestesia)",
    answer: "Aplicamos una crema anestésica tópica en el área a trabajar para minimizar cualquier molestia durante el procedimiento. Esperamos aproximadamente 20 minutos para que haga efecto completo antes de comenzar con la pigmentación."
  },
  {
    id: 4,
    question: "El procedimiento actual",
    answer: "Procedemos a realizar trazos finos que imitan pelos naturales utilizando una herramienta de microblading. Durante este proceso, vamos aplicando el pigmento cuidadosamente para crear cejas de aspecto natural y definido."
  },
  {
    id: 5,
    question: "Cuidados posteriores",
    answer: "Te proporcionamos instrucciones detalladas sobre cómo cuidar tus cejas durante el proceso de cicatrización. Es fundamental seguir estas indicaciones para obtener los mejores resultados y garantizar la duración del tratamiento."
  },
  {
    id: 6,
    question: "Touch up (Retoque) a los 30/45 días",
    answer: "El retoque es esencial para reforzar el color y perfeccionar cualquier detalle. Durante la primera sesión, la piel absorbe el pigmento de manera diferente en cada área, por lo que el retoque nos permite rellenar zonas que necesiten más intensidad y asegurar un resultado uniforme y duradero."
  }
];

const FAQSection = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const {
    sectionRef,
    badgeRef,
    titleRef,
    imageRef,
    cardRef,
    subtitleRef,
    introTextRef,
    faqListRef,
  } = useFAQSectionAnimations();

  const toggleFAQ = (id) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  return (
    <section ref={sectionRef} className="faq-section">
      <div className="faq-container">
        
        {/* Badge */}
        <div ref={badgeRef} className="faq-badge">SERVICIO</div>

        {/* Título principal */}
        <h2 ref={titleRef} className="faq-main-title">
          Qué puedo esperar yo
          <br />
          de este servicio?
        </h2>

        {/* Contenido */}
        <div className="faq-content">
          
          {/* Columna izquierda - Imagen y card */}
          <div className="faq-left">
            <div className="faq-image-wrapper">
              <img
                ref={imageRef}
                src={microbladingDetail}
                alt="Proceso de microblading"
                className="faq-image"
              />
              
              {/* Card verde superpuesta */}
              <div ref={cardRef} className="faq-card">
                <p>
                  Nuestro proceso está diseñado para garantizar tu comodidad y satisfacción. Cada paso es realizado con precisión y cuidado, asegurándonos de que obtengas las cejas de tus sueños. Tu confianza y bienestar son nuestra prioridad.
                </p>
              </div>
            </div>
          </div>

          {/* Columna derecha - FAQs */}
          <div className="faq-right">
            <div className="faq-intro">
              <h3 ref={subtitleRef} className="faq-subtitle">Primera cita</h3>
              <p ref={introTextRef} className="faq-intro-text">
                Cuando nos visites, discutiremos tus preferencias y qué tipo de cejas deseas obtener. Es importante que nos cuentes tus expectativas y cualquier duda que tengas. Este es el momento ideal para que te sientas completamente segura y preparada.
              </p>
            </div>

            {/* Lista de FAQs */}
            <div ref={faqListRef} className="faq-list">
              {faqs.map((faq) => (
                <div
                  key={faq.id}
                  className={`faq-item ${openFAQ === faq.id ? 'active' : ''}`}
                >
                  <button
                    className="faq-question"
                    onClick={() => toggleFAQ(faq.id)}
                  >
                    <span>{faq.question}</span>
                    <FontAwesomeIcon
                      icon={openFAQ === faq.id ? faMinus : faPlus}
                      className="faq-icon"
                    />
                  </button>
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;