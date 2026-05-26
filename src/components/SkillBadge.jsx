'use client';
import { useState, useEffect, useRef } from 'react';
import { P3R } from '@/lib/p3r';
import Icon from './Icon';

export default function SkillBadge({ name, level, icon, delay = 0 }) {
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.7rem',
        opacity: visible ? 1 : 0,
        transform: visible
          ? hovered ? 'translateY(-5px) scale(1.05)' : 'translateY(0) scale(1)'
          : 'translateY(20px) scale(0.9)',
        transition: `all 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${visible ? 0 : delay}s`,
        cursor: 'default',
      }}
    >
      {/* Hexágono de habilidad */}
      <div style={{
        width: '70px', height: '70px',
        clipPath: 'polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)',
        background: hovered
          ? `linear-gradient(135deg, ${P3R.cyan}44, ${P3R.surfaceBlue})`
          : `linear-gradient(135deg, ${P3R.surfaceBlue}, ${P3R.midBlue})`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'all 0.3s ease',
        filter: hovered ? `drop-shadow(0 0 12px ${P3R.cyan}66)` : 'none',
      }}>
        <Icon name={icon} size={24} color={hovered ? P3R.cyan : P3R.cyanDim} />
      </div>

      <span style={{
        fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
        fontSize: '0.75rem', fontWeight: 600,
        color: hovered ? P3R.cyan : P3R.textDim,
        letterSpacing: '0.1em', textTransform: 'uppercase',
        textAlign: 'center',
        transition: 'color 0.3s ease',
      }}>
        {name}
      </span>

      {/* Barra de nivel — como barras de stats de Persona */}
      <div style={{
        width: '50px', height: '3px',
        background: P3R.midBlue, overflow: 'hidden',
      }}>
        <div style={{
          width: visible ? `${level}%` : '0%',
          height: '100%',
          background: `linear-gradient(90deg, ${P3R.cyan}, ${P3R.cyanDim})`,
          transition: 'width 1s ease 0.3s',
        }} />
      </div>
    </div>
  );
}
