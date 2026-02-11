// src/hooks/useCTASectionAnimations.js
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const useCTASectionAnimations = () => {
  const sectionRef = useRef(null);
  const badgeRef = useRef(null);
  const titleRef = useRef(null);
  const descriptionRef = useRef(null);
  const buttonsRef = useRef(null);
  const cardRef = useRef(null);
  const cardTitleRef = useRef(null);
  const contactListRef = useRef(null);
  const hoursRef = useRef(null);
  const quoteRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        }
      });

      // ── COLUMNA IZQUIERDA ───────────────────────────────────────────

      // Badge: fade desde arriba
      tl.fromTo(
        badgeRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
      )

      // Título: fade + y desde abajo
      .fromTo(
        titleRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        '-=0.3'
      )

      // Descripción
      .fromTo(
        descriptionRef.current,
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' },
        '-=0.4'
      )

      // Botones: escala con rebote
      .fromTo(
        buttonsRef.current.children,
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.12,
          ease: 'back.out(1.4)'
        },
        '-=0.4'
      )

      // ── COLUMNA DERECHA: Card de info ───────────────────────────────

      // Card: slide desde la derecha + fade
      .fromTo(
        cardRef.current,
        { opacity: 0, x: 60 },
        { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out' },
        '-=0.8'
      )

      // Título del card
      .fromTo(
        cardTitleRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        '-=0.5'
      )

      // Items de contacto: cascada desde arriba
      .fromTo(
        contactListRef.current.children,
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out'
        },
        '-=0.4'
      )

      // Sección de horarios
      .fromTo(
        hoursRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        '-=0.3'
      )

      // ── QUOTE DECORATIVA ────────────────────────────────────────────

      // Quote final: fade + escala
      .fromTo(
        quoteRef.current,
        { opacity: 0, scale: 0.97 },
        { opacity: 1, scale: 1, duration: 0.8, ease: 'power2.out' },
        '-=0.2'
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return {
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
  };
};

export default useCTASectionAnimations;