import { gsap } from 'gsap';

/**
 * Secciones 1 → 2: apertura del sobre controlada por el scroll.
 *
 * La portada queda fija (pin) mientras el scroll avanza la línea de tiempo:
 *   1. se desvanece la indicación "Desliza…"
 *   2. el sello se presiona y se parte en dos mitades
 *   3. la solapa se abre en 3D (rotateX) mostrando el forro
 *   4. el boarding pass sube y sale del sobre
 *   5. el sobre cae y se desvanece; el pass baja al centro a escala 1 (nítido)
 *
 * Rendimiento: solo se animan transform y opacity (autoAlpha = opacity +
 * visibility). Los dos `set` de zIndex son cambios puntuales, no animaciones.
 * El pass mide en CSS su tamaño FINAL y empieza reducido con scale(), así
 * termina en scale(1) sin texto borroso.
 */
export function initEnvelope() {
  const hero = document.querySelector('#inicio');
  const q = (sel) => hero.querySelector(sel);
  const qa = (sel) => [...hero.querySelectorAll(sel)];

  const envelope = q('[data-envelope]');
  const pass = q('[data-pass]');
  const flap = q('[data-flap]');
  const seal = q('[data-seal]');
  const [halfL, halfR] = qa('[data-seal-half]');
  const envParts = qa('[data-env-part]');

  // ---- Geometría (se recalcula en cada refresh/resize) -------------------
  const envH = () => envelope.offsetHeight;
  const envW = () => envelope.offsetWidth;

  /** Escala del pass para caber dentro del sobre. */
  const startScale = () =>
    Math.min((envW() * 0.88) / pass.offsetWidth, (envH() * 0.84) / pass.offsetHeight);

  /** y inicial: el pass apoyado en el fondo del sobre. */
  const startY = () => envH() / 2 - envH() * 0.07 - (pass.offsetHeight * startScale()) / 2;

  /** y al salir: el borde inferior del pass justo por encima del sobre. */
  const outY = () => -envH() / 2 - (pass.offsetHeight * startScale()) / 2 - envH() * 0.04;

  /** y final: centro exacto de la pantalla (el sobre está algo desplazado). */
  const finalY = () => {
    const e = envelope.getBoundingClientRect();
    const h = hero.getBoundingClientRect();
    return h.top + h.height / 2 - (e.top + e.height / 2);
  };

  /** Escala final: 1, salvo que el pass no quepa en alto (móvil en horizontal). */
  const finalScale = () => Math.min(1, (hero.offsetHeight * 0.86) / pass.offsetHeight);

  // Centrado con xPercent/yPercent de GSAP (no con la propiedad CSS `translate`,
  // que GSAP absorbería en su transform perdiendo el -50% vertical).
  gsap.set([pass, seal], { xPercent: -50, yPercent: -50 });

  // ---- Línea de tiempo ------------------------------------------------------
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: hero,
      start: 'top top',
      end: '+=280%',
      scrub: 0.9,
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });

  tl
    // estado inicial del pass (dentro del sobre)
    .fromTo(pass, { y: startY, scale: startScale }, { y: startY, scale: startScale, duration: 0.01 }, 0)

    // 1. indicación
    .to(q('[data-hint]'), { autoAlpha: 0, y: 14, duration: 0.35 }, 0)

    // 2. sello: presión y ruptura
    .to(seal, { scale: 1.08, duration: 0.25, ease: 'power1.out' }, 0.1)
    .to(halfL, { xPercent: -38, yPercent: 26, rotation: -32, autoAlpha: 0, duration: 0.6, ease: 'power2.in' }, 0.38)
    .to(halfR, { xPercent: 38, yPercent: 30, rotation: 28, autoAlpha: 0, duration: 0.6, ease: 'power2.in' }, 0.38)

    // 3. solapa en 3D
    .to(flap, { rotationX: 180, duration: 0.9, ease: 'power1.inOut' }, 0.8)
    .set(flap, { zIndex: 0 }, 1.25)
    .to(q('[data-hero-heading]'), { autoAlpha: 0, y: -24, duration: 0.6, ease: 'power1.in' }, 1.15)

    // 4. el pass sube y sale
    .to(pass, { y: outY, duration: 1.1, ease: 'power1.inOut' }, 1.7)
    .set(pass, { zIndex: 6 }, 2.8)

    // 5. el sobre se retira; el pass baja al centro y crece hasta su tamaño real
    .to(envParts, { y: () => hero.offsetHeight * 0.55, autoAlpha: 0, duration: 1, ease: 'power2.in' }, 2.8)
    .to(pass, { y: finalY, scale: finalScale, duration: 1.2, ease: 'power2.out' }, 2.8)
    .to(q('[data-hint-end]'), { autoAlpha: 1, duration: 0.4 }, 3.7)

    // pausa para leer antes de soltar el pin
    .to({}, { duration: 0.5 });

  return tl;
}
