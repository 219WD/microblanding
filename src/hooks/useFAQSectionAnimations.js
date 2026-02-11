// src/hooks/useFAQSectionAnimations.js
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const useFAQSectionAnimations = () => {
  const sectionRef = useRef(null);
  const badgeRef = useRef(null);
  const titleRef = useRef(null);
  const imageRef = useRef(null);
  const cardRef = useRef(null);
  const subtitleRef = useRef(null);
  const introTextRef = useRef(null);
  const faqListRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        }
      });

      // ── HEADER ──────────────────────────────────────────────────────

      // Badge: fade in desde arriba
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

      // ── COLUMNA IZQUIERDA: Imagen + Card ────────────────────────────

      // Imagen: clip-path reveal desde abajo
      .fromTo(
        imageRef.current,
        { clipPath: 'inset(100% 0 0 0)', scale: 1.05 },
        {
          clipPath: 'inset(0% 0 0 0)',
          scale: 1,
          duration: 1.1,
          ease: 'power3.inOut'
        },
        '-=0.4'
      )

      // Card verde: slide desde la derecha + fade
      .fromTo(
        cardRef.current,
        { opacity: 0, x: 40, y: 20 },
        { opacity: 1, x: 0, y: 0, duration: 0.8, ease: 'power3.out' },
        '-=0.5'
      )

      // ── COLUMNA DERECHA: Subtítulo + Intro + FAQs ───────────────────

      // Subtítulo "Primera cita"
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' },
        '-=0.6'
      )

      // Texto intro
      .fromTo(
        introTextRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        '-=0.4'
      )

      // Items de FAQ: cascada desde arriba
      .fromTo(
        faqListRef.current.children,
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out'
        },
        '-=0.3'
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return {
    sectionRef,
    badgeRef,
    titleRef,
    imageRef,
    cardRef,
    subtitleRef,
    introTextRef,
    faqListRef,
  };
};

export default useFAQSectionAnimations;