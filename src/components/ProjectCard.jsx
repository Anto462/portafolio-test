'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { P3R } from '@/lib/p3r';

export default function ProjectCard({ id, title, description, tags, images, delay = 0 }) {
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);
  const thumbnail = images?.[0] || '';

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Link
      ref={ref}
      href={`/proyecto/${id}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'block',
        textDecoration: 'none', color: 'inherit',
        clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 25px), calc(100% - 25px) 100%, 0 100%)',
        opacity: visible ? 1 : 0,
        transform: visible
          ? hovered ? 'translateY(-8px)' : 'translateY(0)'
          : 'translateY(40px)',
        transition: `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${visible ? 0 : delay}s`,
        position: 'relative', overflow: 'hidden',
      }}
    >
      {/* Imagen de fondo con overlay */}
      <div style={{
        width: '100%', height: '280px',
        backgroundImage: thumbnail ? `url('${thumbnail}')` : 'none',
        backgroundColor: thumbnail ? 'transparent' : P3R.surfaceBlue,
        backgroundSize: 'cover', backgroundPosition: 'center',
        transform: hovered ? 'scale(1.05)' : 'scale(1)',
        transition: 'transform 0.6s ease',
        position: 'relative',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: hovered
            ? `linear-gradient(180deg, transparent 20%, ${P3R.deepBlue}ee 75%)`
            : `linear-gradient(180deg, transparent 10%, ${P3R.deepBlue}dd 65%)`,
          transition: 'background 0.3s ease',
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,240,255,0.015) 3px, rgba(0,240,255,0.015) 6px)',
          pointerEvents: 'none',
        }} />
        {/* Etiqueta de status si hay status */}
      </div>

      {/* Contenido */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.5rem' }}>
        <h3 style={{
          fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
          fontSize: '1.1rem', fontWeight: 700, color: P3R.white,
          letterSpacing: '0.08em', margin: '0 0 0.5rem',
          textShadow: hovered ? `0 0 15px ${P3R.cyan}66` : 'none',
          transition: 'text-shadow 0.3s ease',
        }}>
          {title}
        </h3>

        <p style={{
          fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
          fontSize: '0.85rem', color: P3R.textDim,
          margin: '0 0 0.8rem', lineHeight: 1.4,
          maxHeight: hovered ? '80px' : '40px',
          overflow: 'hidden', transition: 'max-height 0.4s ease',
        }}>
          {description}
        </p>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {tags?.slice(0, 4).map((tag, i) => (
            <span key={i} style={{
              fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
              fontSize: '0.65rem', fontWeight: 600,
              color: P3R.cyan,
              border: `1px solid ${P3R.cyan}44`,
              padding: '0.15rem 0.6rem',
              letterSpacing: '0.1em', textTransform: 'uppercase',
            }}>
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Borde con glow en hover */}
      <div style={{
        position: 'absolute', inset: 0,
        clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 25px), calc(100% - 25px) 100%, 0 100%)',
        border: `1px solid ${hovered ? P3R.cyan + '66' : P3R.cyan + '22'}`,
        pointerEvents: 'none', transition: 'border-color 0.3s ease',
        boxShadow: hovered ? `0 0 30px ${P3R.cyan}22, inset 0 0 30px ${P3R.cyan}11` : 'none',
      }} />

      {/* Indicador "VER PROYECTO" en hover */}
      <div style={{
        position: 'absolute', top: '1rem', right: '1rem',
        fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
        fontSize: '0.6rem', fontWeight: 700,
        color: P3R.cyan, letterSpacing: '0.15em',
        opacity: hovered ? 1 : 0,
        transform: hovered ? 'translateX(0)' : 'translateX(10px)',
        transition: 'all 0.3s ease',
        background: `${P3R.deepBlue}cc`,
        padding: '0.3rem 0.8rem',
        clipPath: 'polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%)',
      }}>
        VER →
      </div>
    </Link>
  );
}
