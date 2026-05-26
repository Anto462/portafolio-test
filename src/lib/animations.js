import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const EASE = {
  enter:  'power4.out',
  sharp:  'power3.in',
  snap:   'back.out(1.4)',
  linear: 'none',
};

export const DUR = {
  instant: 0.08,
  fast:    0.22,
  medium:  0.42,
  slow:    0.70,
  crawl:   1.10,
};

/* ── BOOT SEQUENCE ─────────────────────────────────────────────
   Simula el inicio del juego: overlay negro → scanline → reveal.
   Incluye glitch P3R en los caracteres del nombre.
   ──────────────────────────────────────────────────────────── */
export function bootSequence(refs) {
  const { overlay, scanline, label, nameChars, divider, tagline, cta, decorative } = refs;
  const tl = gsap.timeline();

  // Scanline barre hacia abajo (cyan, muy rápido)
  if (scanline) tl.fromTo(scanline,
    { y: '-100%' },
    { y: '100vh', duration: 0.5, ease: 'none' },
    0
  );

  // Overlay se disuelve
  if (overlay) tl.to(overlay,
    { opacity: 0, duration: 0.2, ease: 'none', onComplete: () => { if (overlay) overlay.style.display = 'none'; } },
    0.3
  );

  // Etiqueta "PORTFOLIO" aparece desde abajo
  if (label) tl.fromTo(label,
    { opacity: 0, y: 12 },
    { opacity: 1, y: 0, duration: DUR.fast, ease: EASE.enter },
    0.5
  );

  // Nombre letra a letra — muy característico de P3R
  if (nameChars?.length) {
    tl.fromTo(nameChars,
      { opacity: 0, x: 18 },
      { opacity: 1, x: 0, duration: 0.26, stagger: 0.045, ease: EASE.enter },
      0.6
    )
    // Glitch P3R — micro-jitter antes de asentarse
    .to(nameChars,
      { x: (i) => [3, -2, 1, -3, 2, 0][i % 6], duration: 0.04, ease: 'none' },
      '>-0.07'
    )
    .to(nameChars,
      { x: 0, duration: 0.11, ease: 'power3.out' },
      '>+0.03'
    );
  }

  // Línea divisoria se dibuja de izquierda a derecha
  if (divider) tl.fromTo(divider,
    { scaleX: 0 },
    { scaleX: 1, duration: DUR.medium, ease: EASE.enter, transformOrigin: 'left center' },
    0.88
  );

  // Tagline
  if (tagline) tl.fromTo(tagline,
    { opacity: 0, y: 10 },
    { opacity: 1, y: 0, duration: DUR.medium, ease: EASE.enter },
    1.0
  );

  // CTA pop-in con spring
  if (cta) tl.fromTo(cta,
    { opacity: 0, scale: 0.92 },
    { opacity: 1, scale: 1, duration: DUR.fast, ease: EASE.snap },
    1.15
  );

  // Elementos decorativos — ghost text, círculos
  if (decorative?.length) tl.fromTo(decorative,
    { opacity: 0 },
    { opacity: 1, duration: DUR.crawl, stagger: 0.2, ease: EASE.enter },
    1.25
  );

  return tl;
}

/* ── STAT BAR FILL ─────────────────────────────────────────────
   Anima barras de nivel de 0 al valor target (data-level attr).
   ──────────────────────────────────────────────────────────── */
export function statBarFill(bars, { delay = 0.12 } = {}) {
  return gsap.to(bars, {
    width: (i, el) => el.getAttribute('data-level') + '%',
    duration: DUR.slow,
    stagger: 0.08,
    delay,
    ease: EASE.enter,
  });
}

/* ── SCENE CUT ─────────────────────────────────────────────────
   Transición entre páginas: fade a negro, navega, fade out.
   ──────────────────────────────────────────────────────────── */
export function sceneCut(overlay, onMidpoint) {
  const tl = gsap.timeline();
  tl.to(overlay, {
    opacity: 1,
    duration: DUR.fast,
    ease: EASE.sharp,
    onComplete: () => onMidpoint?.(),
  }).to(overlay, {
    opacity: 0,
    duration: DUR.medium,
    ease: EASE.enter,
    delay: 0.08,
  });
  return tl;
}
