'use client';
import { useState } from 'react';
import { P3R } from '@/lib/p3r';
import Icon from './Icon';

/* isObjective: usa acento rojo (P3R) para objetivos
   status: "in-progress" → DDS orange, "planned" → rojo apagado */
export default function CertCard({ title, subtitle, icon, isObjective = false, status = '', verifyUrl = '' }) {
  const [hovered, setHovered] = useState(false);

  const accentColor = isObjective
    ? status === 'in-progress' ? P3R.ddsOrange : P3R.red
    : P3R.smtvGold;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: '1rem',
        padding: '1rem 1.2rem',
        background: hovered
          ? `linear-gradient(135deg, ${P3R.surfaceBlue}, ${accentColor}11)`
          : P3R.surfaceBlue,
        clipPath: 'polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)',
        transition: 'all 0.3s ease',
        cursor: verifyUrl ? 'pointer' : 'default',
        position: 'relative', overflow: 'hidden',
      }}
      onClick={() => verifyUrl && window.open(verifyUrl, '_blank')}
    >
      {/* Icono con borde angular */}
      <div style={{
        minWidth: '40px', height: '40px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        border: `1px solid ${accentColor}44`,
        clipPath: 'polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)',
        background: `${accentColor}11`,
        flexShrink: 0,
      }}>
        <Icon name={icon} size={18} color={accentColor} />
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
          fontSize: '0.85rem', fontWeight: 700,
          color: hovered ? accentColor : P3R.white,
          letterSpacing: '0.05em',
          transition: 'color 0.3s ease',
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
        }}>
          {title}
        </div>
        <div style={{
          fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
          fontSize: '0.7rem', color: P3R.textDim,
          letterSpacing: '0.08em', textTransform: 'uppercase',
        }}>
          {subtitle}
        </div>
      </div>

      {/* Punto de status SMT V gold para certs completados */}
      {!isObjective && (
        <div style={{
          width: '6px', height: '6px',
          background: P3R.smtvGold,
          transform: 'rotate(45deg)',
          flexShrink: 0,
          boxShadow: `0 0 6px ${P3R.smtvGold}88`,
          animation: 'glowPulse 2s ease-in-out infinite',
        }} />
      )}

      {/* Línea lateral animada en hover */}
      <div style={{
        position: 'absolute', left: 0, top: '20%',
        width: '2px',
        height: hovered ? '60%' : '0%',
        background: accentColor,
        transition: 'height 0.3s ease',
        boxShadow: `0 0 4px ${accentColor}88`,
      }} />
    </div>
  );
}
