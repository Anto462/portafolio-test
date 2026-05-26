'use client';
import { useState, useEffect, useRef } from 'react';
import { P3R } from '@/lib/p3r';

export default function SectionTitle({ number, title, subtitle }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} style={{
      display: 'flex', alignItems: 'center', gap: '1.5rem',
      marginBottom: '2.5rem',
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateX(0)' : 'translateX(-40px)',
      transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
    }}>
      <span style={{
        fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
        fontSize: '3.5rem', fontWeight: 900,
        color: 'transparent',
        WebkitTextStroke: `1px ${P3R.cyan}44`,
        lineHeight: 1, userSelect: 'none',
      }}>
        {number}
      </span>

      <div style={{
        width: '3px', height: '50px',
        background: `linear-gradient(180deg, ${P3R.cyan}, transparent)`,
        flexShrink: 0,
      }} />

      <div>
        <h2 style={{
          fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
          fontSize: '1.6rem', fontWeight: 700,
          color: P3R.white, letterSpacing: '0.15em',
          textTransform: 'uppercase', margin: 0,
          textShadow: `0 0 20px ${P3R.cyan}44`,
        }}>
          {title}
        </h2>
        {subtitle && (
          <p style={{
            fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
            fontSize: '0.85rem', color: P3R.cyanDim,
            letterSpacing: '0.3em', textTransform: 'uppercase',
            margin: '0.3rem 0 0',
          }}>
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
