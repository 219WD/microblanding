// src/hooks/useMicrobladingSliderAnimations.js
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const useMicrobladingSliderAnimations = (currentSlide) => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const descriptionRef = useRef(null);
  const quoteRef = useRef(null);
  const detailRef = useRef(null);
  const imageRef = useRef(null);
  const dotsRef = useRef(null);
  const arrowPrevRef = useRef(null);
  const arrowNextRef = useRef(null);

  // Animación inicial al hacer scroll hacia la sección (solo primera vez)
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        }
      });

      // Contenido del slide: fade in con stagger
      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
      )
      .fromTo(
        descriptionRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
        '-=0.5'
      )
      .fromTo(
        quoteRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
        '-=0.5'
      )
      .fromTo(
        detailRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
        '-=0.5'
      )
      // Imagen: escala + fade
      .fromTo(
        imageRef.current,
        { opacity: 0, scale: 0.92 },
        { opacity: 1, scale: 1, duration: 1, ease: 'power3.out' },
        '-=0.9'
      )
      // Dots de navegación: aparecen desde abajo
      .fromTo(
        dotsRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        '-=0.6'
      )
      // Flechas: fade in
      .fromTo(
        [arrowPrevRef.current, arrowNextRef.current],
        { opacity: 0 },
        { opacity: 1, duration: 0.5, ease: 'power2.out' },
        '-=0.5'
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []); // Solo se ejecuta al montar

  // Animación de transición entre slides (al cambiar currentSlide)
  useEffect(() => {
    // No animar en el primer render
    if (currentSlide === 0 && !titleRef.current.style.opacity) return;

    const tl = gsap.timeline();
    
    tl.fromTo(
      titleRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
    )
    .fromTo(
      descriptionRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
      '-=0.4'
    )
    .fromTo(
      quoteRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
      '-=0.4'
    )
    .fromTo(
      detailRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
      '-=0.4'
    )
    .fromTo(
      imageRef.current,
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.7'
    );

  }, [currentSlide]);

  // Función para animar la salida del slide actual
  const animateSlideOut = (onComplete) => {
    const tl = gsap.timeline({ onComplete });
    
    tl.to([titleRef.current, descriptionRef.current, quoteRef.current, detailRef.current], {
      opacity: 0,
      y: -20,
      duration: 0.4,
      stagger: 0.05,
      ease: 'power2.in'
    })
    .to(imageRef.current, {
      opacity: 0,
      scale: 0.95,
      duration: 0.4,
      ease: 'power2.in'
    }, '-=0.4');

    return tl;
  };

  return {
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
  };
};

export default useMicrobladingSliderAnimations;