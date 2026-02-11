// src/hooks/useInfoSectionAnimations.js
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const useInfoSectionAnimations = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const numberRef = useRef(null);
  const imageRef = useRef(null);
  const subtitleRef = useRef(null);
  const importantRef = useRef(null);
  const processRef = useRef(null);
  const detailRef = useRef(null);
  const specsRef = useRef(null);
  const buttonsRef = useRef(null);
  
  const [titleVisible, setTitleVisible] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        }
      });

      // ── HEADER: Título + Número ────────────────────────────────────
      
      // Activar SplitText del título
      tl.add(() => {
        setTitleVisible(true);
      })
      // Número entra desde la derecha (con delay para que el título termine primero)
      .fromTo(
        numberRef.current,
        { opacity: 0, x: 40 },
        { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out' },
        '+=0.6' // Delay para que el SplitText del título termine (~0.6s)
      )

      // ── CONTENIDO: Imagen + Texto ──────────────────────────────────

      // Imagen: clip-path reveal desde la izquierda + escala
      .fromTo(
        imageRef.current,
        { clipPath: 'inset(0 100% 0 0)', scale: 1.05 },
        {
          clipPath: 'inset(0 0% 0 0)',
          scale: 1,
          duration: 1.1,
          ease: 'power3.inOut'
        },
        '-=0.4'
      )

      // Subtítulo
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' },
        '-=0.7'
      )

      // Texto importante (color marrón)
      .fromTo(
        importantRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        '-=0.4'
      )

      // Proceso (con strong)
      .fromTo(
        processRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        '-=0.4'
      )

      // Detalle (texto largo)
      .fromTo(
        detailRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        '-=0.4'
      )

      // Specs (3 columnas): entran en cascada desde abajo
      .fromTo(
        specsRef.current.children,
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out'
        },
        '-=0.3'
      )

      // Botones: fade + escala con ligero rebote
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
        '-=0.3'
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return {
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
  };
};

export default useInfoSectionAnimations;