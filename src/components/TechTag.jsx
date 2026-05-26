'use client';
import { useState, useEffect } from 'react';
import { P3R } from '@/lib/p3r';

export default function TechTag({ name, index }) {
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 600 + index * 60);
    return () => clearTimeout(timer);
  }, [index]);

  return (
    <span
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'inline-block',
        fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
        fontSize: '0.75rem', fontWeight: 600,
        color: hovered ? P3R.deepBlue : P3R.cyan,
        background: hovered ? P3R.cyan : 'transparent',
        border: `1px solid ${hovered ? P3R.cyan : P3R.cyan + '55'}`,
        padding: '0.3rem 0.9rem',
        letterSpacing: '0.12em', textTransform: 'uppercase',
        clipPath: 'polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%)',
        cursor: 'default',
        transition: 'all 0.25s ease',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(10px)',
      }}
    >
      {name}
    </span>
  );
}
