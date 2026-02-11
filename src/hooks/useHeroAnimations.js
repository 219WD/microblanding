// src/hooks/useHeroAnimations.js
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const useHeroAnimations = () => {
  const loaderRef = useRef(null);
  const logoRef = useRef(null);
  const circleRef = useRef(null);
  const badgeRef = useRef(null);
  const largeImageRef = useRef(null);
  const detailImageRef = useRef(null);
  const subtitleRef = useRef(null);
  const iconsRef = useRef(null);
  const buttonRef = useRef(null);

  const [titleVisible, setTitleVisible] = useState(false);
  const [loaderComplete, setLoaderComplete] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.inOut' }
      });

      // ── FASE 1: Logo fade in ──────────────────────────────────────
      tl.fromTo(
        logoRef.current,
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: 'back.out(1.5)'
        }
      )
      // Pausa con logo visible
      .to({}, { duration: 0.5 })

      // ── FASE 2: Círculo crece desde logo hasta fullscreen ─────────
      .fromTo(
        circleRef.current,
        {
          scale: 0,
          opacity: 1
        },
        {
          scale: 50, // Suficientemente grande para cubrir toda la pantalla
          duration: 1.2,
          ease: 'power4.inOut'
        }
      )
      // Logo fade out mientras el círculo crece
      .to(
        logoRef.current,
        {
          opacity: 0,
          scale: 0.9,
          duration: 0.5,
          ease: 'power2.in'
        },
        '-=1.0'
      )

      // ── FASE 3: Remover loader y revelar contenido ────────────────
      .add(() => {
        if (loaderRef.current) {
          loaderRef.current.style.display = 'none';
        }
        setLoaderComplete(true);
      })

      // ── FASE 4: Imágenes como "telón" ─────────────────────────────
      // Imagen grande desde la derecha
      .fromTo(
        largeImageRef.current,
        { clipPath: 'inset(0 100% 0 0)' },
        {
          clipPath: 'inset(0 0% 0 0)',
          duration: 1.3,
          ease: 'power3.inOut'
        }
      )
      // Imagen pequeña desde abajo con escala
      .fromTo(
        detailImageRef.current,
        {
          clipPath: 'inset(100% 0 0 0)',
          scale: 0.9,
          opacity: 0
        },
        {
          clipPath: 'inset(0% 0 0 0)',
          scale: 1,
          opacity: 1,
          duration: 0.9,
          ease: 'back.out(1.3)'
        },
        '-=0.7'
      )

      // ── FASE 5: Badge "TRATAMIENTO" ───────────────────────────────
      .fromTo(
        badgeRef.current,
        { opacity: 0, y: -20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out'
        },
        '-=0.5'
      )

      // ── FASE 6: Activar SplitText del título ──────────────────────
      .add(() => {
        setTitleVisible(true);
      }, '-=0.2')

      // ── FASE 7: Subtítulo + iconos + botón ────────────────────────
      // (Esperamos un poco para que el título termine su animación)
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power2.out'
        },
        '+=0.8' // Delay después de activar el título
      )
      .fromTo(
        iconsRef.current.children,
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          stagger: 0.12,
          ease: 'power2.out'
        },
        '-=0.4'
      )
      .fromTo(
        buttonRef.current,
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          ease: 'back.out(1.5)'
        },
        '-=0.3'
      );
    });

    return () => ctx.revert();
  }, []);

  return {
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
  };
};

export default useHeroAnimations;