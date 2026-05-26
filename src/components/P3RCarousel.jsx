'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import { P3R } from '@/lib/p3r';

export default function P3RCarousel({ images }) {
  const [current, setCurrent] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const intervalRef = useRef(null);
  const total = images?.length || 0;

  const goTo = useCallback((index) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrent(index);
      setTimeout(() => setIsTransitioning(false), 400);
    }, 200);
  }, [isTransitioning]);

  const goNext = useCallback(() => goTo((current + 1) % total), [current, total, goTo]);
  const goPrev = useCallback(() => goTo((current - 1 + total) % total), [current, total, goTo]);

  useEffect(() => {
    if (isHovered || total === 0) return;
    intervalRef.current = setInterval(goNext, 5000);
    return () => clearInterval(intervalRef.current);
  }, [isHovered, goNext, total]);

  if (!total) return null;

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        position: 'relative', width: '100%',
        height: '55vh', minHeight: '350px', maxHeight: '550px',
        overflow: 'hidden',
        clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 40px), calc(100% - 60px) 100%, 0 100%)',
      }}
    >
      {/* Slides */}
      {images.map((img, i) => (
        <div
          key={i}
          style={{
            position: 'absolute', inset: 0,
            backgroundImage: `url('${img}')`,
            backgroundSize: 'cover', backgroundPosition: 'center',
            opacity: i === current ? (isTransitioning ? 0 : 1) : 0,
            transform: i === current ? 'scale(1)' : 'scale(1.08)',
            transition: 'opacity 0.6s ease, transform 4s ease-out',
            zIndex: i === current ? 1 : 0,
          }}
        />
      ))}

      {/* Overlays */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 2,
        background: `linear-gradient(180deg, ${P3R.deepBlue}44 0%, transparent 30%, transparent 50%, ${P3R.deepBlue}cc 80%, ${P3R.deepBlue} 100%)`,
      }} />
      <div style={{
        position: 'absolute', inset: 0, zIndex: 2,
        background: `linear-gradient(90deg, ${P3R.deepBlue}88 0%, transparent 30%)`,
      }} />
      <div style={{
        position: 'absolute', inset: 0, zIndex: 3, pointerEvents: 'none',
        background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,240,255,0.01) 2px, rgba(0,240,255,0.01) 4px)',
      }} />

      {/* Flecha izquierda */}
      <button onClick={goPrev} aria-label="Anterior imagen" style={{
        position: 'absolute', left: '1.5rem', top: '50%',
        transform: 'translateY(-50%)', zIndex: 10,
        background: isHovered ? `${P3R.deepBlue}cc` : `${P3R.deepBlue}66`,
        border: `1px solid ${P3R.cyan}${isHovered ? '66' : '22'}`,
        clipPath: 'polygon(30% 0, 100% 0, 100% 100%, 30% 100%, 0 50%)',
        width: '50px', height: '50px', cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        paddingLeft: '12px', transition: 'all 0.3s ease',
        opacity: isHovered ? 1 : 0.4,
      }}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <polyline points="10 2 4 8 10 14" stroke={P3R.cyan} strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>

      {/* Flecha derecha */}
      <button onClick={goNext} aria-label="Siguiente imagen" style={{
        position: 'absolute', right: '1.5rem', top: '50%',
        transform: 'translateY(-50%)', zIndex: 10,
        background: isHovered ? `${P3R.deepBlue}cc` : `${P3R.deepBlue}66`,
        border: `1px solid ${P3R.cyan}${isHovered ? '66' : '22'}`,
        clipPath: 'polygon(0 0, 70% 0, 100% 50%, 70% 100%, 0 100%)',
        width: '50px', height: '50px', cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        paddingRight: '12px', transition: 'all 0.3s ease',
        opacity: isHovered ? 1 : 0.4,
      }}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <polyline points="6 2 12 8 6 14" stroke={P3R.cyan} strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>

      {/* Indicadores de posición — barras horizontales P3R */}
      <div style={{
        position: 'absolute', bottom: '1.5rem', left: '50%',
        transform: 'translateX(-50%)', zIndex: 10,
        display: 'flex', alignItems: 'center', gap: '0.6rem',
      }}>
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Ir a imagen ${i + 1}`}
            style={{
              width: i === current ? '32px' : '16px', height: '3px',
              border: 'none', cursor: 'pointer', padding: 0,
              background: i === current ? P3R.cyan : `${P3R.cyan}44`,
              transition: 'all 0.4s ease',
              boxShadow: i === current ? `0 0 10px ${P3R.cyan}88` : 'none',
            }}
          />
        ))}
      </div>

      {/* Contador formato P3R — 01 / 04 */}
      <div style={{
        position: 'absolute', top: '1.5rem', right: '2rem', zIndex: 10,
        fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
        fontSize: '0.8rem', fontWeight: 700,
        letterSpacing: '0.15em',
        display: 'flex', alignItems: 'baseline', gap: '0.3rem',
      }}>
        <span style={{ color: P3R.cyan, fontSize: '1.2rem' }}>
          {String(current + 1).padStart(2, '0')}
        </span>
        <span style={{ color: `${P3R.cyan}44` }}>/</span>
        <span style={{ color: P3R.textDim }}>{String(total).padStart(2, '0')}</span>
      </div>

      {/* Barra de progreso del auto-play */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        height: '2px', zIndex: 10, background: `${P3R.cyan}11`,
      }}>
        <div
          key={current}
          style={{
            height: '100%',
            background: `linear-gradient(90deg, transparent, ${P3R.cyan})`,
            animation: isHovered ? 'none' : 'progressBar 5s linear forwards',
            width: isHovered ? '0%' : undefined,
          }}
        />
      </div>
    </div>
  );
}
