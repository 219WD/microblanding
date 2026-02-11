// src/components/MicrobladingSlider.jsx
import React, { useState } from 'react';
import './MicrobladingSlider.css';
import useMicrobladingSliderAnimations from '../hooks/useMicrobladingSliderAnimations';
import slide1 from '../assets/03.webp';
import slide2 from '../assets/04.webp';
import slide3 from '../assets/05.jpg';

const slides = [
  {
    id: 1,
    title: "Cejas perfectas,",
    titleItalic: "pelo por pelo, con detalle.",
    description: "El Microblading es una técnica donde creamos pelos hiperrealistas. Es ideal para quienes quieren corregir, cambiar o mejorar el aspecto de sus cejas. También, al simular pelos con el pigmento, se consiguen unas cejas súper naturales.",
    quote: "Merecés priorizarte, estamos para escuchar y lograr exactamente lo que tenés en mente.",
    detail: "Nuestro objetivo es crear cejas perfectas y personalizadas que realcen tu belleza natural. Cada trazo es cuidadosamente diseñado para lograr el resultado que siempre has soñado.",
    image: slide1
  },
  {
    id: 2,
    title: "Belleza natural,",
    titleItalic: "realzada con precisión.",
    description: "Utilizamos pigmentos de alta calidad y técnicas avanzadas para garantizar resultados duraderos y de aspecto natural. Cada sesión está diseñada para adaptarse a la forma única de tu rostro.",
    quote: "Transformamos tus cejas con arte y dedicación, creando resultados que superan tus expectativas.",
    detail: "Con años de experiencia y capacitación constante, nuestro equipo está preparado para brindarte el mejor servicio. Tu satisfacción y confianza son nuestra prioridad.",
    image: slide2
  },
  {
    id: 3,
    title: "Cuidado profesional,",
    titleItalic: "resultados duraderos.",
    description: "Cada tratamiento incluye una consulta personalizada donde analizamos tus necesidades y diseñamos el look perfecto para ti. Trabajamos con las técnicas más modernas del mercado.",
    quote: "La belleza está en los detalles, y cada pelo cuenta para lograr cejas perfectas.",
    detail: "Nuestro proceso garantiza resultados que duran entre 6 meses y 1 año y medio, con un retoque incluido a los 30-45 días para reforzar el color y perfeccionar cada detalle.",
    image: slide3
  }
];

const MicrobladingSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const {
    sectionRef,
    titleRef,
    descriptionRef,
    quoteRef,
    detailRef,
    imageRef,
    dotsRef,
    arrowPrevRef,
    arrowNextRef,
    animateSlideOut,
  } = useMicrobladingSliderAnimations(currentSlide);

  const changeSlide = (newIndex) => {
    if (newIndex === currentSlide) return;
    
    // Animar salida y luego cambiar slide
    animateSlideOut(() => {
      setCurrentSlide(newIndex);
    });
  };

  const nextSlide = () => {
    changeSlide((currentSlide + 1) % slides.length);
  };

  const prevSlide = () => {
    changeSlide((currentSlide - 1 + slides.length) % slides.length);
  };

  const currentSlideData = slides[currentSlide];

  return (
    <section ref={sectionRef} className="slider-section">
      <div className="slider-container">
        <div className="slide active">
          
          {/* Content area */}
          <div className="slide-content">
            <div className="content-wrapper">
              <h2 className="slide-title" ref={titleRef}>
                {currentSlideData.title}
                <br />
                <em className="title-italic">{currentSlideData.titleItalic}</em>
              </h2>
              <p className="slide-description" ref={descriptionRef}>
                {currentSlideData.description}
              </p>
              <div className="slide-quote" ref={quoteRef}>
                <p>{currentSlideData.quote}</p>
              </div>
              <p className="slide-detail" ref={detailRef}>
                {currentSlideData.detail}
              </p>
            </div>
          </div>

          {/* Image area */}
          <div className="slide-image-container">
            <div className="slide-image-wrapper" ref={imageRef}>
              <img
                src={currentSlideData.image}
                alt={`Microblading resultado ${currentSlide + 1}`}
                className="slide-image"
              />
            </div>
          </div>
        </div>

        {/* Navigation dots */}
        <div ref={dotsRef} className="slider-dots">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => changeSlide(index)}
              aria-label={`Ir al slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Navigation arrows */}
        <button
          ref={arrowPrevRef}
          className="slider-arrow slider-arrow-prev"
          onClick={prevSlide}
          aria-label="Slide anterior"
        >
          ‹
        </button>
        <button
          ref={arrowNextRef}
          className="slider-arrow slider-arrow-next"
          onClick={nextSlide}
          aria-label="Siguiente slide"
        >
          ›
        </button>
      </div>
    </section>
  );
};

export default MicrobladingSlider;