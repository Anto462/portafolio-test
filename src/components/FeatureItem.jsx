'use client';
import { useState, useEffect } from 'react';
import { P3R } from '@/lib/p3r';

export default function FeatureItem({ text, index }) {
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 400 + index * 100);
    return () => clearTimeout(timer);
  }, [index]);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: '1rem',
        padding: '0.8rem 1rem',
        background: hovered ? P3R.surfaceBlue : 'transparent',
        position: 'relative', cursor: 'default',
        transition: 'all 0.3s ease',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateX(0)' : 'translateX(-20px)',
      }}
    >
      {/* Selector lateral animado en hover */}
      <div style={{
        position: 'absolute', left: 0, top: '15%',
        width: '2px',
        height: hovered ? '70%' : '0%',
        background: P3R.cyan,
        transition: 'height 0.3s ease',
        boxShadow: `0 0 6px ${P3R.cyan}66`,
      }} />

      {/* Rombo como bullet — P3R usa rombos, no círculos */}
      <div style={{
        width: '8px', height: '8px',
        background: hovered ? P3R.cyan : `${P3R.cyan}44`,
        transform: 'rotate(45deg)', flexShrink: 0,
        transition: 'all 0.3s ease',
        boxShadow: hovered ? `0 0 8px ${P3R.cyan}66` : 'none',
      }} />

      <span style={{
        fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
        fontSize: '0.9rem',
        color: hovered ? P3R.white : P3R.textDim,
        letterSpacing: '0.03em',
        transition: 'color 0.3s ease',
      }}>
        {text}
      </span>
    </div>
  );
}
